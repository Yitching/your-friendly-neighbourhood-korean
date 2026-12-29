// Making friends: open questions, reactions, and questions back. Shares parse() with the café in logic.js.
if (typeof require !== 'undefined') var { parse, LANDS } = require('./logic.js');
const RIVER = (() => {
  // Everything Nabi says: [polite, casual, English]. The casual version is used once you agree to drop 요.
  const ASK = {
    name: ['안녕하세요! 저는 나비예요. 이름이 뭐예요?', '', "Hi! I'm Nabi. What's your name?"],
    from: ['반가워요! 어느 나라에서 왔어요?', '', 'Nice to meet you! Which country are you from?'],
    speak: ['우리 말 놓을까요?', '', 'Shall we drop the polite speech?'],
    did: ['한국에서 뭐 했어요?', '한국에서 뭐 했어?', 'What did you do in Korea?'],
    food: ['매운 음식 먹을 수 있어요?', '매운 음식 먹을 수 있어?', 'Can you eat spicy food?'],
    hard: ['한국어 공부 어때요?', '한국어 공부 어때?', "How's studying Korean?"],
    why: ['왜 한국어를 배워요?', '왜 한국어를 배워?', 'Why are you learning Korean?'],
    ask: ['저한테 궁금한 거 있어요? 물어보세요!', '나한테 궁금한 거 있어? 물어봐!', 'Anything you want to know about me? Ask away!'],
    ask2: ['또 궁금한 거 있어요?', '또 궁금한 거 있어?', 'Anything else you want to know?'],
    age: ['저는 스물다섯 살이에요. 몇 살이에요?', '', "I'm twenty-five. How old are you?"],
    invite: ['토요일에 시간 있어요? 같이 치킨 먹을래요?', '', 'Are you free on Saturday? Want to get chicken together?'],
    bye: ['오늘 정말 재미있었어요. 또 만나요!', '오늘 정말 재미있었어. 또 만나!', "Today was really fun. Let's meet again!"],
    end: ['조심히 가요!', '조심히 가!', 'Get home safe!'],
    left: ['네, 다음에 또 봐요!', '응, 다음에 또 봐!', 'Okay, see you next time!'],
    huh: ['네? 다시 한번 말씀해 주세요.', '응? 다시 한번 말해 줘.', 'Sorry? Could you say that again?'],
  };
  const SAY = {
    name: ['이름이 예뻐요!', '', "That's a lovely name!"],
    from: ['와, 저도 가 보고 싶어요!', '', "Wow, I'd love to go there!"],
    casual: ['', '좋아! 이제 우리 친구야!', "Great! We're friends now!"],
    polite: ['네, 그럼 존댓말로 해요.', '', "Okay, let's stay polite then."],
    ate: ['맛있었겠어요!', '맛있었겠다!', 'That must have been delicious!'],
    went: ['와, 좋았겠어요!', '와, 좋았겠다!', 'Wow, that must have been nice!'],
    notyet: ['괜찮아요. 아직 시간이 많아요!', '괜찮아. 아직 시간이 많아!', "That's okay. There's still plenty of time!"],
    hot: ['진짜요? 대단해요!', '진짜? 대단해!', "Really? That's impressive!"],
    mild: ['괜찮아요. 저도 잘 못 먹어요.', '괜찮아. 나도 잘 못 먹어.', "That's okay. I'm not good with it either."],
    feel: ['맞아요, 저도 그 마음 알아요.', '맞아, 나도 그 마음 알아.', 'Yes, I know that feeling too.'],
    good: ['그래도 정말 잘해요!', '그래도 정말 잘해!', "You're really good at it, though!"],
    glad: ['다행이에요!', '다행이다!', "I'm glad!"],
    same: ['저도 좋아해요!', '나도 좋아해!', 'I like that too!'],
    cool: ['와, 멋있어요!', '와, 멋있다!', "Wow, that's cool!"],
    later: ['그럼 나중에 물어보세요!', '그럼 나중에 물어봐!', 'Then ask me later!'],
    thanks: ['아, 그렇군요!', '', 'Ah, I see!'],
    twin: ['와, 우리 동갑이에요!', '', "Wow, we're the same age!"],
    date: ['좋아요! 토요일에 봐요!', '', 'Great! See you on Saturday!'],
    other: ['네, 그날도 좋아요!', '', 'Sure, that day works too!'],
    nextt: ['괜찮아요. 다음에 같이 가요.', '', "That's okay. Let's go another time."],
    // answers to the learner's questions
    qname: ['저는 나비예요!', '나는 나비야!', "I'm Nabi!"],
    qage: ['저는 스물다섯 살이에요.', '나는 스물다섯 살이야.', "I'm twenty-five."],
    qjob: ['저는 카페에서 일해요.', '나는 카페에서 일해.', 'I work at a café.'],
    qhome: ['저는 서울에 살아요.', '나는 서울에 살아.', 'I live in Seoul.'],
    qlike: ['저는 라면하고 낮잠을 좋아해요.', '나는 라면하고 낮잠을 좋아해.', 'I like ramyeon and naps.'],
    qtrip: ['아니요, 아직 못 가 봤어요.', '아니, 아직 못 가 봤어.', "No, I haven't been yet."],
    qeng: ['영어는 조금 할 수 있어요.', '영어는 조금 할 수 있어.', 'I can speak a little English.'],
    qlove: ['그건 비밀이에요!', '그건 비밀이야!', "That's a secret!"],
    qdid: ['저는 어제 한강에서 놀았어요.', '나는 어제 한강에서 놀았어.', 'I hung out by the Han River yesterday.'],
    qfood: ['저는 조금만 먹을 수 있어요.', '나는 조금만 먹을 수 있어.', 'I can only eat a little.'],
    qhard: ['저는 영어 공부가 어려워요.', '나는 영어 공부가 어려워.', 'Studying English is hard for me.'],
    qhmm: ['음, 저도 잘 모르겠어요.', '음, 나도 잘 모르겠어.', "Hmm, I'm not sure either."],
  };
  // Replies added later. They are recorded after everything else, so they stay out of LINES.
  const MORE = {
    bad: ['아이고, 힘들었겠어요!', '아이고, 힘들었겠다!', 'Oh no, that must have been tough!'],
    shame: ['아, 아쉬웠겠어요!', '아, 아쉬웠겠다!', "Oh, that's a shame!"],
    isee: ['아, 그렇군요!', '아, 그렇구나!', 'Ah, I see!'],
  };
  const BACK = { name: 'qname', from: 'qhome', did: 'qdid', food: 'qfood', hard: 'qhard', why: 'qeng', ask: 'qlike', age: 'qage' };
  const PAST = /[가-힣](았|었)(어|습|는데|지만|다|고)|[했갔왔봤샀탔났렸웠셨잤쳤꼈썼](어|습|는데|지만|다|고)/;
  const newOrder = twist => ({ twist, asked: 0 });
  const pick = (o, x) => [o.banmal && x[1] || x[0], x[2]];

  function nextState(o) {
    if (o.left) return 'end';
    if (!o.name) return 'name';
    if (!o.from) return 'from';
    if (o.twist === 'casual' && !o.twistDone) return 'speak';
    for (const k of ['did', 'food', 'hard', 'why']) if (!o[k]) return k;
    if (o.asked < 2) return 'ask';
    if (!o.twistDone) return o.twist;
    return !o.bye ? 'bye' : 'end';
  }
  const line = (o, st) => pick(o, ASK[st === 'end' && o.left ? 'left' : st === 'ask' && o.asked ? 'ask2' : st]);

  function question(t) {
    const has = x => x.test(t);
    return has(/이름/) ? 'qname' : has(/몇살|나이/) ? 'qage' : has(/친구있|결혼|사귀|애인/) ? 'qlove' : has(/영어/) ? 'qeng' : has(/일해|무슨일|직업|학생/) ? 'qjob' : has(/살아|사세요|살고|사람이|고향|집/) ? 'qhome'
      : has(/가봤|가본|여행|나라/) ? 'qtrip' : has(/매운/) ? 'qfood' : has(/취미|좋아|음식|주말|노래|드라마|영화/) ? 'qlike' : has(/했어|어제|오늘/) ? 'qdid' : has(/뭐|무슨|어디|언제|누구|누가|왜|어때|어떤|얼마나|몇|나요$|가요$|까요$/) ? 'qhmm' : '';
  }

  // `soft` notes are shown in the replay without interrupting the chat.
  function answer(order, st, text) {
    const p = parse(text), o = { ...order }, r = { casual: p.casual && !o.banmal && st !== 'speak' }, t = text.replace(/[\s.,!?~]/g, ''), has = x => x.test(t);
    const back = has(/나비씨는|나비는|너는|넌요?$|그쪽은|는요$|[은는]어때/);
    if (p.meaning || (p.rescue && !has(/싶|갔|왔|가고|오고|모르겠지만/))) return { ...r, ok: true, rescue: true, meaning: p.meaning, o: order };
    if (st === 'bye') { if (has(/안녕|또|봐|봬|만나|재미|재밌|감사|고마|반가|그럼|좋|^네|^응|잘가|연락/)) o.bye = true; return { ...r, ok: !!o.bye, o }; }
    if (st !== 'invite' && has(/안녕히|다음에(봐|만나|또)|갈게요?$|가야돼|가야해/) && !has(/왔|갔/)) { o.left = true; return { ...r, ok: true, o }; }
    let key = '', note, ok = false;
    const no = p.no || has(/^없어|아직|못/), yes = p.yes || p.fine, not = has(/안좋|별로|(^|[^안])싫|지(는|도)?(않|못)/);
    switch (st) {
      case 'name':
        if (has(/^(안녕하세요|안녕|반가워요|만나서반가워요)$/)) ok = true;
        else if (t.length > 1 && !has(/^(네|예|응|아니요?)$|뭐|무슨|어디|잠깐|잠시/)) { o.name = true; key = 'name'; if (!has(/저는|이름|예요|이에요|에요|라고|입니다|야$/)) note = 'Understood. In a sentence, say 저는 + your name + 예요 (or 이에요 after a consonant).'; }
        break;
      case 'from':
        if (LANDS.test(t) || has(/에서왔|사람이|출신|에서살/)) { o.from = true; key = 'from'; if (!has(/왔|사람|출신|살/)) note = 'Understood. The full sentence is your country + 에서 왔어요.'; }
        break;
      case 'speak':
        if (no || not || has(/존댓말|불편|안돼|안되/)) { o.twistDone = true; key = 'polite'; }
        else if (yes || has(/좋아|놓|편하게|반말|그래|콜/)) { o.twistDone = o.banmal = true; key = 'casual'; }
        break;
      case 'did':
        if (has(/(잃|아팠|아파|다쳤|싸웠|놓쳤|감기|배탈|토했|울었|슬펐|무서웠|미안|힘들었|추웠|더웠|혼났|넘어졌|도둑)/) && !has(/찾았|안(아팠|힘들|추|더|다)/)) { o.did = true; key = 'bad'; }
        else if (has(/맛없|맛이없|재미없|재미가없|별로|안좋|나빴|지루|비쌌/) || PAST.test(t) && has(/지(는)?(않|못)(았|했)/)) { o.did = true; key = 'shame'; }
        else if (has(/아직|아무것도|(^|[^미편불동])(안|못)(했|갔|먹|봤|왔|샀|놀|마셨|가봤)/)) { o.did = true; key = 'notyet'; }
        else if (PAST.test(t)) { o.did = true; key = has(/먹|마셨/) ? 'ate' : 'went'; }
        else if (has(/(가|먹어|봐|마셔|사|해|쇼핑|구경|여행)(요|이요)?$/)) { o.did = true; key = has(/먹|마셔/) ? 'ate' : 'went'; note = 'Understood. It already happened, so use the past: 가요 → 갔어요, 먹어요 → 먹었어요, 해요 → 했어요.'; }
        break;
      case 'food':
        // "No problem", "nothing I can't eat" and "I can't get enough of it" all have a 없 or a 못 in them.
        if (has(/문제없|없어서못|안싫|안매우면|(못먹는|안먹는|싫어하는|가리는)(거|게|것|건|음식)?(은|이|도)?(하나도)?(없|아니)/)) { o.food = true; key = 'hot'; }
        else if (no || not || has(/없|안먹|무서/)) { o.food = true; key = 'mild'; }
        else if (yes || has(/있|좋아|잘먹|조금|먹어/)) { o.food = true; key = 'hot'; }
        break;
      case 'hard':
        if (has(/지만|는데/)) { o.hard = true; key = 'feel'; }
        else if (has(/안(어려|힘들|복잡|지루)|(어렵|힘들|복잡하|지루하)지(는|도)?않/)) { o.hard = true; key = 'glad'; }
        else if (has(/재미없|재미가없|지루|별로|안(좋|재미|재밌)|(좋|재미있|재밌)지(는|도)?않|싫/)) { o.hard = true; key = 'feel'; }
        else if (has(/어려|어렵|힘들|복잡|안쉬|쉽지/)) { o.hard = true; key = 'good'; }
        else if (has(/쉬|쉽|재미|재밌|좋|괜찮/)) { o.hard = true; key = 'glad'; }
        break;
      case 'why':
        if (has(/드라마|케이팝|노래|음악|가수|영화|음식|아이돌|kpop/i)) { o.why = true; key = 'same'; }
        else if (has(/좋아|싶|친구|가족|여행|회사|일때문|재미|재밌|때문|니까|려고|[가-힣]서/)) { o.why = true; key = 'cool'; }
        else if (has(/남편|아내|와이프|남자친구|여자친구|부모|엄마|아빠|어머니|아버지|할머니|할아버지|결혼|일하|일해|학교|대학|공부|직장|시험|한국(사람|인)|한국에(서)?(살|사)/)) { o.why = true; key = 'cool'; }
        else if (has(/그냥|이유(는|가)?없/)) { o.why = true; key = 'isee'; }
        if (key && key !== 'isee' && !has(/서|니까|때문|려고/)) note = 'Understood. To give it as a reason, join it with -아/어서: 좋아해요 → 좋아해서 배워요.';
        break;
      case 'ask': {
        const q = question(t);
        if (no && !q || has(/^없어|^아니요?$|괜찮아/)) { o.asked = 2; key = order.asked ? '' : 'later'; ok = true; }
        else if (q) { o.asked++; key = q; }
        else if (yes) ok = true;
        break;
      }
      case 'age':
        if (has(/몇년생|몇살/)) key = 'qage';
        else if (has(/살|스물|서른|마흔|쉰|예순|열|\d|비밀|십/)) { o.twistDone = true; key = has(/스물다섯|25/) ? 'twin' : 'thanks'; if (has(/[이삼사오육칠팔구]?십[일이삼사오육칠팔구]?살/)) note = 'Understood. Ages with 살 use the other numbers: 스물, 서른, 마흔 instead of 이십, 삼십, 사십.'; }
        break;
      case 'invite':
        if (has(/[일월화수목금]요일|내일|모레/)) { o.twistDone = true; key = 'other'; }
        else if (no || has(/안돼|안되|(^|[^안])바(빠|쁘)|없|다음에|미안/)) { o.twistDone = true; key = 'nextt'; }
        else if (yes || has(/좋아|있어|먹을래|갈래|먹고싶|가요|먹어요|안바/)) { o.twistDone = true; key = 'date'; }
        break;
    }
    // "How about you?" works on its own or after an answer.
    if (back && BACK[st] && st !== 'ask') key = BACK[st];
    return { ...r, ok: ok || !!key, o, reply: key ? pick(key === 'casual' ? o : order, SAY[key] || MORE[key]) : undefined, note, soft: !!note, sure: ['bad', 'shame', 'isee', 'hot', 'glad', 'feel'].includes(key) };
  }

  const HINTS = {
    name: [['저는 수지예요', "I'm Suji (use your own name)"], ['제 이름은 마이클이에요', 'My name is Michael (use your own name)']],
    from: [['싱가포르에서 왔어요', "I'm from Singapore (use your own country)"], ['미국 사람이에요', "I'm American (use your own country)"]],
    speak: [['네, 좋아요', "Yes, let's"], ['아니요, 존댓말이 편해요', "No, I'm more comfortable with polite speech"]],
    did: [['친구하고 홍대에 갔어요', 'I went to Hongdae with a friend'], ['비빔밥을 먹었어요', 'I ate bibimbap']],
    food: [['네, 먹을 수 있어요', 'Yes, I can'], ['아니요, 매운 음식은 못 먹어요', "No, I can't eat spicy food"]],
    hard: [['어렵지만 재미있어요', "It's hard but fun"], ['조금 어려워요', "It's a bit hard"]],
    why: [['드라마를 좋아해서 배워요', 'Because I like Korean dramas'], ['한국 친구가 있어서 배워요', 'Because I have a Korean friend']],
    ask: [['뭐 좋아해요?', 'What do you like?'], ['어디에 살아요?', 'Where do you live?']],
    age: [['저는 서른 살이에요', "I'm thirty (use your own age)"], ['비밀이에요', "It's a secret"]],
    invite: [['네, 좋아요!', "Yes, I'd love to!"], ['미안해요, 토요일은 바빠요', "Sorry, I'm busy on Saturday"]],
    bye: [['네, 또 만나요!', "Yes, let's meet again!"], ['저도 재미있었어요', 'I had fun too']],
  };
  // The same hints without 요, for after you've agreed to speak casually.
  const casual = s => s.replace(/^네/, '응').replace(/^아니요/, '아니').replace(/저도/, '나도').replace(/이에요/, '이야').replace(/예요/, '야').replace(/요([!?]?)$/, '$1');
  const hints = (o, st) => o.banmal ? HINTS[st].map(([k, e]) => [casual(k), e]) : HINTS[st];
  const TIPS = {
    name: ['저는 수지라고 해요', '-(이)라고 해요 is "I\'m called". Good for a name people may not know.'],
    from: ['저는 싱가포르 사람이에요', 'Country + 사람 is "a person from". Both answers are natural.'],
    speak: ['네, 말 편하게 하세요', 'Saying yes means both of you drop the 요. Wait for the older person to suggest it, and it is fine to say no.'],
    did: ['어제 친구랑 홍대에서 놀았어요', '놀다 is "to hang out". Adults use it too. 랑 is a more casual 하고.'],
    food: ['네, 매운 거 잘 먹어요', '잘 먹어요, "I eat it well", is what people usually say.'],
    hard: ['어렵지만 재미있어요', 'Koreans often write and say 재밌어요 for 재미있어요.'],
    why: ['한국 드라마를 좋아해서요', 'You can stop after 서 and add 요. The rest is understood.'],
    ask: ['주말에 보통 뭐 해요?', '"What do you usually do at weekends?" An easy one to keep a chat going.'],
    age: ['몇 년생이에요?', '"What year were you born?" Age decides how people speak to each other, so it comes up early. It isn\'t meant to be rude.'],
    invite: ['좋아요! 몇 시에 만날까요?', '"Great! What time shall we meet?"'],
    bye: ['오늘 즐거웠어요. 연락할게요!', '"I had a good time today. I\'ll be in touch!"'],
  };
  const PAIRS = [...Object.values(ASK), ...Object.values(SAY), ...Object.values(MORE)].flatMap(x => [[x[0], x[2]], [x[1], x[2]]]).filter(x => x[0]);
  const LINES = [...Object.values(ASK), ...Object.values(SAY)].flatMap(x => [x[0], x[1]]).filter(Boolean);
  return { newOrder, nextState, line, answer, HINTS, TIPS, hints, huh: o => pick(o, ASK.huh), MORE, LINES, PAIRS };
})();
if (typeof module !== 'undefined') module.exports = RIVER;
