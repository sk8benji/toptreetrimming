// Cloudflare Worker: POST /api/estimate + static assets.
// Deploy is Workers (not Pages): functions/ is ignored, so the endpoint lives here.
// Rules: honeypot, origin domain+URL in subject AND body, Resend 10s timeout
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

  const subject = `[${originDomain}] Free Tree Estimate Request — ${originUrl}`;
  const body = [
    `Origin Domain: ${originDomain}`,
    `Origin Page URL: ${originUrl}`,
    `Submitted At: ${new Date().toISOString()}`,
    '----------------------------------------',
    `Customer Name: ${name}`,
    `Phone Number: ${phone}`,
    `Email: ${email || '(not provided)'}`,
    `City / ZIP: ${city || '(not provided)'}`,
    `Tree Service Needed: ${service || '(not specified)'}`,
    '',
    'Project / Tree Notes:',
    message || '(no additional notes provided)',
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
