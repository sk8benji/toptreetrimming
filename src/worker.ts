// Cloudflare Worker: static assets only. Online estimate form removed 2026-12-29 (spam);
// /api/estimate is permanently disabled (410) and /thank-you/ redirects home.

interface Env {
  ASSETS: { fetch: (req: Request) => Promise<Response> };
}

const FALLBACK_PHONE = '(818) 390-9264';

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    if (url.pathname === '/api/estimate' || url.pathname === '/api/estimate/') {
      const wantsJson = (request.headers.get('accept') || '').includes('application/json');
      const message = `Online form disabled. Please call us at ${FALLBACK_PHONE} for a free estimate.`;
      return new Response(
        wantsJson ? JSON.stringify({ ok: false, error: message }) : message,
        {
          status: 410,
          headers: { 'Content-Type': wantsJson ? 'application/json' : 'text/plain; charset=utf-8' },
        },
      );
    }
    if (url.pathname === '/thank-you' || url.pathname === '/thank-you/') {
      return Response.redirect(new URL('/', request.url).toString(), 301);
    }
    return env.ASSETS.fetch(request);
  },
};
