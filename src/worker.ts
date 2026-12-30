// Cloudflare Worker: POST /api/estimate + static assets.
// Deploy is Workers (not Pages): functions/ is ignored, so the endpoint lives here.
// Rules: honeypot, short subject (domain+city+service), exact origin URL in body, Resend 10s timeout
// try/catch, fallback call (818) 390-9264. No Turnstile (only where already set up).
// Env vars set by Abraham in Cloudflare: RESEND_API_KEY, ESTIMATE_TO_EMAIL.

interface Env {
  ASSETS: { fetch: (req: Request) => Promise<Response> };
  RESEND_API_KEY?: string;
  ESTIMATE_TO_EMAIL?: string;
}

const FALLBACK_PHONE = '(818) 390-9264';

function wantsJson(request: Request): boolean {
  return (request.headers.get('accept') || '').includes('application/json');
}

function respondSuccess(request: Request) {
  if (wantsJson(request)) {
    return new Response(JSON.stringify({ ok: true }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  }
  return Response.redirect(new URL('/thank-you/', request.url).toString(), 303);
}

function respondError(request: Request, message: string, status = 502) {
  if (wantsJson(request)) {
    return new Response(JSON.stringify({ ok: false, error: message }), {
      status,
      headers: { 'Content-Type': 'application/json' },
    });
  }
  return new Response(message, {
    status,
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}

async function handleEstimate(request: Request, env: Env): Promise<Response> {
  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return respondError(request, `Invalid form submission. Please call us at ${FALLBACK_PHONE}.`, 400);
  }

  if (form.get('company_website')) return respondSuccess(request);

  const name = String(form.get('name') || '').trim();
  const phone = String(form.get('phone') || '').trim();
  const email = String(form.get('email') || '').trim();
  const city = String(form.get('city') || '').trim();
  const service = String(form.get('service') || '').trim();
  const message = String(form.get('message') || '').trim();
  const originUrl =
    String(form.get('origin_url') || '').trim() ||
    request.headers.get('referer') ||
    'https://toptreetrimming.com/';
  let originDomain = 'toptreetrimming.com';
  try { originDomain = new URL(originUrl).hostname; } catch {}

  if (!name || !phone) {
    return respondError(request, `Name and phone number are required. Or call us directly at ${FALLBACK_PHONE}.`, 400);
  }

  const subjectParts = [city, service].filter(Boolean);
  const subject = `[${originDomain}] New estimate${subjectParts.length ? ' — ' + subjectParts.join(' · ') : ''}`;
  const submittedAt = new Intl.DateTimeFormat('en-US', {
    timeZone: 'America/Los_Angeles', dateStyle: 'full', timeStyle: 'short',
  }).format(new Date());
  const esc = (v: string) => v.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const telHref = 'tel:' + phone.replace(/[^+\d]/g, '');
  const rows: Array<[string, string]> = [
    ['Name', esc(name)],
    ['Phone', `<a href="${telHref}" style="color:#14532d;font-weight:bold;text-decoration:none">${esc(phone)}</a>`],
    ['Email', email ? `<a href="mailto:${esc(email)}" style="color:#14532d">${esc(email)}</a>` : '(not provided)'],
    ['City / ZIP', esc(city || '(not provided)')],
    ['Service', esc(service || '(not specified)')],
    ['Notes', esc(message || '(no additional notes)').replace(/\n/g, '<br>')],
  ];
  const html = `<!doctype html><html><body style="margin:0;background:#f3f6f3;font-family:Arial,Helvetica,sans-serif;color:#1f2937">
  <div style="max-width:600px;margin:0 auto;padding:24px 16px">
    <div style="background:#14532d;color:#ffffff;padding:20px 24px;border-radius:12px 12px 0 0">
      <div style="font-size:20px;font-weight:bold">New Free Estimate Request</div>
      <div style="font-size:13px;opacity:.85;margin-top:4px">Top Tree Trimming · ${esc(submittedAt)} (Los Angeles)</div>
    </div>
    <div style="background:#ffffff;padding:8px 24px 24px;border-radius:0 0 12px 12px">
      <table style="width:100%;border-collapse:collapse;font-size:15px">
        ${rows.map(([k, v]) => `<tr><td style="padding:12px 12px 12px 0;border-bottom:1px solid #e5e7eb;color:#6b7280;width:110px;vertical-align:top">${k}</td><td style="padding:12px 0;border-bottom:1px solid #e5e7eb">${v}</td></tr>`).join('')}
      </table>
      <a href="${telHref}" style="display:inline-block;margin-top:20px;background:#14532d;color:#ffffff;padding:12px 28px;border-radius:8px;text-decoration:none;font-weight:bold">Call ${esc(name.split(' ')[0])}</a>
      <p style="font-size:12px;color:#6b7280;margin-top:20px">Origin: ${esc(originDomain)}<br>Page: <a href="${esc(originUrl)}" style="color:#14532d">${esc(originUrl)}</a></p>
    </div>
  </div></body></html>`;
  const body = [
    `New Free Estimate Request — Top Tree Trimming`,
    `Submitted: ${submittedAt} (Los Angeles)`,
    '----------------------------------------',
    `Name: ${name}`,
    `Phone: ${phone}`,
    `Email: ${email || '(not provided)'}`,
    `City / ZIP: ${city || '(not provided)'}`,
    `Service: ${service || '(not specified)'}`,
    '',
    'Notes:',
    message || '(no additional notes)',
    '',
    `Origin Domain: ${originDomain}`,
    `Origin Page URL: ${originUrl}`,
  ].join('\n');

  if (!env.RESEND_API_KEY || !env.ESTIMATE_TO_EMAIL) {
    console.error('[estimate] RESEND_API_KEY or ESTIMATE_TO_EMAIL not configured');
    return respondError(request, `Online form is completing setup. Please call us directly at ${FALLBACK_PHONE} for an immediate free estimate.`, 503);
  }

  try {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${env.RESEND_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: 'Top Tree Trimming <onboarding@resend.dev>',
        to: [env.ESTIMATE_TO_EMAIL],
        ...(email ? { reply_to: email } : {}),
        subject,
        html,
        text: body,
      }),
      signal: AbortSignal.timeout(10000),
    });
    if (!res.ok) throw new Error(`Resend HTTP ${res.status}: ${await res.text().catch(() => '')}`);
  } catch (err) {
    console.error('[estimate] Resend delivery failed:', err);
    return respondError(request, `Sorry, something went wrong sending your request. Please call us at ${FALLBACK_PHONE}.`, 502);
  }

  return respondSuccess(request);
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    if (url.pathname === '/api/estimate' && request.method === 'POST') {
      return handleEstimate(request, env);
    }
    return env.ASSETS.fetch(request);
  },
};
