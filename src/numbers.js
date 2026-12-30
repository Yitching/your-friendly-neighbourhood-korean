// Numbers and dates: ten lessons, and a check that knows which number was said. No page code here.
const NUMBERS = (() => {
  const FX = typeof FIX === 'undefined' ? require('./fix.js') : FIX, RO = typeof roman === 'undefined' ? require('./roman.js') : roman;
  // Same shape as the First steps lessons. d: [Korean, meaning, note]. try: [situation, right answer, two wrong answers, what to know].
  // hear: rows of EXTRA.counting to play first.
  const lessons = [
    { name: 'One to ten', sub: 'floors, 1 to 10', hear: [0, 1], tip: 'Korean has two sets of numbers. This is set one: 일, 이, 삼. Use it for floors, prices, dates and minutes. Say the number, then the thing.', d: [
      ['일 층', '1st floor', 'This is the ground floor. Korea starts counting at street level'], ['이 층', '2nd floor'], ['삼 층', '3rd floor'], ['사 층', '4th floor', 'Some lifts show F here, because 사 sounds like a word for death'], ['오 층', '5th floor'],
      ['육 층', '6th floor'], ['칠 층', '7th floor'], ['팔 층', '8th floor'], ['구 층', '9th floor'], ['십 층', '10th floor']],
      try: [['In the lift, someone offers to press the button. Your room is on the 3rd floor.', '삼 층', '사 층', '이 층', '삼 is 3 and 사 is 4. Close your lips at the end of 삼.'], ['A guest asks where the lobby is. It is on the ground floor.', '일 층', '이 층', '칠 층', 'Ground floor is 일 층, the 1st floor.'], ['The shop you want is on the 5th floor.', '오 층', '구 층', '육 층', '']] },
    { name: 'Up to one hundred', sub: 'buses, exits and seats', tip: 'Build them like blocks. 이십 is two tens, and 이십삼 is two tens and three. 번 after a number means "number", for buses, exits, seats and rooms.', d: [
      ['십일 번', 'number 11'], ['십이 번', 'number 12'], ['십육 번', 'number 16', 'The sound changes here: sim-nyuk'], ['이십 번', 'number 20', '10 is 십, and 20 is 이십'], ['이십삼 번', 'number 23'], ['삼십오 번', 'number 35'],
      ['사십칠 번', 'number 47'], ['오십 번', 'number 50'], ['구십구 번', 'number 99'], ['백오 번', 'number 105', '백 is 100. No 일 in front']],
      try: [['Which bus are you waiting for? The 35.', '삼십오 번', '오십 번', '이십삼 번', 'Three tens and five: 삼십오.'], ['A friend asks which exit to take. Exit 11.', '십일 번', '십이 번', '이십 번', 'Ten and one: 십일.'], ['The clerk asks for your ticket number. You have 23.', '이십삼 번', '십이 번', '삼십오 번', 'Two tens and three: 이십삼.']] },
    { name: 'Prices', sub: '1,000 to 100,000 won', tip: '천 is 1,000 and 만 is 10,000. Big numbers are counted in ten-thousands, so 25,000 is two 만 and five 천: 이만 오천. Prices start straight with 천 or 만, not 일.', d: [
      ['천 원', '1,000 won'], ['천오백 원', '1,500 won', '백 is 100'], ['이천 원', '2,000 won'], ['오천 원', '5,000 won'], ['만 원', '10,000 won', 'A new word, not "ten thousand"'], ['만 이천 원', '12,000 won'],
      ['이만 오천 원', '25,000 won'], ['삼만 원', '30,000 won'], ['오만 원', '50,000 won', 'The biggest banknote'], ['십만 원', '100,000 won', 'Ten 만']],
      try: [['A friend asks what your socks cost. They were 2,000 won.', '이천 원', '천 원', '이만 오천 원', ''], ['Someone asks what the taxi cost. It was 12,000 won.', '만 이천 원', '천오백 원', '이천 원', 'One 만 and two 천.'], ['The clerk asks how much to put on your travel card. You want 10,000 won.', '만 원', '천 원', '십만 원', '10,000 is 만, one step up from 천.']] },
    { name: 'Counting things', sub: 'pieces, cups, bottles, tickets', hear: [2, 3], tip: 'This is set two: 하나, 둘, 셋. Use it for counting. Before a counting word, the first four get shorter: 한, 두, 세, 네. 개 works for most things.', d: [
      ['한 개', '1 piece'], ['두 개', '2 pieces'], ['세 개', '3 pieces'], ['네 개', '4 pieces'], ['다섯 개', '5 pieces', 'From five up, nothing gets shorter'], ['열 개', '10 pieces'],
      ['두 잔', '2 cups or glasses'], ['세 병', '3 bottles'], ['한 장', '1 ticket', '장 counts flat things: tickets, paper, photos'], ['두 장', '2 tickets']],
      try: [['Coffee for you and your friend. How many?', '두 잔', '두 개', '세 병', 'Drinks in a cup are counted with 잔.'], ['The dumpling seller asks how many you want. Three, please.', '세 개', '네 개', '세 병', '셋 becomes 세 before 개.'], ['At the museum you are on your own. How many tickets?', '한 장', '두 장', '한 개', 'Tickets are flat, so they use 장.']] },
    { name: 'People and ages', sub: 'a table for two, how old you are', tip: 'People and ages use set two as well. The tens have their own words: 스물 is 20, 서른 is 30, 마흔 is 40 and 쉰 is 50. Then add 하나, 둘, 셋, shortened as usual.', d: [
      ['한 명', '1 person'], ['두 명', '2 people'], ['세 명', '3 people'], ['네 명', '4 people'], ['몇 분이세요?', 'How many people?', 'Staff say 분, a politer word. You answer with 명'],
      ['스무 살', '20 years old', '스물 loses its last letter before 살'], ['스물다섯 살', '25 years old'], ['서른 살', '30 years old'], ['마흔두 살', '42 years old'], ['몇 살이에요?', 'How old are you?', 'Fine with children and people your age']],
      try: [['A restaurant host looks at you and your friend: 몇 분이세요?', '두 명', '한 명', '세 명', 'People are 명. 개 is only for things.'], ['A new friend asks how old you are. You are 25.', '스물다섯 살', '서른 살', '스무 살', 'Twenty and five: 스물다섯.'], ['Four of you walk into a noodle shop.', '네 명', '세 명', '두 명', '넷 becomes 네 before 명.']] },
    { name: 'Telling the time', sub: 'hours, minutes, morning and afternoon', tip: 'The hour uses set two and the minutes use set one. So 7:10 is 일곱 시 십 분. Half past is just 반.', d: [
      ['한 시', '1:00'], ['두 시', '2:00'], ['세 시 반', '3:30', '반 is "half"'], ['여섯 시', '6:00'], ['일곱 시 십 분', '7:10'], ['여덟 시 이십 분', '8:20'],
      ['열두 시', '12:00'], ['오전 아홉 시', '9 in the morning', '오전 is a.m. and it goes first'], ['오후 네 시', '4 in the afternoon', '오후 is p.m.'], ['지금 몇 시예요?', 'What time is it now?']],
      try: [['A friend asks when to meet. Half past three.', '세 시 반', '한 시', '여섯 시', 'Hours use 세, not 삼.'], ['When does your train leave? At 7:10.', '일곱 시 십 분', '여덟 시 이십 분', '열두 시', 'Hour from set two, minutes from set one.'], ['The hotel asks when you will check in. At 4 in the afternoon.', '오후 네 시', '오전 아홉 시', '두 시', '오후 comes before the time.']] },
    { name: 'Days of the week', sub: 'Monday to Sunday, this week, next week', tip: 'Every day ends in 요일. The first block is the clue: 월 moon, 화 fire, 수 water, 목 tree, 금 gold, 토 earth, 일 sun.', d: [
      ['월요일', 'Monday'], ['화요일', 'Tuesday'], ['수요일', 'Wednesday'], ['목요일', 'Thursday'], ['금요일', 'Friday'], ['토요일', 'Saturday'], ['일요일', 'Sunday'],
      ['이번 주 토요일', 'this Saturday', '이번 주 is this week'], ['다음 주 월요일', 'next Monday', '다음 주 is next week'], ['무슨 요일이에요?', 'What day is it?']],
      try: [['When do you fly home? On Friday.', '금요일', '토요일', '목요일', ''], ['A friend asks when you are free. This Saturday.', '이번 주 토요일', '다음 주 월요일', '일요일', '이번 is this and 다음 is next.'], ['Many museums close one day a week. This one closes on Monday.', '월요일', '일요일', '화요일', '월 is moon, as in Monday.']] },
    { name: 'Months', sub: 'January to December', tip: 'A month is a number from set one plus 월. Only two are odd: June is 유월 and October is 시월. Both lose the letter at the bottom.', d: [
      ['일월', 'January'], ['이월', 'February'], ['삼월', 'March'], ['사월', 'April'], ['오월', 'May'], ['유월', 'June', 'Not 육월'], ['칠월', 'July'], ['팔월', 'August'], ['구월', 'September'], ['시월', 'October', 'Not 십월'], ['십일월', 'November'], ['십이월', 'December']],
      try: [['When is the cherry blossom at its best? In April.', '사월', '삼월', '시월', '사 is 4.'], ['The leaves turn red. You are coming in October.', '시월', '십일월', '사월', '십 loses its last letter: 시월.'], ['Someone asks when your birthday is. In June.', '유월', '칠월', '구월', '육 loses its last letter: 유월.']] },
    { name: 'Dates', sub: 'the 1st to the 31st', tip: 'Month first, then the day, both from set one. The day ends in 일, so the 21st is 이십일 일. That second 일 is the word for "day".', d: [
      ['일월 일 일', 'January 1'], ['삼월 이십 일', 'March 20'], ['오월 오 일', 'May 5', "Children's Day"], ['유월 십육 일', 'June 16'], ['팔월 삼십일 일', 'August 31'], ['시월 구 일', 'October 9', 'Hangul Day'], ['십이월 이십오 일', 'December 25'],
      ['이십사 일', 'the 24th'], ['오늘 며칠이에요?', "What's the date today?", '며칠 is "which day"'], ['생일이 언제예요?', 'When is your birthday?']],
      try: [['You arrive on March 20. The guesthouse asks for the date.', '삼월 이십 일', '이십사 일', '시월 구 일', 'Month, then day.'], ['When is Christmas?', '십이월 이십오 일', '팔월 삼십일 일', '일월 일 일', '크리스마스 is a public holiday in Korea too.'], ['Your visa runs out on August 31.', '팔월 삼십일 일', '오월 오 일', '십이월 이십오 일', 'Three tens and one, then 일 for day.']] },
    { name: 'Making a booking', sub: 'day, time, people, phone number', tip: 'Now put them together. The order is day, time, then people. 부터 is "from" and 까지 is "until". Add 요 at the end to keep it polite.', d: [
      ['예약하고 싶어요', "I'd like to make a booking"], ['내일 저녁 일곱 시요', 'Tomorrow at 7 in the evening'], ['토요일 여섯 시에 네 명이요', 'Saturday at 6, four people'], ['이 박 할게요', "I'll stay two nights", '박 counts nights, with set one'], ['삼박 사일이에요', "It's three nights and four days"],
      ['십이월 이십 일부터요', 'From December 20'], ['이십삼 일까지요', 'Until the 23rd'], ['몇 박 하세요?', 'How many nights are you staying?'], ['전화번호가 뭐예요?', "What's your phone number?"], ['공일공 일이삼사 오육칠팔이에요', "It's 010 1234 5678", 'Phone numbers are read one by one. Zero is 공']],
      try: [['The restaurant asks when you are coming. Tomorrow, 7 in the evening.', '내일 저녁 일곱 시요', '이십삼 일까지요', '토요일 여섯 시에 네 명이요', 'Day, part of the day, hour.'], ['The guesthouse asks how long. Two nights.', '이 박 할게요', '삼박 사일이에요', '이십삼 일까지요', '박 uses set one, so 이 박.'], ['You want a table on Saturday at 6 for four.', '토요일 여섯 시에 네 명이요', '내일 저녁 일곱 시요', '십이월 이십 일부터요', 'Day, time, then people.']] },
  ];

  // ---------- reading numbers out of Korean ----------
  const S1 = { 일: 1, 이: 2, 삼: 3, 사: 4, 오: 5, 육: 6, 륙: 6, 칠: 7, 팔: 8, 구: 9 }, BIG = { 십: 10, 백: 100, 천: 1000 };
  const S2 = { 하나: 1, 한: 1, 둘: 2, 두: 2, 셋: 3, 세: 3, 넷: 4, 네: 4, 다섯: 5, 여섯: 6, 일곱: 7, 여덟: 8, 아홉: 9 }, TENS = { 열: 10, 스물: 20, 스무: 20, 서른: 30, 마흔: 40, 쉰: 50, 예순: 60, 일흔: 70, 여든: 80, 아흔: 90 };
  const FULL = /(하나|둘|셋|넷|스물)$/;
  function one(s) { // 이만 오천, 25000, 2만 5천
    let total = 0, part = 0, n = 0;
    for (const t of s.match(/\d+|[가-힣]/g) || []) {
      if (/\d/.test(t)) n = +t; else if (S1[t]) n = S1[t]; else if (BIG[t]) { part += (n || 1) * BIG[t]; n = 0; } else if (t === '만') { total += (part + n || 1) * 10000; part = n = 0; } else return NaN;
    }
    return total + part + n;
  }
  const two = s => { const m = s.match(/^(열|스물|스무|서른|마흔|쉰|예순|일흔|여든|아흔)?(하나|한|둘|두|셋|세|넷|네|다섯|여섯|일곱|여덟|아홉)?$/); return m && s ? (TENS[m[1]] || 0) + (S2[m[2]] || 0) : NaN; };
  // Which set each counting word takes.
  const SET = { 층: 1, 번: 1, 원: 1, 월: 1, 일: 1, 분: 0, 박: 1, 시: 2, 개: 2, 명: 2, 잔: 2, 병: 2, 장: 2, 살: 2 };
  const NAME = { 층: 'Floors', 번: 'Bus, exit and seat numbers', 원: 'Prices', 월: 'Months', 일: 'Dates', 분: 'Minutes', 박: 'Nights', 시: 'Hours', 개: 'Things', 명: 'People', 잔: 'Cups', 병: 'Bottles', 장: 'Tickets', 살: 'Ages' };
  const N1 = '[일이삼사오육륙칠팔구십백천만\\d]+', N2 = '(?:열|스물|스무|서른|마흔|쉰|예순|일흔|여든|아흔)?(?:하나|한|둘|두|셋|세|넷|네|다섯|여섯|일곱|여덟|아홉)|열|스물|스무|서른|마흔|쉰|예순|일흔|여든|아흔';
  const TOKEN = new RegExp(`#[^#]+#|(${N2}|${N1})(층|번|원|월|일|분|박|시|개|명|잔|병|장|살)`, 'g');
  // [{n, u, set, form}] in the order they were said. Words such as 오전, 내일 and 월요일 are tokens too.
  function read(text) {
    let s = text.replace(/(\d),(?=\d{3})/g, '$1').replace(/(\d{1,2}):(\d\d)/g, (_, h, m) => `${+h}시${+m ? +m + '분' : ''}`).replace(/[^가-힣\d]/g, '');
    const phone = s.replace(/[공영]/g, '0').replace(/[일이삼사오육륙칠팔구]/g, c => S1[c]).match(/0\d{8,10}/); if (phone) return [{ w: phone[0] }];
    s = s.replace(/[월화수목금토일]요일|이번주|다음주|오전|오후|내일|오늘|모레|아침|점심|저녁|부터|까지/g, m => `#${m}#`).replace(/생일|며칠/g, '').replace(/시반/g, '시30분').replace(/유월/g, '6월').replace(/시월/g, '10월');
    return [...s.matchAll(TOKEN)].map(m => {
      if (!m[1]) return { w: m[0].replace(/#/g, '') };
      const a = two(m[1]), b = one(m[1]), set = /\d/.test(m[1]) ? 0 : a ? 2 : 1;
      return { n: set === 2 ? a : b, u: m[2], set, said: m[1] };
    });
  }
  const key = t => t.w || t.n + t.u;
  const say1 = n => { let o = ''; for (const [v, w] of [[1e4, '만'], [1e3, '천'], [100, '백'], [10, '십']]) { const d = Math.floor(n / v); n %= v; if (d) o += (d > 1 ? '일이삼사오육칠팔구'[d - 1] : '') + w; } return o + (n ? '일이삼사오육칠팔구'[n - 1] : ''); };
  const say2 = n => { const t = ['', '열', '스물', '서른', '마흔', '쉰', '예순', '일흔', '여든', '아흔'][Math.floor(n / 10)], u = ['', '한', '두', '세', '네', '다섯', '여섯', '일곱', '여덟', '아홉'][n % 10]; return n === 20 ? '스무' : t + u; };
  const proper = t => t.u === '월' && t.n === 6 ? '유월' : t.u === '월' && t.n === 10 ? '시월' : `${SET[t.u] === 2 ? say2(t.n) : say1(t.n)}${t.u === '월' ? '' : ' '}${t.u}`;
  const ko = s => `<span lang="ko">${s}</span>`;
  // The wrong set, or the long form where the short one belongs. Digits say nothing about the set.
  function slip(t, raw) {
    const s = raw.replace(/\s/g, '');
    if (t.u === '월' && t.n === 6 && s.includes('육월') || t.u === '월' && t.n === 10 && /(^|[^일이])십월/.test(s)) return `Right month. It has its own shape: ${ko(proper(t))}.`;
    if (!t.set || !SET[t.u]) return '';
    if (t.set !== SET[t.u]) return `Right number, wrong set. ${NAME[t.u]} use ${SET[t.u] === 2 ? '하나, 둘, 셋' : '일, 이, 삼'}, so it is ${ko(proper(t))}.`;
    return t.set === 2 && FULL.test(t.said) ? `Right number, but it gets shorter before ${ko(t.u)}: ${ko(proper(t))}.` : '';
  }
  // Sounds typed in English letters: only an exact match of the sounds counts, since 삼 and 사 are one letter apart.
  const flat = s => s.toLowerCase().replace(/[^a-z]/g, '').replace(/eo/g, 'o').replace(/eu|oo/g, 'u').replace(/ae/g, 'e').replace(/ee/g, 'i').replace(/shi/g, 'si').replace(/ch/g, 'j').replace(/[gq]/g, 'k').replace(/d/g, 't').replace(/b/g, 'p').replace(/l/g, 'r').replace(/(.)\1+/g, '$1');
  const tail = s => s.replace(/(ieyo|iyeyo|yeyo|iyo|imnita|ipnita|yo)$/, '');
  const bare = s => s.replace(/(이에요|예요|입니다|이요|요)$/, '');
  // {ok, as} right. {ok:false, other} another phrase of the lesson. {ok:false, why} what went wrong. {ok:false, miss} what to add.
  function check(i, target, text) {
    const d = lessons[i].d, row = k => d.find(x => x[0] === k);
    if (!FX.hangul(text) && /[a-z]/i.test(text)) {
      const k = tail(flat(text)), hit = [target, ...d.map(x => x[0])].find(x => tail(flat(RO(x))) === k || tail(flat(RO(bare(x).replace(/ /g, '')))) === k);
      if (hit) return hit === target ? { ok: true, as: '' } : { ok: false, other: row(hit) };
      return { ok: false, miss: '' };
    }
    const same = (a, b) => FX.plain(bare(a.replace(/[.?!]/g, ''))) === FX.plain(bare(b.replace(/[.?!]/g, '').trim())), want = read(target), got = read(text), no = FX.NOT.test(text);
    const list = a => a.map(key).join(' ');
    if (!want.length) { if (same(target, text)) return { ok: true, as: '' }; }
    else if (!no) {
      // Exactly another phrase of the lesson, such as 다음 주 월요일 for 월요일.
      const other = list(got) !== list(want) && d.find(x => x[0] !== target && read(x[0]).length && list(read(x[0])) === list(got));
      if (other) return got.some(g => g.u && slip(g, text)) ? { ok: false, why: `That sounded like <b>${other[1]}</b>, which would be ${ko(other[0])}. You need ${ko(target)}.` } : { ok: false, other };
      // 둘이요 is how people really answer "how many?".
      const n = text.replace(/[^가-힣\d]/g, '').replace(/(이에요|예요|이요|요)$/, ''), v = two(n) || one(n);
      if (want.length === 1 && '개명'.includes(want[0].u) && !got.length && FULL.test(n) && v === want[0].n) return { ok: true, as: text.replace(/[.!?]/g, '').trim() };
      const all = want.map(t => got.findIndex(g => key(g) === key(t)));
      const extra = got.filter(g => g.u && !want.some(t => key(t) === key(g)));
      if (all.every(x => x >= 0) && !extra.length) {
        const w = want.map((t, k) => t.u && slip(got[all[k]], text)).find(Boolean);
        return w ? { ok: false, why: w } : { ok: true, as: '' };
      }
      // A number without its counting word.
      if (want.length === 1 && want[0].u && !got.length && n && v) return v === want[0].n ? { ok: false, miss: target.trim().split(' ').at(-1).match(new RegExp(want[0].u + '.*$'))?.[0] || want[0].u } : { ok: false, why: `That number was <b>${v.toLocaleString('en')}</b>. You need <b>${want[0].n.toLocaleString('en')}</b>.` };
      const bad = want.find(t => t.u && !got.some(g => key(g) === key(t))), g = bad && got.find(g => g.u === bad.u);
      if (g) return { ok: false, why: `That number was <b>${g.n.toLocaleString('en')}</b>. You need <b>${bad.n.toLocaleString('en')}</b>: ${ko(proper(bad))}.` };
      const unit = bad && got.find(g => g.n === bad.n && g.u);
      if (unit && bad.u === '명' && unit.u === '분') return { ok: false, why: `${ko('분')} is a polite word for other people. For your own group, say ${ko(proper(bad))}.` };
      if (unit) return { ok: false, why: `Right number, but ${ko(unit.u)} counts something else. Here it is ${ko(proper(bad))}.` };
      const left = want.filter(t => !got.some(g => key(g) === key(t)));
      if (left.length && left.length < want.length) return { ok: false, miss: left.map(t => t.w || (t.n === 30 && / 반$/.test(target) ? '반' : proper(t))).join(' ') };
    }
    const other = d.find(x => x[0] !== target && same(x[0], text)); if (other) return { ok: false, other };
    if (!want.length && !no && !read(text).length) { const n = FX.nearest(text, d.map(x => x[0]).filter(x => !read(x).length)); if (n) return n === target ? { ok: true, as: '' } : { ok: false, other: row(n) }; }
    return { ok: false, miss: '' };
  }
  // Dates to catch by ear.
  const dates = [...lessons[8].d.filter(x => /월/.test(x[0]) && read(x[0]).length === 2), ...lessons[7].d].map(x => [x[0], x[1]]);
  return { lessons, check, read, dates, lines: lessons.flatMap(l => l.d.map(x => ['r', x[0], x[1]])) };
})();
if (typeof module !== 'undefined') module.exports = NUMBERS;
