// Cloudflare Pages / Workers Function: /api/estimate
// Hard rules (PROMPT-ANTIGRAVITY.md):
// - Honeypot check (company_website)
// - Every email carries exact ORIGIN (domain + full page URL) in BOTH subject and body
// - Resend delivery with 10s timeout (AbortSignal.timeout(10000)) and try/catch
// - Friendly fallback telling visitor to call (818) 390-9264
// - Optional server-side Turnstile verification when TURNSTILE_SECRET_KEY is configured in Cloudflare
// - Env vars set in Cloudflare by Abraham: RESEND_API_KEY, ESTIMATE_TO_EMAIL, TURNSTILE_SECRET_KEY

interface Env {
  RESEND_API_KEY?: string;
  ESTIMATE_TO_EMAIL?: string;
  TURNSTILE_SECRET_KEY?: string;
}

const FALLBACK_PHONE = '(818) 390-9264';

function wantsJson(request: Request): boolean {
  const accept = request.headers.get('accept') || '';
  return accept.includes('application/json');
}

function respondSuccess(request: Request) {
  if (wantsJson(request)) {
    return new Response(JSON.stringify({ ok: true }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  }
  const target = new URL('/?estimate=sent#estimate', request.url);
  return Response.redirect(target.toString(), 303);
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

export async function onRequestPost(context: { request: Request; env: Env }) {
  const { request, env } = context;

  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return respondError(
      request,
      `Invalid form submission. Please call us at ${FALLBACK_PHONE}.`,
      400
    );
  }

  // 1. Honeypot anti-bot trap
  if (form.get('company_website')) {
    return respondSuccess(request);
  }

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

  const originDomain = (() => {
    try {
      return new URL(originUrl).hostname;
    } catch {
      return 'toptreetrimming.com';
    }
  })();

  if (!name || !phone) {
    return respondError(
      request,
      `Name and phone number are required. Or call us directly at ${FALLBACK_PHONE}.`,
      400
    );
  }

  // 2. Optional Cloudflare Turnstile verification (active once TURNSTILE_SECRET_KEY is configured)
  if (env.TURNSTILE_SECRET_KEY) {
    const turnstileToken = String(form.get('cf-turnstile-response') || '').trim();
    if (!turnstileToken) {
      return respondError(
        request,
        `Security verification missing. Please try again or call us at ${FALLBACK_PHONE}.`,
        400
      );
    }
    try {
      const verifyBody = new URLSearchParams({
        secret: env.TURNSTILE_SECRET_KEY,
        response: turnstileToken,
      });
      const ip = request.headers.get('CF-Connecting-IP');
      if (ip) verifyBody.set('remoteip', ip);

      const verifyRes = await fetch(
        'https://challenges.cloudflare.com/turnstile/v0/siteverify',
        {
          method: 'POST',
          body: verifyBody,
          signal: AbortSignal.timeout(10000),
        }
      );
      const verifyJson = (await verifyRes.json()) as { success?: boolean };
      if (!verifyJson.success) {
        return respondError(
          request,
          `Verification expired. Please refresh or call us at ${FALLBACK_PHONE}.`,
          403
        );
      }
    } catch (err) {
      console.error('[estimate] Turnstile check error:', err);
      return respondError(
        request,
        `Sorry, verification timed out. Please call us at ${FALLBACK_PHONE}.`,
        502
      );
    }
  }

  // 3. Build Email Subject & Body with exact Origin Domain + Origin Page URL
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
    console.error('[estimate] RESEND_API_KEY or ESTIMATE_TO_EMAIL not configured in Cloudflare env');
    return respondError(
      request,
      `Online form is completing setup. Please call us directly at ${FALLBACK_PHONE} for an immediate free estimate.`,
      503
    );
  }

  // 4. Send via Resend with strict 10-second timeout and try/catch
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

    if (!res.ok) {
      const errText = await res.text().catch(() => '');
      throw new Error(`Resend HTTP ${res.status}: ${errText}`);
    }
  } catch (err) {
    console.error('[estimate] Resend delivery failed:', err);
    return respondError(
      request,
      `Sorry, something went wrong sending your request. Please call us at ${FALLBACK_PHONE}.`,
      502
    );
  }

  return respondSuccess(request);
}
