// Cloudflare Worker: serves site/ and handles POST /api/enquiry (email via Resend). Nothing is stored.
// Secrets/vars (Cloudflare dashboard or `wrangler secret put`): RESEND_API_KEY, ENQUIRY_TO, ENQUIRY_FROM.
// EMAIL_DRY_RUN=1 logs instead of sending (local dev and tests).

const FIELDS = { type: 'Need', room: 'Room', when: 'Timing', budget: 'Budget', name: 'Name', contact: 'Contact', area: 'Area', note: 'Notes' };
const MAX = { note: 2000 }; // every other field: 200
const clean = (v, n) => String(v ?? '').replace(/\r/g, '').trim().slice(0, n);
const json = (body, status = 200) => new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json' } });

export async function handleEnquiry(request, env) {
  // Browsers send Origin on cross-site posts: refuse those, and oversized bodies.
  const origin = request.headers.get('origin');
  if (origin && origin !== new URL(request.url).origin) return json({ ok: false, error: 'forbidden' }, 403);
  if (Number(request.headers.get('content-length') || 0) > 20000) return json({ ok: false, error: 'too_large' }, 413);
  const ct = request.headers.get('content-type') || '';
  let raw;
  try {
    raw = ct.includes('json') ? await request.json() : Object.fromEntries(await request.formData());
  } catch { return json({ ok: false, error: 'bad_request' }, 400); }

  if (clean(raw.website, 50)) return json({ ok: true }); // honeypot: pretend success, send nothing

  const d = {};
  for (const k of Object.keys(FIELDS)) d[k] = clean(raw[k], MAX[k] || 200);
  if (!d.name || !d.contact) return json({ ok: false, error: 'missing', fields: ['name', 'contact'].filter(k => !d[k]) }, 422);

  if (env.EMAIL_DRY_RUN) { console.log('enquiry (dry run):', d); return json({ ok: true }); }
  if (!env.RESEND_API_KEY || !env.ENQUIRY_TO || !env.ENQUIRY_FROM) return json({ ok: false, error: 'not_configured' }, 503);

  const text = Object.entries(FIELDS).filter(([k]) => d[k]).map(([k, l]) => `${l}: ${d[k]}`).join('\n');
  const subject = `New brief: ${d.type || 'enquiry'}${d.area ? ' - ' + d.area : ''}`.replace(/[\r\n]+/g, ' ');
  let res;
  try { res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from: env.ENQUIRY_FROM, to: env.ENQUIRY_TO, subject, text,
      ...(/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(d.contact) ? { reply_to: d.contact } : {}),
    }),
  }); } catch { return json({ ok: false, error: 'send_failed' }, 502); }
  return res.ok ? json({ ok: true }) : json({ ok: false, error: 'send_failed' }, 502);
}

// Security headers on every response. CSP allows inline script/style because the pages use a few inline blocks;
// tighten with hashes later if those are moved out.
const SECURITY = {
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'DENY',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=(), payment=()',
  'Strict-Transport-Security': 'max-age=15552000',
  'Content-Security-Policy': "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; media-src 'self'; font-src 'self'; connect-src 'self'; form-action 'self'; frame-ancestors 'none'; base-uri 'self'; object-src 'none'",
};
const secure = (res) => {
  if (res.status >= 300 && res.status < 400) return res; // redirects: leave as is (immutable headers)
  const out = new Response(res.body, res);
  for (const [k, v] of Object.entries(SECURITY)) out.headers.set(k, v);
  return out;
};

export default {
  async fetch(request, env) { return secure(await route(request, env)); },
};

async function route(request, env) {
    const { pathname } = new URL(request.url);
    if (pathname === '/api/enquiry') {
      if (request.method !== 'POST') return new Response('Method not allowed', { status: 405, headers: { Allow: 'POST' } });
      const res = await handleEnquiry(request, env);
      // No-JS form post: redirect back with a flag instead of showing raw JSON.
      if (!(request.headers.get('accept') || '').includes('json')) {
        return Response.redirect(new URL(res.ok ? '/contact/?sent=1' : '/contact/?error=1', request.url), 303);
      }
      return res;
    }
    return env.ASSETS.fetch(request);
}
