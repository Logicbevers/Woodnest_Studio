// Run: node tools/test_enquiry.mjs  (checks the enquiry Worker with a mocked Resend; no network)
import assert from 'node:assert/strict';
import worker from '../worker/index.js';

const env = { RESEND_API_KEY: 'k', ENQUIRY_TO: 'to@example.com', ENQUIRY_FROM: 'Woodnest <hi@example.com>', ASSETS: { fetch: () => new Response('asset') } };
const post = (body, headers = { 'content-type': 'application/json', accept: 'application/json' }) =>
  worker.fetch(new Request('http://x/api/enquiry', { method: 'POST', headers, body: typeof body === 'string' ? body : JSON.stringify(body) }), env);
let sent = [];
globalThis.fetch = async (url, init) => { sent.push({ url, init, body: JSON.parse(init.body) }); return new Response('{}', { status: 200 }); };

let r = await post({ name: 'A', contact: 'a@b.co', type: 'Study', area: 'W4\nBcc: x', note: 'hi' });
assert.equal(r.status, 200); assert.equal(sent.length, 1);
assert.equal(sent[0].body.to, 'to@example.com'); assert.equal(sent[0].body.reply_to, 'a@b.co');
assert.ok(!/[\r\n]/.test(sent[0].body.subject), 'subject has no newlines');
assert.match(sent[0].body.text, /Name: A/);

sent = []; r = await post({ name: 'A', contact: '07000', website: 'spam' });
assert.equal(r.status, 200); assert.equal(sent.length, 0, 'honeypot sends nothing');

r = await post({ name: 'A' }); assert.equal(r.status, 422);
r = await post('not json'); assert.equal(r.status, 400);

globalThis.fetch = async () => new Response('', { status: 500 });
r = await post({ name: 'A', contact: '07000' }); assert.equal(r.status, 502);

r = await worker.fetch(new Request('http://x/api/enquiry', { method: 'POST', headers: { 'content-type': 'application/x-www-form-urlencoded' }, body: 'name=A&contact=07000' }), { ...env, EMAIL_DRY_RUN: '1' });
assert.equal(r.status, 303); assert.match(r.headers.get('location'), /thank-you/);

r = await worker.fetch(new Request('http://x/api/enquiry'), env); assert.equal(r.status, 405);
r = await worker.fetch(new Request('http://x/'), env); assert.equal(await r.text(), 'asset');
r = await post({ name: 'A', contact: '07000' }, { 'content-type': 'application/json', accept: 'application/json' });
globalThis.fetch = async () => new Response('{}');
r = await worker.fetch(new Request('http://x/api/enquiry', { method: 'POST', headers: { 'content-type': 'application/json', accept: 'application/json' }, body: JSON.stringify({ name: 'A', contact: '07000' }) }), { ASSETS: env.ASSETS });
assert.equal(r.status, 503, 'unconfigured env fails loudly');
r = await worker.fetch(new Request('http://x/'), env);
assert.equal(r.headers.get('x-content-type-options'), 'nosniff'); assert.match(r.headers.get('content-security-policy'), /frame-ancestors 'none'/);
r = await post({ name: 'A', contact: 'a@b.co' }); assert.equal(r.headers.get('x-frame-options'), 'DENY');
r = await post({ name: 'A', contact: 'a@b.co' }, { 'content-type': 'application/json', accept: 'application/json', origin: 'http://evil.example' });
assert.equal(r.status, 403, 'cross-site post refused');
r = await post({ name: 'A', contact: 'a@b.co' }, { 'content-type': 'application/json', accept: 'application/json', 'content-length': '99999' });
assert.equal(r.status, 413, 'oversized post refused');
globalThis.fetch = async () => { throw new Error('network'); };
r = await post({ name: 'A', contact: 'a@b.co' }); assert.equal(r.status, 502, 'network failure to Resend is a clean 502');
console.log('enquiry worker: all checks passed');
