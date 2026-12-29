// Understanding near misses: small spelling slips and sounds typed in English letters. No page code here.
const FIX = (() => {
  const RO = typeof roman === 'undefined' ? require('./roman.js') : roman, spell = typeof RO === 'function' ? RO : RO.roman;
  const L = 'ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ', V = 'ㅏㅐㅑㅒㅓㅔㅕㅖㅗㅘㅙㅚㅛㅜㅝㅞㅟㅠㅡㅢㅣ', T = ' ㄱㄲㄳㄴㄵㄶㄷㄹㄺㄻㄼㄽㄾㄿㅀㅁㅂㅄㅅㅆㅇㅈㅊㅋㅌㅍㅎ';
  const plain = s => s.toLowerCase().replace(/[^가-힣a-z0-9]/g, '');
  const jamo = s => [...plain(s)].map(c => { const n = c.charCodeAt(0) - 0xAC00; return n < 0 || n > 11171 ? c : L[n / 588 | 0] + V[(n % 588) / 28 | 0] + T[n % 28].trim(); }).join('');
  // People spell the sounds many ways, so eo/o, eu/u, g/k, r/l and so on count as the same.
  const sound = s => s.toLowerCase().replace(/[^a-z]/g, '').replace(/eo/g, 'o').replace(/eu|oo/g, 'u').replace(/ae/g, 'e').replace(/ee/g, 'i').replace(/sh/g, 's').replace(/ch/g, 'j').replace(/[gq]/g, 'k').replace(/d/g, 't').replace(/b/g, 'p').replace(/l/g, 'r').replace(/(.)\1+/g, '$1');
  function dist(a, b) {
    let row = [...Array(b.length + 1).keys()];
    for (let i = 1; i <= a.length; i++) { const next = [i]; for (let j = 1; j <= b.length; j++) next[j] = Math.min(row[j] + 1, next[j - 1] + 1, row[j - 1] + (a[i - 1] !== b[j - 1])); row = next; }
    return row[b.length];
  }
  const like = (a, b) => { const x = jamo(a), y = jamo(b); return 1 - dist(x, y) / Math.max(x.length, y.length, 1); };
  const hangul = s => /[가-힣]/.test(s);
  const slack = n => n < 5 ? 0 : n < 9 ? 1 : n < 12 ? 2 : 3;
  function closest(word, list, key) {
    const k = key(word); let best = null, d = slack(k.length) + 1;
    for (const w of list) { const n = dist(k, key(w)); if (n < d) { d = n; best = w; } }
    return best;
  }
  const words = a => [...new Set(a.flatMap(s => s.replace(/[.,!?]/g, '').split(' ')).filter(hangul))];
  // Every reading of what was typed: word by word, then as one whole sentence.
  function readings(text, phrases, extra = []) {
    const vocab = words([...phrases, ...extra]), out = [];
    const each = text.replace(/[.,!?]/g, ' ').trim().split(/\s+/).map(w => vocab.includes(w) ? w : hangul(w) ? closest(w, vocab, jamo) || w : /[a-z]/i.test(w) ? closest(w, vocab, x => sound(hangul(x) ? spell(x) : x)) || w : w).join(' ');
    out.push(each);
    const whole = hangul(text) ? jamo : x => sound(hangul(x) ? spell(x) : x), near = whole(text).length > 5 && closest(text, phrases, whole);
    if (near) out.push(near);
    return out.filter(x => plain(x) !== plain(text));
  }
  // A repair must never turn a no into a yes: 맛없었어요 is not a slip for 맛있었어요.
  const NOT = /없|않|못|아니|아뇨|(^|\s)안(?=\s|매|맵|먹|가|돼|좋|해|달)/;
  // Judge an answer. `fixed` is set when it only worked after reading past a slip.
  function judge(talk, o, st, text, phrases) {
    const r = talk.answer(o, st, text), after = x => talk.nextState(x.o);
    if (r.rescue || r.sure) return r;
    const names = ['PLACES', 'ITEMS', 'DISHES'].flatMap(k => Object.keys(talk[k] || {}));
    for (const fixed of readings(text, phrases, names)) {
      if (NOT.test(text) && !NOT.test(fixed)) continue;
      const x = talk.answer(o, st, fixed);
      if (x.ok && (!r.ok || (after(r) !== 'end' && !x.o.left && !x.rescue && better(r, x)))) return { ...x, fixed };
    }
    return r;
  }
  // What was settled, leaving out what was only talked about.
  const core = ({ hi, about, tried, ...o }) => JSON.stringify(o);
  // Something was understood as typed. Only prefer the repaired reading if it got more out of it.
  const better = (r, x) => (r.note && !x.note) || (r.o.other && !x.o.other) || (!x.o.other && !x.note && core(x.o).length > core(r.o).length);
  // A model sentence that means the same thing and is close to what was said.
  function model(talk, o, st, r, text, hints) {
    const same = h => { const x = talk.answer(o, st, h[0]); return x.ok && core(x.o) === core(r.o); };
    const a = hints.filter(same).map(h => [like(r.fixed || text, h[0]), h]).sort((x, y) => y[0] - x[0])[0];
    return a && a[0] >= .6 && plain(a[1][0]) !== plain(text) ? a[1] : null;
  }
  const nearest = (text, list) => closest(text, list, hangul(text) ? jamo : x => sound(hangul(x) ? spell(x) : x));
  return { nearest, NOT, judge, model, like, hangul, plain, readings };
})();
if (typeof module !== 'undefined') module.exports = FIX;
