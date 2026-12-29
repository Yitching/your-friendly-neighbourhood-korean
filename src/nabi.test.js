// The website's chat endpoint, with a stand-in for Gemini.
const a = require('assert'), h = require('../api/nabi.js'), old = global.fetch, env = { ...process.env };
const turns = [{ ko: '안녕하세요!', en: 'Hi' }, { me: true, text: '저는 수지예요' }], good = { ko: '반가워요!', en: 'Nice to meet you', fix: '' };
let sent, answer, queue = [], calls = 0;
global.fetch = async (u, o) => { sent = { u, o, b: JSON.parse(o.body) }; calls++; return queue.shift() || answer; };
const gem = (text, x = {}) => ({ ok: true, status: 200, json: async () => ({ candidates: [{ finishReason: 'STOP', content: { parts: [{ text }] }, ...x }] }) });
const call = (body, head = {}, method = 'POST') => new Promise(ok => { const r = { setHeader() { }, end(t) { ok([this.statusCode, JSON.parse(t), t]); } }; h({ method, body, headers: { host: 'x.app', origin: 'https://x.app', 'content-type': 'application/json', 'x-real-ip': Math.random() + '', ...head } }, r); });
(async () => {
  delete process.env.GEMINI_API_KEY; delete process.env.NABI_CODE; delete process.env.GEMINI_MODEL;
  a.deepEqual((await call(null, {}, 'GET'))[1], { ready: false, here: true }); a.equal((await call({}))[0], 503);
  process.env.GEMINI_API_KEY = 'secret-key'; process.env.NABI_CODE = 'open';
  const g = await call(null, { 'x-vercel-ip-country': 'DE' }, 'GET'); a.deepEqual(g[1], { ready: true, here: false }); a(!/secret|open/.test(g[2]));
  const ok = { code: 'open', topic: 0, level: 'new', turns };
  a.equal((await call(ok, { 'x-vercel-ip-country': 'GB' }))[0], 451); a.equal((await call(ok, { origin: 'https://evil.app' }))[0], 403); a.equal((await call(ok, { origin: undefined }))[0], 403);
  for (const code of ['', 'no', null, { a: 1 }]) a.equal((await call({ ...ok, code }))[0], 401);
  a.equal((await call({ code: 'open', check: true }))[0], 200); a.equal(sent, undefined);
  for (const x of [{ topic: 9 }, { topic: '0' }, { turns: [] }, { turns: [turns[1]] }, { turns: [turns[0], { me: true, text: 'x'.repeat(301) }] }, { turns: [turns[0], { ko: 'a', en: '' }] }, { turns: Array(40).fill(turns).flat() }]) a.equal((await call({ ...ok, ...x }))[0], 400);
  a.equal(sent, undefined);
  answer = gem('```json\n' + JSON.stringify(good) + '\n```'); const r = await call(ok); a.equal(r[0], 200); a.equal(r[1].reply.ko, good.ko); a(!r[2].includes('secret'));
  a.equal(sent.o.headers['x-goog-api-key'], 'secret-key'); a(!sent.u.includes('secret')); a.deepEqual(sent.b.contents.map(c => c.role), ['user', 'model', 'user']); a(sent.b.systemInstruction.parts[0].text.includes('beginner'));
  a(!sent.b.generationConfig.responseSchema.properties.done); a.equal((await call({ ...ok, topic: 's14' }))[0], 200); a(sent.b.generationConfig.responseSchema.properties.done); a(sent.b.systemInstruction.parts[0].text.includes('skincare shop assistant')); a.equal((await call({ ...ok, topic: 's99' }))[0], 400);
  const log = console.error; console.error = () => { };
  answer = { ok: false, status: 429, json: async () => ({}) }; a.equal((await call(ok))[1].code, 'minute_limit');
  answer = { ...answer, json: async () => ({ error: { details: [{ violations: [{ quotaId: 'GenerateRequestsPerDayPerProjectPerModel-FreeTier' }] }] } }) }; a.equal((await call(ok))[1].code, 'daily_limit');
  answer = { ok: false, status: 400, json: async () => ({ error: { message: 'API key not valid' } }) }; const bad = await call(ok); a.equal(bad[0], 502); a(!bad[2].includes('API key'));
  answer = gem('', { finishReason: 'SAFETY' }); a.equal((await call(ok))[1].code, 'refused'); for (const t of ['hello', '{"ko":"hi"}', '']) { answer = gem(t); a.equal((await call(ok))[0], 502); }
  const busy = { ok: false, status: 503, json: async () => ({}) }; answer = gem(JSON.stringify(good));
  queue = [busy]; calls = 0; a.equal((await call(ok))[0], 200); a.equal(calls, 2); queue = [gem('{"ko":"반')]; a.equal((await call(ok))[0], 200);
  queue = [busy, busy]; calls = 0; a.equal((await call(ok))[0], 502); a.equal(calls, 2); queue = [{ ...busy, status: 429 }]; calls = 0; a.equal((await call(ok))[0], 429); a.equal(calls, 1);
  console.error = log;
  for (let i = 0; i < 10; i++) await call({ ...ok, code: 'x' }, { 'x-real-ip': 'z' }); a.equal((await call(ok, { 'x-real-ip': 'z' }))[1].code, 'slow_down');
  global.fetch = old; process.env = env; console.log('nabi ok');
})().catch(e => { console.error(e); process.exit(1); });
