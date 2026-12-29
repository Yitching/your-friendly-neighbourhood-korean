// Free chat with Nabi on the website, answered by Google Gemini's free plan.
// Settings, kept in Vercel and never in this repository:
//   GEMINI_API_KEY  the key from Google AI Studio
//   NABI_CODE       the access code people type before chatting
//   GEMINI_MODEL    optional, to use another model
const { createHash, timingSafeEqual } = require('crypto');
const NABI = require('../src/nabi.js');
const MODEL = 'gemini-3.5-flash-lite';
// Google's terms only allow paid plans for apps serving the EEA, Switzerland and the UK.
const PAID_ONLY = new Set('AT BE BG HR CY CZ DK EE FI FR DE GR HU IE IT LV LT LU MT NL PL PT RO SK SI ES SE IS LI NO CH GB'.split(' '));
const same = (a, b) => timingSafeEqual(...[a, b].map(x => createHash('sha256').update(String(x)).digest()));

// Wrong codes and floods per visitor. Kept in memory, so it only slows people down.
const seen = new Map();
function tooMany(key, max, ms) {
  const now = Date.now(); if (seen.size > 5000) seen.clear();
  const list = (seen.get(key) || []).filter(t => now - t < ms); list.push(now); seen.set(key, list);
  return list.length > max;
}

// Only a real Nabi chat gets through, so the key can't be used for anything else.
function chat(b) {
  const t = b.turns, text = (x, n) => typeof x === 'string' && x.trim().length > 0 && x.length <= n;
  if (!NABI.topic(b.topic) || !Array.isArray(t) || t.length < 2 || t.length > NABI.MAX * 2 || t.length % 2) return null;
  if (!t.every((x, i) => x && (i % 2 ? x.me === true && text(x.text, 300) : text(x.ko, 300) && typeof x.en === 'string' && x.en.length <= 400))) return null;
  return NABI.messages(b.topic, b.level === 'new' ? 'new' : 'some', t.map(x => x.me ? { me: true, text: x.text } : { ko: x.ko, en: x.en }));
}

const S = { type: 'STRING' }, pair = { type: 'OBJECT', properties: { ko: S, en: S }, required: ['ko', 'en'], propertyOrdering: ['ko', 'en'] };
const step = { type: 'OBJECT', properties: { ko: S, en: S, add: S }, required: ['ko', 'en', 'add'], propertyOrdering: ['ko', 'en', 'add'] };
const KEYS = ['ko', 'en', 'understood', 'fix', 'why', 'grow', 'try'];
const SHAPE = { type: 'OBJECT', properties: { ko: S, en: S, understood: { type: 'BOOLEAN' }, fix: S, why: S, grow: { type: 'ARRAY', items: step }, try: { type: 'ARRAY', items: pair } }, required: KEYS, propertyOrdering: KEYS };

// Acting out a scene also reports which of the three tasks are done.
const SCENE = { ...SHAPE, properties: { ...SHAPE.properties, done: { type: 'ARRAY', items: { type: 'INTEGER' } } }, required: [...KEYS, 'done'], propertyOrdering: [...KEYS, 'done'] };

// One request to Gemini: [status, answer for the page, worth another try].
async function once(body, key, said) {
  try {
    const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(process.env.GEMINI_MODEL || MODEL)}:generateContent`, { method: 'POST', headers: { 'content-type': 'application/json', 'x-goog-api-key': key }, signal: AbortSignal.timeout(15000), body });
    const d = await r.json().catch(() => ({}));
    if (!r.ok) {
      // Written to the site's own log: Google's reason, never what anyone said.
      const quota = (d.error?.details || []).flatMap(x => x.violations || []).map(v => `${v.quotaId} ${v.quotaValue || ''}`).join(', ');
      console.error('Gemini', r.status, d.error?.status, quota || String(d.error?.message || '').slice(0, 200));
      return r.status === 429 ? [429, { code: /PerDay/i.test(quota) ? 'daily_limit' : 'minute_limit' }] : [502, { code: 'upstream_error' }, r.status >= 500];
    }
    const c = d.candidates?.[0];
    if (!c || /SAFETY|BLOCKLIST|PROHIBITED|SPII/.test(c.finishReason || '')) return [422, { code: 'refused' }];
    const text = (c.content?.parts || []).filter(p => !p.thought).map(p => p.text || '').join('');
    const reply = JSON.parse(text.slice(text.indexOf('{'), text.lastIndexOf('}') + 1));
    if (!NABI.read(reply, said)) throw Error('no Korean in the reply');
    return [200, { reply }];
  } catch (e) { console.error('Nabi', e.name); return [502, { code: 'upstream_error' }, true]; }
}

async function handler(req, res) {
  const end = (status, body) => { res.statusCode = status; res.setHeader('content-type', 'application/json'); res.setHeader('cache-control', 'no-store'); res.end(JSON.stringify(body)); };
  const { GEMINI_API_KEY: key, NABI_CODE: code } = process.env, h = req.headers, away = PAID_ONLY.has(h['x-vercel-ip-country']);
  if (req.method === 'GET') return end(200, { ready: !!(key && code), here: !away });
  if (req.method !== 'POST') return end(405, { code: 'method' });
  if (!key || !code) return end(503, { code: 'not_ready' });
  if (away) return end(451, { code: 'region' });
  let from = ''; try { from = new URL(h.origin).host; } catch { }
  if (from !== h.host || !/^application\/json/.test(h['content-type'] || '')) return end(403, { code: 'origin' });
  const who = String(h['x-real-ip'] || 'someone');
  if ((seen.get('bad' + who) || []).filter(t => Date.now() - t < 6e5).length >= 10) return end(429, { code: 'slow_down' });
  let b; try { b = req.body; if (typeof b === 'string') b = JSON.parse(b); } catch { b = null; }
  if (!b || typeof b !== 'object') return end(400, { code: 'bad_request' });
  if (!same(b.code || '', code)) { tooMany('bad' + who, 10, 6e5); return end(401, { code: 'bad_code' }); }
  if (b.check) return end(200, { ok: true });
  const m = chat(b); if (!m) return end(400, { code: 'bad_request' });
  if (tooMany('chat' + who, 15, 6e4)) return end(429, { code: 'slow_down' });
  const body = JSON.stringify({ systemInstruction: { parts: [{ text: m[0].content }] }, contents: [{ role: 'user', parts: [{ text: '(The learner joins the chat.)' }] }, ...m.slice(1).map(x => ({ role: x.role === 'user' ? 'user' : 'model', parts: [{ text: x.content }] }))], generationConfig: { responseMimeType: 'application/json', responseSchema: NABI.topic(b.topic).tasks ? SCENE : SHAPE, maxOutputTokens: 2048 } });
  // The free service is sometimes busy or sends half a reply, so it gets a second try. A used-up limit doesn't.
  let out; for (let n = 0; n < 2; n++) { out = await once(body, key, m.at(-1).content); if (!out[2]) break; if (!n) await new Promise(r => setTimeout(r, 700)); }
  return end(out[0], out[1]);
}
module.exports = handler;
