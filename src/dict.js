// The pop-up dictionary: finds the dictionary word inside a word as written, and says what was added to it. No page code here.
const DICT = (() => {
  const K = typeof COURSE === 'undefined' ? require('./course.js') : COURSE, MORE = typeof DICTWORDS === 'undefined' ? require('./dict-words.js') : DICTWORDS;
  // Words are compared letter by letter, so that 갈게요 is seen as 가 + ㄹ게요.
  const L = 'ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ', V = 'ㅏㅐㅑㅒㅓㅔㅕㅖㅗㅘㅙㅚㅛㅜㅝㅞㅟㅠㅡㅢㅣ', T = ' ㄱㄲㄳㄴㄵㄶㄷㄹㄺㄻㄼㄽㄾㄿㅀㅁㅂㅄㅅㅆㅇㅈㅊㅋㅌㅍㅎ';
  const jamo = s => [...s].map(c => { const n = c.charCodeAt(0) - 0xAC00; return n < 0 || n > 11171 ? c : L[n / 588 | 0] + V[(n % 588) / 28 | 0] + T[n % 28].trim(); }).join('');
  const tail = c => { const n = c.charCodeAt(0) - 0xAC00; return n < 0 || n > 11171 ? '' : T[n % 28].trim(); };

  // ---- entries: {word, en, ex, id} ----
  const nouns = new Map(), verbs = new Map(), whole = new Map();
  const put = (m, word, en, x = {}) => { if (!m.has(word)) m.set(word, { word, en, ...x }); else if (x.ex && !m.get(word).ex) Object.assign(m.get(word), x, m.get(word).yo && { yo: m.get(word).yo }); };
  for (const [w, en] of MORE.nouns) put(nouns, w, en);
  for (const [w, yo, en] of MORE.verbs) put(verbs, w, en, { yo });
  for (const [w, en] of MORE.whole) put(whole, w, en);
  K.packs.forEach((p, i) => p[1].forEach((x, j) => {
    const o = { id: `pack${i}-w${j}`, clip: x[0] }; if (x[2]) Object.assign(o, { ex: x[2].replace(/[[\]]/g, ''), exEn: x[3] });
    if (x[4]) put(verbs, x[4], x[1], { ...o, yo: x[4].endsWith('하다') ? x[4].slice(0, -2) + '해요' : MORE.yo[x[4]] || x[0] });
    else if (/요$/.test(x[0]) && !nouns.has(x[0])) { const v = [...verbs.values()].find(v => v.yo === x[0]); if (v) Object.assign(v, { ...o, ...v }); else put(whole, x[0], x[1], o); }
    else put(nouns, x[0], x[1], o);
  }));

  // ---- the three shapes a verb takes before endings ----
  // s: 먹 (+고), u: 먹으 (+면), a: 먹어 (+요). Each may have more than one spelling.
  function shapes(w, yo) {
    const stem = w.slice(0, -1), last = stem[stem.length - 1], f = tail(last), J = jamo(stem), a = jamo(yo.replace(/요$/, '')), cut = J.slice(0, -1), as = [a];
    let u = [J], s = [J];
    if (w === '말다') as.push(jamo('마'));
    if (w === '아니다') as.push(jamo('아니야'), jamo('아니어'), jamo('아녀'));
    if (/세요$/.test(yo) && stem.endsWith('시')) as.push(jamo(stem.slice(0, -1) + '셔'));
    if (stem.endsWith('주')) as.push(jamo(stem + '어'));
    if (stem.endsWith('보')) as.push(jamo(stem + '아'));
    if (stem.endsWith('하')) as.push(jamo(stem.slice(0, -1) + '하여'));
    if (stem.endsWith('되')) as.push(jamo(stem.slice(0, -1) + '되어'));
    if (f === 'ㄹ') { u = [J, cut]; s = [J, cut]; }
    else if (f) {
      const irr = !a.startsWith(J + 'ㅇ');
      u = [f === 'ㅂ' && irr ? cut + 'ㅇㅜ' : f === 'ㄷ' && irr ? cut + 'ㄹㅇㅡ' : f === 'ㅅ' && irr ? cut + 'ㅇㅡ' : f === 'ㅎ' && irr ? cut : J + 'ㅇㅡ'];
    }
    return { s, u, a: as, end: f };
  }
  // ---- endings: [letters, as shown, meaning, what may follow] ----
  const E = (l, x) => l.trim().split('\n').map(r => { const [t, show, en, next] = r.split('|'); return [jamo(t.trim()), show, en, next || '']; });
  const AFTER_S = E(`
고|-고|and, or part of -고 싶어요 (want to) and -고 있어요 (doing now)
고요|-고요|and also
고는|-고는|and then
지만|-지만|but
지|-지|before 않아요 (not), 마세요 (don't) or 못해요 (can't)|p
지요|-지요?|right?, isn't it?
죠|-죠?|right?, isn't it?
지|-지?|right? (casual)
는|-는|describes the noun after it: the one that does this
는데|-는데|sets the scene: but, and, so
는데요|-는데요|sets the scene, softly
네요|-네요|noticing something: oh, it is!
네|-네|noticing something (casual)
는군요|-는군요|oh, I see
군요|-군요|oh, I see
게|-게|in a way that, or part of -게 됐어요 (it turned out)
기|-기|turns it into a thing: doing|p
기로|-기로|with 했어요: decided to
다가|-다가|in the middle of doing it
거나|-거나|or
자|-자|let's (casual)
자고|-자고|quoting "let's"
습니다|-습니다|formal ending
습니까|-습니까?|formal question
는지|-는지|whether, or what/when/how
던|-던|used to
나요|-나요?|a soft question
잖아요|-잖아요|as you know
거든요|-거든요|you see, because
도록|-도록|so that
더라고요|-더라고요|I found that
다|-다|dictionary form, also written style
는다|-는다|written style: does
`), AFTER_U = E(`
면|-(으)면|if, when
면서|-(으)면서|while
려고|-(으)려고|intending to
려고요|-(으)려고요|I'm planning to
려면|-(으)려면|if you want to
러|-(으)러|in order to (with going or coming)
니까|-(으)니까|because, so
니까요|-(으)니까요|because, you see
니|-(으)니|because, so
세요|-(으)세요|please do, or respectful present
십시오|-(으)십시오|please do (formal)
ㄴ|-(으)ㄴ|describes the noun after it: that did, or that is
ㄴ데|-(으)ㄴ데|sets the scene: but, and, so
ㄴ데요|-(으)ㄴ데요|sets the scene, softly
ㄴ지|-(으)ㄴ지|whether, or how
ㄴ가요|-(으)ㄴ가요?|a soft question
ㄴ다|-ㄴ다|written style: does
ㄴ다고|-ㄴ다고|quoting: that they do
ㄹ|-(으)ㄹ|describes something still to come. Also in -ㄹ 거예요, -ㄹ 수 있어요 and -ㄹ 때
ㄹ게요|-(으)ㄹ게요|I'll do it (a promise)
ㄹ게|-(으)ㄹ게|I'll do it (casual)
ㄹ까요|-(으)ㄹ까요?|shall we?, I wonder
ㄹ까|-(으)ㄹ까?|shall we? (casual)
ㄹ래요|-(으)ㄹ래요|feel like doing it
ㄹ래|-(으)ㄹ래|feel like doing it (casual)
ㄹ지|-(으)ㄹ지|whether it will
ㅂ니다|-ㅂ니다|formal ending
ㅂ니까|-ㅂ니까?|formal question
ㅂ시다|-(으)ㅂ시다|let's (to a group)
라고|-(으)라고|quoting "do it"
`), AFTER_A = E(`
|-아/어|casual ending, or joins the next verb
요|-아/어요|polite ending
서|-아/어서|so, because, or and then
서요|-아/어서요|because, you see
야|-아/어야|with 돼요: have to
도|-아/어도|even if. With 돼요: may
도요|-아/어도요|even if
`);
  const PAST = ['-았/었', 'past'], WILL = ['-겠', 'will, or must be'], HON = ['-(으)시', 'respect for the person doing it'];
  const has = (l, r) => l.filter(e => e[0] === r || (e[3] === 'p' && r.startsWith(e[0]) && particle(r.slice(e[0].length)))).map(e => [[e[1], e[2]], ...(e[0] === r ? [] : particle(r.slice(e[0].length)))]);
  // Everything that `r` (letters) can be, as endings on a verb with these shapes. Returns lists of [ending, meaning].
  function endings(r, sh, deep = 0) {
    const out = [];
    for (const s of sh.s) if (r.startsWith(s)) { const x = r.slice(s.length); if (x) out.push(...has(AFTER_S, x).filter(e => sh.end || !/^-습/.test(e[0][0])));
      if (deep < 3 && x.startsWith('ㄱㅔㅆ')) out.push(...endings(r, { s: [s + 'ㄱㅔㅆ'], u: [s + 'ㄱㅔㅆㅇㅡ'], a: [s + 'ㄱㅔㅆㅇㅓ'], end: 'ㅆ', past: 1 }, deep + 1).map(e => [WILL, ...e])); }
    for (const u of sh.u) if (r.startsWith(u)) { const x = r.slice(u.length); if (x) out.push(...has(AFTER_U, x));
      if (deep < 2 && !sh.past && /^ㅅ[ㅣㅕㅔ]/.test(x) && x !== 'ㅅㅔㅇㅛ' && x !== 'ㅅㅣㅂㅅㅣㅇㅗ') out.push(...endings(r, { s: [u + 'ㅅㅣ'], u: [u + 'ㅅㅣ'], a: [u + 'ㅅㅕ', u + 'ㅅㅔ', u + 'ㅅㅣㅇㅓ'], end: '' }, deep + 1).map(e => [HON, ...e])); }
    for (const a of sh.a) if (r.startsWith(a)) { const x = r.slice(a.length); out.push(...has(AFTER_A, x));
      if (deep < 3 && !sh.past && x[0] === 'ㅆ') out.push(...endings(r, { s: [a + 'ㅆ'], u: [a + 'ㅆㅇㅡ'], a: [a + 'ㅆㅇㅓ'], end: 'ㅆ', past: 1 }, deep + 1).map(e => [PAST, ...e])); }
    if (!sh.past && !deep) for (const a of sh.a) if (r.startsWith(a + 'ㅈ')) out.push(...endings(r, { s: [a + 'ㅈㅣ'], u: [a + 'ㅈㅣ'], a: [a + 'ㅈㅕ'], end: '' }, 1).map(e => [['-아/어지다', 'become, get'], ...e]));
    return out;
  }
  // ---- particles, and "to be" after a noun ----
  const JOSA = MORE.particles.filter(p => !/^[ㄴㄹ]$/.test(p[0])).map(([t, show, en]) => [jamo(t), show, en]).sort((a, b) => b[0].length - a[0].length);
  const SHORT = ['저', '나', '너', '이거', '그거', '저거', '뭐', '누구', '여기', '거기', '어디', '우리'];
  const BE = [{ s: ['ㅇㅣ', ''], u: ['ㅇㅣ', ''], a: ['ㅇㅣㅇㅔ', 'ㅇㅖ', 'ㅇㅣㅇㅑ', 'ㅇㅑ', 'ㅇㅣㅇㅓ', 'ㅇㅕ'], end: '' }];
  function particle(r, deep = 0) {
    if (!r) return [];
    for (const [t, show, en] of JOSA) if (r === t) return [[show, en]];
    if (deep < 2) for (const [t, show, en] of JOSA) if (r.startsWith(t)) { const x = particle(r.slice(t.length), deep + 1); if (x) return [[show, en], ...x]; }
    return null;
  }
  // A particle and then "to be": 9시부터예요.
  function both(r) { for (const [t, show, en] of JOSA) if (t.length > 2 && r.startsWith(t)) { const b = being(r.slice(t.length)); if (b) return [[show, en], ...b]; } return null; }
  function being(r) {
    if (!/^(ㅇ[ㅣㅖㅑㅕ]|ㅈㅛ|ㅂㄴㅣ|ㄴㄷㅔ|ㅅ[ㅣㅔ]|ㄴㅔㅇㅛ)/.test(r)) return null;
    const x = endings(r, BE[0])[0]; if (!x) return null;
    return [['이다', 'to be: am, is, are'], ...x.filter(e => !/^-아\/어요?$/.test(e[0]))];
  }

  // ---- numbers ----
  const D = { 영: 0, 공: 0, 일: 1, 이: 2, 삼: 3, 사: 4, 오: 5, 육: 6, 칠: 7, 팔: 8, 구: 9 }, UNIT = { 십: 10, 백: 100, 천: 1000 };
  function number(w) {
    if (w.length < 2 || !/^[일이삼사오육칠팔구십백천만]+$/.test(w)) return null;
    let sum = 0, part = 0, d = 0; for (const c of w) { if (c in D) { if (d) return null; d = D[c]; } else if (UNIT[c]) { part += (d || 1) * UNIT[c]; d = 0; } else { sum += (part + d || 1) * 10000; part = d = 0; } }
    return sum + part + d;
  }
  const TEN = { 열: 10, 스물: 20, 스무: 20, 서른: 30, 마흔: 40, 쉰: 50 }, ONE = { 하나: 1, 한: 1, 둘: 2, 두: 2, 셋: 3, 세: 3, 넷: 4, 네: 4, 다섯: 5, 여섯: 6, 일곱: 7, 여덟: 8, 아홉: 9 };
  const native = w => { const m = w.match(/^(열|스물|서른|마흔|쉰)(.+)$/); return m && ONE[m[2]] ? TEN[m[1]] + ONE[m[2]] : null; };

  // ---- look a word up ----
  const clean = s => s.replace(/[^가-힣ㄱ-ㅎㅏ-ㅣ\s]/g, ' ').replace(/\s+/g, ' ').trim();
  const SH = new Map(); const shape = v => SH.get(v.word) || SH.set(v.word, shapes(v.word, v.yo)).get(v.word);
  function find(raw) {
    const w = clean(raw); if (!w || w.includes(' ')) return [];
    const out = [], add = (e, parts, score) => { const o = out.find(x => x.word === e.word); if (!o) out.push({ ...e, parts, score }); else if (score > o.score) Object.assign(o, { parts, score }); };
    if (whole.has(w)) add(whole.get(w), [], 100);
    else if (/요$/.test(w) && whole.has(w.slice(0, -1))) add(whole.get(w.slice(0, -1)), [['요', 'makes a short answer polite']], 70);
    if (nouns.has(w)) add(nouns.get(w), [], 90);
    const num = number(w) ?? native(w); if (num !== null) add({ word: w, en: `the number ${num.toLocaleString('en')}` }, [], 80);
    const J = jamo(w);
    for (let n = w.length - 1; n > 0; n--) {
      const base = w.slice(0, n), e = nouns.get(base), k = number(base) ?? native(base), x = e || (k !== null ? { word: base, en: `the number ${k.toLocaleString('en')}` } : null);
      if (!x) continue; const r = jamo(w.slice(n)), is = /^ㅇ(ㅣㅇㅔ|ㅖ)ㅇㅛ$/.test(r), p = is || (base === '이' && r === 'ㅇㅔㅇㅛ') ? null : particle(r), b = p ? null : being(r) || both(r), low = (r === 'ㅇㅛ' ? 4 : 0) + (k !== null && base.length < 2 ? 5 : 0) - (SHORT.includes(base) ? 6 : 0);
      if (p) add(x, p, 50 + n * 4 - p.length - low); else if (b) add(x, b, 48 + n * 4 - b.length);
    }
    // 전 = 저 + 는, 뭘 = 뭐 + 를: the particle sits in the last block.
    const last = w.slice(-1), t = tail(last); if (t === 'ㄴ' || t === 'ㄹ') { const base = w.slice(0, -1) + String.fromCharCode(last.charCodeAt(0) - (t === 'ㄴ' ? 4 : 8)); if (SHORT.includes(base) && !whole.has(w)) add(nouns.get(base), [MORE.particles.find(p => p[0] === t).slice(1)], 60); }
    for (const v of verbs.values()) {
      if (v.word === w) { add(v, [], 95); continue; }
      if (J[0] !== jamo(v.word[0])[0] || v.word.includes(' ')) continue;
      for (const p of endings(J, shape(v))) add(v, p, 52 + (v.word.length - 1) * 4 - p.length);
    }
    const best = out.sort((a, b) => b.score - a.score), top = best[0]?.score || 1;
    // A weaker reading is only worth showing when it is about as likely.
    if (!(top >= 80)) { const j = JOSA.find(x => x[0] === J) || MORE.particles.find(x => x[0] === w), e = j || [...AFTER_S, ...AFTER_U, ...AFTER_A].find(x => x[0] && x[0] === J); if (e) best.unshift({ word: e[1], en: e[2], ending: true, parts: [], score: top }); }
    return best.filter(x => x.score >= top - (top >= 100 ? 10 : top >= 90 ? 60 : 3) && (top < 90 || x.parts.length < 3)).slice(0, 3);
  }
  // A few words at once: the whole phrase if the app knows it, then each word.
  function look(text) { const t = clean(text), a = t.split(' ').filter(Boolean).slice(0, 8), p = a.length > 1 && whole.get(t); return { phrase: p || null, words: a.map(w => ({ w, hits: find(w) })) }; }
  // Search from the dictionary page: Korean as written, or an English meaning.
  function search(q) {
    q = q.trim().toLowerCase(); if (!q) return [];
    if (/[가-힣]/.test(q)) { const hit = q.split(/\s+/).flatMap(find), k = clean(q); return [...hit, ...[...nouns.values(), ...verbs.values()].filter(e => e.word.startsWith(k) && !hit.some(h => h.word === e.word))].slice(0, 30); }
    const rank = e => { const l = e.en.toLowerCase(), parts = l.replace(/\(.*?\)/g, '').split(/[,;:]/).map(x => x.trim()); return parts.includes(q) ? 0 : parts.some(x => x.split(' ').includes(q)) ? 1 : new RegExp('\\b' + q.replace(/[^a-z0-9 ']/g, '')).test(l) && q.replace(/[^a-z0-9]/g, '') ? 2 : 9; };
    return [...nouns.values(), ...verbs.values(), ...whole.values()].map(e => [rank(e), e]).filter(x => x[0] < 9).sort((a, b) => a[0] - b[0] || a[1].en.length - b[1].en.length).slice(0, 30).map(x => x[1]);
  }
  const get = w => verbs.get(w) || nouns.get(w) || whole.get(w);
  return { get, find, look, search, size: () => nouns.size + verbs.size + whole.size };
})();
if (typeof module !== 'undefined') module.exports = DICT;
