// Speaking at the end of a First steps lesson: was it the right phrase, a natural alternative, or another one? No page code here.
const STEPSAY = (() => {
  const FX = typeof FIX === 'undefined' ? require('./fix.js') : FIX, EV = typeof everyday === 'undefined' ? require('./logic.js').everyday : everyday;
  const steps = (typeof COURSE === 'undefined' ? require('./course.js') : COURSE).steps;
  // Other things a Korean might say in the same situation.
  const ALSO = {
    '안녕하세요': '안녕하십니까', '안녕히 계세요': '안녕히 게세요|안녕히 계십시오|수고하세요', '안녕히 가세요': '안녕히 가십시오|조심히 가세요|잘 가요',
    '감사합니다': '고마워요|고맙습니다|감사해요', '죄송합니다': '미안합니다|미안해요|죄송해요', '저기요': '여기요|실례합니다|사장님',
    '좋아요': '네|그래요', '몰라요': '모르겠어요|잘 모르겠어요|모르겠습니다', '알겠어요': '네|알겠습니다|알았어요|이해했어요',
    '잠깐만요': '잠시만요|잠깐만|잠깐만 기다려 주세요|잠시만 기다려 주세요', '천천히 말해 주세요': '천천히요|천천히 말씀해 주세요|천천히 해 주세요|천천히 얘기해 주세요', '다시 한번요': '다시 한번|다시요|한번 더요|다시 말해 주세요|다시 한번 말해 주세요|다시 한번 말씀해 주세요|한번 더 말해 주세요',
    '이거 주세요': '이걸로 주세요|이걸로 할게요|이거요|이것 주세요', '이거 뭐예요?': '이게 뭐예요|이건 뭐예요|이것은 뭐예요|뭐예요', '얼마예요?': '얼마입니까|얼마죠',
    '물 주세요': '물이요|물 있어요', '영수증 주세요': '영수증이요|영수증 있어요', '하나 더 주세요': '하나 더요|하나만 더 주세요|한 개 더 주세요|더 주세요',
    '저는 학생이에요': '학생이에요|저 학생이에요|저는 대학생이에요|대학생이에요', '저는 여행 왔어요': '여행 왔어요|여행하러 왔어요|저는 여행하러 왔어요|여행 중이에요|여행이요|놀러 왔어요', '이쪽은 제 친구예요': '제 친구예요|여기는 제 친구예요|이 사람은 제 친구예요|친구예요',
    '화장실 있어요?': '화장실 어디예요|화장실이 어디예요|화장실 어디 있어요|화장실이 어디에 있어요|화장실이 있어요', '여기예요': '여기요|맞아요|여기 맞아요|여기서 내릴게요|여기서 세워 주세요', '없어요': '아니요|아뇨|현금이 없어요',
    '매워요': '맵네요|매운데요', '비싸요': '비싸네요', '맛있어요': '맛있네요',
    '먹어요': '먹고 있어요|식사해요', '봐요': '보고 있어요', '가요': '갈게요|가고 있어요',
  };
  const words = s => s.replace(/[.,!?~]/g, ' ').trim().split(/\s+/).filter(Boolean);
  // Every word of the phrase, in order, with room for extras: 물 좀 주세요, 네, 감사합니다.
  const within = (say, all) => { let i = 0; for (const w of words(all)) if (w === words(say)[i]) i++; return i === words(say).length; };
  // {ok, as}: right, and the alternative they used. Otherwise other: the phrase they said instead, or miss: the words left out.
  function check(i, target, text) {
    // 얼마에요 is a very common way to write 얼마예요.
    text = text.replace(/([가-힣])에요/g, (x, c) => (c.charCodeAt(0) - 0xAC00) % 28 ? x : c + '예요');
    const d = steps[i].d, also = (ALSO[target] || '').split('|').filter(Boolean), good = [target, ...also], same = (a, b) => FX.plain(a) === FX.plain(b);
    const forms = [text, EV(text)], no = FX.NOT.test(text) && !FX.NOT.test(target);
    for (const t of forms) { const g = good.find(x => same(x, t)); if (g) return { ok: true, as: g === target ? '' : g }; }
    const other = d.find(x => x[0] !== target && forms.some(t => same(x[0], t))); if (other) return { ok: false, other };
    if (!no) for (const t of forms) { const g = good.find(x => FX.plain(x).length > 1 && within(x, t)); if (g) return { ok: true, as: g === target ? '' : g }; }
    // A slip in the spelling, or the sounds in English letters. The nearest phrase decides, and a tie is not good enough.
    const near = FX.nearest(text, [...d.map(x => x[0]).filter(x => x !== target && !also.includes(x)), ...good]);
    if (near && !no) { if (good.includes(near)) return { ok: true, as: near === target ? '' : near }; return { ok: false, other: d.find(x => x[0] === near) }; }
    const got = words(target).filter(w => words(text).includes(w.replace(/\?/, '')));
    return { ok: false, miss: !no && got.length ? words(target).filter(w => !got.includes(w)).join(' ') : '' };
  }
  return { check, ALSO };
})();
if (typeof module !== 'undefined') module.exports = STEPSAY;
