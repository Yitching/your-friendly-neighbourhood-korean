// The particle game: content and checking. No page code here.
// q: [sentence with the answer in [brackets], English, wrong answers, why, situation]. A round with fix shows whole sentences.
const PARTICLES = (() => {
  const SHAPES = [['은', '는'], ['이', '가'], ['을', '를'], ['과', '와'], ['이랑', '랑'], ['으로', '로'], ['이에요', '예요']];
  // Explains a shape from the word before it, so the reason always matches the sentence.
  function shape(s) {
    const [, word, p] = s.match(/([가-힣]+)\[(.+?)\]/), f = (word.charCodeAt(word.length - 1) - 0xAC00) % 28, pair = SHAPES.find(x => x.includes(p));
    const want = pair[0] === '으로' ? (f && f !== 8 ? 0 : 1) : f ? 0 : 1;
    if (pair[want] !== p) throw Error('wrong shape: ' + s);
    return [[pair[1 - want]], pair[0] === '으로' && f === 8 ? `${word} ends in ㄹ, which takes 로.` : `${word} ends in a ${f ? 'consonant' : 'vowel'}, so it takes ${p}.`];
  }
  const rounds = [
    { name: 'Which shape?', sub: '물이 or 물가', tip: 'Many particles come in two shapes. Look at the last block of the word before: does it end in a consonant or a vowel? Say it aloud too. The right one is easier to say.', q: [
      ['물[이] 없어요', "There's no water"], ['봉투[가] 없어요', "There's no bag"], ['비빔밥[을] 먹어요', 'I eat bibimbap'], ['불고기[를] 시켰어요', 'I ordered bulgogi'], ['저[는] 학생이에요', "I'm a student"], ['제 이름[은] 민지예요', 'My name is Minji'],
      ['홍대[로] 가 주세요', 'To Hongdae, please'], ['서울역[으로] 가 주세요', 'To Seoul Station, please'], ['지하철[로] 가요', 'I go by subway'], ['커피[와] 빵을 샀어요', 'I bought coffee and bread'], ['빵[과] 커피를 샀어요', 'I bought bread and coffee'], ['친구[랑] 갔어요', 'I went with a friend'], ['동생[이랑] 갔어요', 'I went with my younger sibling'], ['저는 회사원[이에요]', 'I work at a company'],
    ].map(x => { const [w, y] = shape(x[0]); return [x[0], x[1], w, y]; }) },
    { name: '은/는 or 이/가?', sub: 'Talk about it, or point it out', tip: '이/가 points out who or what, often something new. 은/는 says something about a thing you both have in mind, or contrasts two things.', q: [
      ['민지[가] 왔어요', 'Minji came', ['는'], 'The answer to "who?" is the new part, so 가 points it out.', 'Someone asks: who came?'],
      ['민지[는] 자요', 'Minji is sleeping', ['가'], 'You both already have Minji in mind. "Sleeping" is the news.', "Someone asks: what's Minji doing?"],
      ['누[가] 왔어요?', 'Who came?', ['는'], 'Asking "who" always takes 가: 누구 + 가 = 누가.', 'You hear the door.'],
      ['저[는] 싱가포르 사람이에요', "I'm Singaporean", ['가'], 'Introducing yourself: "as for me..."', 'You introduce yourself.'],
      ['차[는] 안 좋아해요', "I don't like tea", ['가'], 'Contrast with coffee. 는 also replaces 를 here.', 'You just said you like coffee. But tea...'],
      ['시간[이] 없어요', "I don't have time", ['은'], 'You are simply saying what is missing. 있어요 and 없어요 normally take 이/가.', 'A friend wants to meet. You are busy.'],
      ['고기[가] 아니에요', "It isn't meat", ['는'], 'Before 아니에요, the thing it is not takes 이/가. With 는 it would hint at "not meat, at least".', 'Someone thinks your tofu is meat.'],
      ['머리[가] 아파요', 'I have a headache', ['는'], 'You are pointing out what hurts, and it is new information.', "At the pharmacy: what's wrong?"],
      ['비[가] 와요', "It's raining", ['는'], 'You have just noticed it, so it is news.', 'You look out of the window. Oh!'],
      ['이 카페[가] 좋아요', 'This café is good', ['는'], 'It answers "which one?", so 가 points it out.', 'Someone asks: which café is good?'],
      ['오늘[은] 바빠요', "Today I'm busy", ['이'], 'Today is compared with tomorrow, so use 은.', 'Tomorrow is fine. But today...'],
      ['한국어[는] 어렵지만 재미있어요', 'Korean is hard but fun', ['가'], 'Korean is the topic, and you say what you think about it.', 'Someone asks what you think of Korean.'],
    ] },
    { name: '이/가 or 을/를?', sub: 'The doer, or the thing it is done to', tip: '이/가 marks the one doing or being. 을/를 marks what the action is done to. Careful: having, needing and "being good" describe the thing, so it takes 이/가.', q: [
      ['커피[를] 좋아해요', 'I like coffee', ['가'], '좋아하다 is something you do to the coffee.'], ['커피[가] 좋아요', 'I like coffee (coffee is good)', ['를'], '좋다 means "to be good". It describes the coffee.'],
      ['친구[를] 만나요', 'I meet a friend', ['가'], 'You do the meeting. The friend is met.'], ['친구[가] 와요', 'My friend is coming', ['를'], 'The friend is the one doing it.'],
      ['버스[를] 타요', 'I take the bus', ['가'], '타다 takes the thing you ride with 을/를.'], ['시간[이] 있어요?', 'Do you have time?', ['을'], 'In Korean this is "does time exist?", so time is the subject.'],
      ['빵[을] 먹어요', 'I eat bread', ['이'], 'The bread is what gets eaten.'], ['화장실[이] 어디예요?', 'Where is the toilet?', ['을'], 'Nothing is done to it. You ask where it is.'],
      ['지갑[을] 잃어버렸어요', 'I lost my wallet', ['이'], 'You did the losing. The wallet got lost.'], ['뭐[가] 맛있어요?', 'What is good here?', ['를'], '맛있어요 describes the food, so "what" is the subject.'],
      ['영화[를] 봐요', 'I watch a film', ['가'], 'The film is what you watch.'], ['한국어[를] 배워요', 'I learn Korean', ['가'], 'Korean is what you learn.'],
    ] },
    { name: '에 or 에서?', sub: 'Being there, or doing something there', tip: '에 is a point: where something is, where you are going, or when. 에서 is where an action happens, or where something starts.', q: [
      ['카페[에] 가요', "I'm going to a café", ['에서'], 'It is where you are going.'], ['카페[에서] 일해요', 'I work at a café', ['에'], 'Working is an action that happens there.'], ['친구가 카페[에] 있어요', 'My friend is at the café', ['에서'], 'Just being there: 에 있어요.'],
      ['집[에서] 쉬어요', 'I rest at home', ['에'], 'Resting is something you do there.'], ['세 시[에] 만나요', "Let's meet at three", ['에서'], 'Times take 에.'], ['싱가포르[에서] 왔어요', "I'm from Singapore", ['에'], 'It is where you started. With 에 it would mean you came to Singapore.'],
      ['왼쪽[에] 있어요', "It's on the left", ['에서'], 'You say where it is: 에 있어요.'], ['지하철[에서] 가방을 잃어버렸어요', 'I lost my bag on the subway', ['에'], 'It is where the losing happened.'], ['식당[에서] 밥을 먹어요', 'I eat at a restaurant', ['에'], 'Eating is an action that happens there.'],
      ['월요일[에] 가요', "I'm going on Monday", ['에서'], 'Days take 에. But 오늘 and 내일 take nothing.'], ['학교[에서] 공부해요', 'I study at school', ['에'], 'Studying is an action that happens there.'], ['홍대[에] 갔어요', 'I went to Hongdae', ['에서'], 'It is where you went.'],
    ] },
    { name: 'Spot the mistake', sub: 'Which sentence would a Korean say?', tip: 'These are the slips learners make most. One sentence is right and the other has a classic mistake.', fix: 1, q: [
      ['[제가] 할게요', "I'll do it", ['저가'], '저 + 가 becomes 제가.'], ['[누가] 해요?', 'Who does it?', ['누구가'], '누구 + 가 becomes 누가.'], ['[저는] 여행 왔어요', "I'm here on a trip", ['저는이'], 'One marker is enough. 은/는 replaces 이/가.'],
      ['[물이] 있어요?', 'Is there water?', ['물을'], '있어요 takes 이/가. Saying just 물 있어요? is fine too.'], ['[학생이] 아니에요', "I'm not a student", ['학생을'], '아니에요 takes 이/가.'], ['[친구를] 만났어요', 'I met a friend', ['친구에'], '만나다 takes 을/를.'],
      ['[서울로] 가요', "I'm going to Seoul", ['서울으로'], 'After ㄹ, use 로.'], ['[내일] 가요', "I'm going tomorrow", ['내일에'], 'No 에 after 오늘, 내일, 어제 or 지금.'], ['[지금] 가요', "I'm going now", ['지금에'], 'No 에 after 지금.'],
      ['[고기는] 안 먹어요', "I don't eat meat", ['고기를는'], '는 replaces 를. They never sit side by side.'], ['[버스로] 가요', 'I go by bus', ['버스으로'], '버스 ends in a vowel, so it takes 로.'], ['[물하고] 커피 주세요', 'Water and coffee, please', ['물이하고'], '하고 joins straight on and never changes.'],
    ] },
  ];
  rounds.forEach((r, i) => r.q = r.q.map(([s, en, wrong, why, when], j) => ({ id: `part${i}-q${j}`, s, en, wrong, why, when, ko: s.replace(/[\[\]]/g, ''), ans: s.match(/\[(.+?)\]/)[1], fix: r.fix })));
  rounds.push({ name: 'Mix it up', sub: 'Everything, weakest first', tip: 'Ten from every round. The ones you missed before come up first.', q: rounds.flatMap(r => r.q) });
  // Weakest first: missed ones, then new ones, then the ones you know.
  const pick = (P, r, n = 10) => rounds[r].q.map(q => [P.rev[q.id]?.b ?? .5, Math.random(), q]).sort((a, b) => a[0] - b[0] || a[1] - b[1]).slice(0, n).map(x => x[2]).sort(() => Math.random() - .5);
  // Said aloud: the sentence can be a little off, but the word with its particle has to be there.
  const plain = t => t.replace(/[^가-힣a-z0-9]/gi, '').replace(/이예요/g, '이에요');
  function said(text, q, near) {
    const stem = q.fix ? '' : q.s.match(/([가-힣]*)\[/)[1].slice(-1), t = plain(text);
    if (!near(text, q.ko)) return 'no';
    // 에서 contains 에, so the wrong form has to be ruled out as well.
    const slip = q.wrong.some(w => t.includes(plain(stem + w)) && !plain(q.ko).includes(plain(stem + w)));
    return t.includes(plain(stem + q.ans)) && !slip ? 'yes' : 'particle';
  }
  // Why the choice they made doesn't work, and a question to ask themselves next time.
  const TELL = [
    'Look at the bottom of the last block. A consonant there, as in 물 or 빵? Use 은, 이, 을, 과. Nothing there, as in 저 or 커피? Use 는, 가, 를, 와.',
    'Ask yourself: where is the news? If it comes before the particle ("Who came? <b>Minji</b> came"), use 이/가. If it comes after ("What is Minji doing? She is <b>sleeping</b>"), use 은/는.',
    'Ask yourself: is something being done to it? If so, use 을/를. If it does the action, or you only describe it, use 이/가.',
    'Ask yourself: does someone do something in that place, or come from it? Then use 에서. If you only say where it is, where you are going, or when, use 에.',
  ];
  function explain(q, w) {
    const r = +q.id.match(/^part(\d)/)[1], word = (q.s.match(/([가-힣]+)\[/) || [])[1];
    if (r > 3) return { no: '', tell: '' };
    const no = r === 0 ? `${w} means the same as ${q.ans}, so your idea was right. Only the shape is wrong.`
      : r === 1 ? (word === '누' ? 'A question word is the unknown part, so it can\'t be the topic. 는 never follows it here.' : /[은는]/.test(w) ? `${w} would mean "as for ${word}...", as if you were already talking about it or comparing it.` : `${w} would point ${word} out, as if someone had asked "who?" or "which one?".`)
      : r === 2 ? (/[이가]/.test(w) ? `${w} would make ${word} the one doing the action.` : `${w} would mean that something is being done to ${word}.`)
      : w === '에서' ? (/시$|요일$/.test(word) ? '에서 is for places, not for times.' : '에서 would mean that an action happens there, or starts from there.') : '에 only says where something is, or where it is going.';
    return { no, tell: r === 1 && /^누|없어요|있어요|아니에요/.test(q.s) ? 'Some words simply go with 이/가: 있어요, 없어요, 아니에요 and 누가. Learn them as pairs, like 시간이 없어요.' : TELL[r] };
  }
  // The same for free speech: if only the particle changed, say what each one does.
  const JOBS = [['은', '는', 'says what you are talking about'], ['이', '가', 'points out who or what'], ['을', '를', 'marks what the action is done to'], ['에서', '에서', 'is where an action happens, or where it starts'], ['한테', '한테', 'means "to" a person'], ['으로', '로', 'means "towards", "by" or "with"'], ['이랑', '랑', 'means "with" or "and"'], ['에', '에', 'is where something is, where it is going, or when'], ['도', '도', 'means "too"']];
  const split = w => { const j = JOBS.findIndex(x => [x[0], x[1]].some(p => w.length > p.length && w.endsWith(p))); if (j < 0) return null; const p = [JOBS[j][0], JOBS[j][1]].find(p => w.length > p.length && w.endsWith(p)); return { stem: w.slice(0, -p.length), p, j }; };
  // Verbs that decide the particle by themselves: [the particles they take, the word that follows, why].
  const PAIRS = [
    [['이', '가'], /^(있|없)[어었습]/, 'With 있어요 and 없어요, the thing you have or don\'t have takes 이/가.'], [['이', '가'], /^아니/, '아니에요 always takes 이/가.'],
    [['이', '가'], /^(좋아요|좋았|좋습|싫어요|필요)/, 'Words like 좋아요 and 필요해요 describe the thing, so it takes 이/가.'], [['을', '를'], /^(좋아하|좋아해|좋아했|싫어하|싫어해)/, '좋아하다 is something you do to the thing, so it takes 을/를.'],
    [['을', '를'], /^(만나|만났)/, '만나다 takes 을/를 for the person you meet.'], [['을', '를'], /^(타|탔)[요어습고]?/, '타다 takes 을/를 for what you ride.'],
    [['에'], /^(가|갔|와|왔|오|다녀)[요어습고러세]?/, 'With 가다 and 오다, the place you go to takes 에.'], [['에'], /^(있|없|살)/, 'Where something is takes 에.'],
  ];
  // One changed particle gets our own reason, because an AI's can be wrong. sure: nothing else changed.
  function compare(said, fix, sure) {
    // Casual speech: the only change was taking off 요.
    const bare = s => s.replace(/[.,!?~]/g, '').replace(/\s+/g, ' ').trim(), cut = bare(said).split(' ').map(w => w.replace(/예요$/, '야').replace(/요$/, '')).join(' ');
    if (/요( |$)/.test(bare(said)) && cut === bare(fix)) return '요 makes a sentence polite. Close friends who have agreed to speak casually drop it, so 가요 becomes 가. With anyone else, keep 요.';
    const words = s => s.replace(/[.,!?]/g, '').trim().split(/\s+/), A = words(said), B = words(fix), mine = A.map(split).filter(Boolean);
    if (sure && (A.length !== B.length || A.filter((w, i) => w !== B[i]).length !== 1)) return '';
    for (const [n, w] of B.entries()) { const b = split(w), a = b && mine.find(m => m.stem === b.stem && m.p !== b.p); if (!a) continue;
      if (a.j === b.j) return `${a.p} and ${b.p} mean the same. After ${b.stem}, the shape is ${b.p}.`;
      const pair = PAIRS.find(x => x[0].includes(b.p) && x[1].test(B[n + 1] || ''));
      return `${a.p} ${JOBS[a.j][2]}. ` + (pair ? pair[2] : `${b.p} ${JOBS[b.j][2]}, and that is what fits here.`); }
    return '';
  }
  return { rounds, pick, said, explain, compare, lines: rounds.slice(0, 5).flatMap(r => r.q.map(q => ['r', q.ko])) };
})();
if (typeof module !== 'undefined') module.exports = PARTICLES;
