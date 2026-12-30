// Writes Korean the way it sounds, in English letters, with sound changes between blocks applied.
const roman = (() => {
  const I = 'ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ', V = ['a', 'ae', 'ya', 'yae', 'eo', 'e', 'yeo', 'ye', 'o', 'wa', 'wae', 'oe', 'yo', 'u', 'wo', 'we', 'wi', 'yu', 'eu', 'ui', 'i'];
  const F = ['', 'ㄱ', 'ㄲ', 'ㄳ', 'ㄴ', 'ㄵ', 'ㄶ', 'ㄷ', 'ㄹ', 'ㄺ', 'ㄻ', 'ㄼ', 'ㄽ', 'ㄾ', 'ㄿ', 'ㅀ', 'ㅁ', 'ㅂ', 'ㅄ', 'ㅅ', 'ㅆ', 'ㅇ', 'ㅈ', 'ㅊ', 'ㅋ', 'ㅌ', 'ㅍ', 'ㅎ'];
  const ON = { ㄱ: 'g', ㄲ: 'kk', ㄴ: 'n', ㄷ: 'd', ㄸ: 'tt', ㄹ: 'r', ㅁ: 'm', ㅂ: 'b', ㅃ: 'pp', ㅅ: 's', ㅆ: 'ss', ㅇ: '', ㅈ: 'j', ㅉ: 'jj', ㅊ: 'ch', ㅋ: 'k', ㅌ: 't', ㅍ: 'p', ㅎ: 'h' };
  const SPLIT = { ㄳ: 'ㄱㅆ', ㄵ: 'ㄴㅈ', ㄺ: 'ㄹㄱ', ㄻ: 'ㄹㅁ', ㄼ: 'ㄹㅂ', ㄽ: 'ㄹㅆ', ㄾ: 'ㄹㅌ', ㄿ: 'ㄹㅍ', ㅄ: 'ㅂㅆ' };
  const END = { ㄱ: 'k', ㄲ: 'k', ㅋ: 'k', ㄳ: 'k', ㄺ: 'k', ㄴ: 'n', ㄵ: 'n', ㄶ: 'n', ㄷ: 't', ㅅ: 't', ㅆ: 't', ㅈ: 't', ㅊ: 't', ㅌ: 't', ㅎ: 't', ㄹ: 'l', ㄼ: 'l', ㄽ: 'l', ㄾ: 'l', ㅀ: 'l', ㅁ: 'm', ㄻ: 'm', ㅂ: 'p', ㅍ: 'p', ㅄ: 'p', ㄿ: 'p', ㅇ: 'ng' };
  const TIGHT = { ㄱ: 'ㄲ', ㄷ: 'ㄸ', ㅂ: 'ㅃ', ㅅ: 'ㅆ', ㅈ: 'ㅉ' }, PUFF = { ㄱ: 'ㅋ', ㄷ: 'ㅌ', ㅈ: 'ㅊ' };
  // Words whose sound doesn't follow the general rules.
  const ODD = [[/십육/g, '심뉵'], [/식용유/g, '시굥뉴'], [/색연필/g, '생년필'], [/무슨 일/g, '무슨 닐'], [/맛없/g, '마덥'], [/([은는])요/g, '$1뇨'], [/([가-힣])게요/g, (m, a) => ((a.charCodeAt() - 0xAC00) % 28 === 8 ? a + '께요' : m)], [/([가-힣]) 거(예|야)/g, (m, a, b) => ((a.charCodeAt() - 0xAC00) % 28 === 8 ? a + ' 꺼' + b : m)], [/([가-힣]) 수(?= (있|없))/g, (m, a) => ((a.charCodeAt() - 0xAC00) % 28 === 8 ? a + ' 쑤' : m)], [/식당/g, '식땅'], [/정류장/g, '정뉴장'], [/갈아/g, '가라'], [/못 (먹|마)/g, '몬 $1'], [/못 했/g, '모 탰'], [/손가락/g, '손까락'], [/신호등/g, '신호등'], [/몇 (명|마)/g, '면 $1'], [/젓가락/g, '저까락'], [/숟가락/g, '수까락'], [/김밥/g, '김밥'], [/비빔밥/g, '비빔빱'], [/감기약/g, '감기약'], [/서울역/g, '서울력'], [/지하철역/g, '지하철력'], [/홍대입구역/g, '홍대입꾸역'], [/꽃잎/g, '꼰닙']];
  function word(w) {
    const s = [...w].map(c => { const n = c.charCodeAt() - 0xAC00; return n < 0 || n > 11171 ? c : { i: I[n / 588 | 0], v: V[(n % 588) / 28 | 0], f: F[n % 28], l: 0 }; });
    s.forEach((a, k) => {
      const b = s[k + 1]; if (typeof a === 'string') return; if (!b || typeof b === 'string') { a.e = END[a.f] || ''; return; }
      let f = a.f, i = b.i;
      if (i === 'ㅇ' && f && f !== 'ㅇ') {
        if (f === 'ㅎ') f = ''; else if (f === 'ㄶ') { f = ''; i = 'ㄴ'; } else if (f === 'ㅀ') { f = ''; i = 'ㄹ'; }
        else if (SPLIT[f]) [f, i] = SPLIT[f]; else { i = f; f = ''; if (b.v === 'i') i = { ㄷ: 'ㅈ', ㅌ: 'ㅊ' }[i] || i; }
      } else if ('ㅎㄶㅀ'.includes(f) && f) {
        const rest = { ㅎ: '', ㄶ: 'ㄴ', ㅀ: 'ㄹ' }[f];
        if (PUFF[i]) { i = PUFF[i]; f = rest; } else if (i === 'ㅅ') { i = 'ㅆ'; f = rest; } else if (i === 'ㄴ') f = rest || 'ㄴ';
      } else if (i === 'ㅎ' && 'ktp'.includes(END[f] || '-')) { i = f === 'ㅈ' ? 'ㅊ' : { k: 'ㅋ', t: 'ㅌ', p: 'ㅍ' }[END[f]]; f = ''; }
      let e = END[f] || '';
      if (/[ktp]/.test(e) && e.length === 1) {
        if ('ㄴㅁㄹ'.includes(i)) { e = { k: 'ng', t: 'n', p: 'm' }[e]; if (i === 'ㄹ') i = 'ㄴ'; }
        else if (TIGHT[i]) i = TIGHT[i];
      } else if ((e === 'n' && i === 'ㄹ') || (e === 'l' && (i === 'ㄴ' || i === 'ㄹ'))) { e = 'l'; i = 'ㄹ'; b.l = 1; }
      else if ((e === 'm' || e === 'ng') && i === 'ㄹ') i = 'ㄴ';
      a.e = e; b.i = i;
    });
    return s.map(x => typeof x === 'string' ? x : (x.l ? 'l' : ON[x.i]) + (x.v === 'ui' && x.i !== 'ㅇ' ? 'i' : x.v === 'yeo' && 'ㅈㅉㅊ'.includes(x.i) ? 'eo' : x.v) + x.e).reduce((o, x, k) => o + (k && typeof s[k] !== 'string' && typeof s[k - 1] !== 'string' ? '-' : '') + x, '');
  }
  return t => { for (const [a, b] of ODD) t = t.replace(a, b); return t.split(' ').map(word).join(' ').replace(/[.!]+(?=\s|$)/g, m => m[0] === '.' ? '.' : '!'); };
})();
if (typeof module !== 'undefined') module.exports = roman;
