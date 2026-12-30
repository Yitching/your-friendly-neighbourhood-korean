// Asking for directions. Shares parse() with the café in logic.js.
if (typeof require !== 'undefined') var { parse } = require('./logic.js');
const STREET = (() => {
  const NEAR = /화장실|약국|은행|편의점|병원|지하철역|서울역|역|호텔|카페|식당|버스정류장|경찰서/, CLOSES = /경복궁|박물관|창덕궁|덕수궁/, FAR = /경복궁|박물관|창덕궁|덕수궁|남산|타워|명동|홍대|강남|시장|인사동|이태원/;
  // Three sets of directions. `right` and `wrong` check whether the learner followed them.
  const WAYS = [
    { say: ['쭉 가면 편의점이 있어요. 거기에서 왼쪽으로 가세요.', "If you go straight, there's a convenience store. Go left there."], ask: ['편의점에서 어디로 가야 돼요?', 'So where do you have to go at the convenience store?'], right: /왼쪽|왼편|좌회전/, wrong: /오른쪽|우회전|쭉|직진/, hint: ['왼쪽으로 가야 돼요', 'I have to go left'] },
    { say: ['쭉 가면 은행이 있어요. 거기에서 오른쪽으로 가세요.', "If you go straight, there's a bank. Go right there."], ask: ['은행에서 어디로 가야 돼요?', 'So where do you have to go at the bank?'], right: /오른쪽|오른편|우회전/, wrong: /왼쪽|좌회전|쭉|직진/, hint: ['오른쪽으로 가야 돼요', 'I have to go right'] },
    { say: ['저기 횡단보도를 건너면 바로 앞에 있어요.', "If you cross at that crossing, it's right in front of you."], ask: ['그럼 먼저 뭘 해야 돼요?', 'So what do you have to do first?'], right: /건너|건넌|횡단보도/, wrong: /왼쪽|오른쪽|쭉|버스/, hint: ['횡단보도를 건너야 돼요', 'I have to cross at the crossing'] },
  ];
  const newOrder = (twist, plays = 0) => ({ twist, way: (plays + Math.floor(plays / 3)) % 3 });

  function nextState(o) {
    if (o.left) return 'end';
    if (!o.place) return 'place';
    if (!o.told) return 'way';
    if (!o.checked) return 'check';
    if (!o.twistDone) return o.twist === 'closed' && o.closes ? 'closed' : o.twist === 'far' && o.far ? 'far' : 'together';
    return !o.praised ? 'praise' : !o.more ? 'more' : !o.bye ? 'bye' : 'end';
  }

  const line = (o, st) => ({
    place: o.lost ? ['아, 그러세요? 어디 가세요?', 'Oh, are you? Where are you going?'] : ['안녕하세요. 뭐 도와드릴까요?', 'Hello. How can I help you?'],
    way: WAYS[o.way || 0].say, check: WAYS[o.way || 0].ask,
    closed: ['아, 근데 오늘은 문을 닫았어요. 내일 가셔야 돼요. 괜찮으세요?', "Oh, but it's closed today. You have to go tomorrow. Is that okay?"],
    far: ['근데 걸어서 가면 멀어요. 버스를 타셔야 돼요. 교통카드 있으세요?', "But it's far on foot. You have to take the bus. Do you have a transit card?"],
    together: ['저도 그쪽으로 가요. 같이 갈까요?', "I'm going that way too. Shall we go together?"],
    praise: ['한국말 잘하시네요! 어디에서 배우셨어요?', 'Your Korean is good! Where did you learn it?'],
    more: ['더 궁금한 거 있으세요?', 'Is there anything else you want to know?'],
    bye: ['네, 조심히 가세요!', 'Okay, take care on your way!'],
    end: o.left ? ['네, 안녕히 가세요!', 'Okay, goodbye!'] : ['좋은 하루 보내세요!', 'Have a good day!'],
  }[st]);

  // `note` replaces "Understood" in the replay when the learner was understood but had the directions wrong.
  function answer(order, st, text) {
    const p = parse(text), o = { ...order }, r = { casual: p.casual }, t = text.replace(/[\s.,!?~]/g, ''), has = x => x.test(t), w = WAYS[o.way || 0];
    if (p.rescue) { if (st === 'check') o.told = false; return { ...r, ok: true, rescue: true, meaning: p.meaning, o }; }
    if (st === 'bye') { if (has(/감사|고마|고맙|안녕히|네|수고/)) o.bye = true; return { ...r, ok: !!o.bye, o }; }
    if (p.leave) { o.left = true; return { ...r, ok: true, o }; }
    let ok = false, reply, note;
    const yes = p.yes || p.fine || has(/좋아요|부탁|같이가요/), no = p.no;
    const walk = o.far && o.twist === 'far' ? ['네, 걸어서 가면 멀어요.', "Yes, it's far on foot."] : ['아니요, 안 멀어요. 걸어서 오 분이에요.', "No, it isn't far. It's five minutes on foot."];
    if (st !== 'place' && has(/멀어요|멀리|걸어서|얼마나걸|몇분/)) return { ...r, ok: true, o, reply: has(/걸어서갈수|걸어갈수/) ? (o.far && o.twist === 'far' ? ['아니요, 걸어서 가면 멀어요.', "No, it's far on foot."] : ['네, 걸어서 오 분이에요.', "Yes, it's five minutes on foot."]) : walk };
    switch (st) {
      case 'place':
        if (has(/잃었|잃어버/) && !NEAR.test(t) && !FAR.test(t)) o.lost = ok = true;
        else if (NEAR.test(t) || FAR.test(t)) { ok = o.place = true; o.far = FAR.test(t); o.closes = CLOSES.test(t); }
        else if (has(/어디|가고싶|어떻게|찾/) && t.length > 4) { ok = true; reply = ['죄송해요, 거기는 저도 잘 몰라요.', "Sorry, I don't know that place either."]; }
        break;
      case 'way':
        if (w.right.test(t) && !w.wrong.test(t)) o.told = o.checked = ok = true;
        else if (w.wrong.test(t)) { ok = true; note = 'Clear Korean, but not the way they said. Listen for the direction word.'; reply = ['아니요, 다시 한번 들어 보세요.', 'No, listen one more time.']; }
        else if (yes || has(/감사|고마|알겠|알았/)) o.told = ok = true;
        break;
      case 'check':
        if (w.right.test(t) && !w.wrong.test(t)) { o.checked = ok = true; reply = ['네, 맞아요!', "Yes, that's right!"]; }
        else if (w.wrong.test(t)) { ok = true; o.told = false; note = 'Clear Korean, but not the way they said. Listen for the direction word.'; reply = ['아니요, 다시 한번 들어 보세요.', 'No, listen one more time.']; }
        break;
      case 'closed': if (yes || no || has(/내일|그럼|알겠|아쉽|몇시|언제/)) { o.twistDone = ok = true; reply = ['내일은 아홉 시에 열어요.', 'It opens at nine tomorrow.']; } break;
      case 'far':
        if (no || has(/없어|어디/)) { o.twistDone = ok = true; reply = ['그럼 편의점에서 살 수 있어요.', 'Then you can buy one at a convenience store.']; }
        else if (yes || has(/있어/)) o.twistDone = ok = true;
        break;
      case 'together': if (yes || no || has(/혼자/)) { o.twistDone = ok = true; if (!no && !has(/혼자|^괜찮/)) reply = ['네, 같이 가요!', "Great, let's go together!"]; } break;
      case 'praise': if (yes || no || has(/배웠|배워|앱|혼자|학교|드라마|유튜브|친구|감사|고마|집에서|책|노래|한국|대학|선생|수업|공부|아직|유투브|인터넷|넷플릭스|케이팝|영화/)) { o.praised = ok = true; reply = ['와, 대단해요!', "Wow, that's impressive!"]; } break;
      case 'more':
        if (has(/몇시|언제/)) { ok = true; reply = ['여섯 시에 닫아요.', 'It closes at six.']; }
        else if (NEAR.test(t) || FAR.test(t)) { ok = true; reply = ['그것도 그쪽에 있어요.', "That's over that way too."]; }
        else if (no || p.fine || has(/없어요|감사|고마|다예요|됐어|됐습/)) o.more = ok = true;
        break;
    }
    return { ...r, ok, o, reply, note };
  }

  const HINTS = {
    place: [['경복궁 어디예요?', 'Where is Gyeongbokgung Palace?'], ['화장실 어디예요?', 'Where is the toilet?']],
    way: [['네, 감사합니다', 'Okay, thank you'], ['멀어요?', 'Is it far?']],
    check: WAYS.map(w => w.hint),
    closed: [['네, 괜찮아요', "Yes, that's fine"], ['그럼 내일 갈게요', "Then I'll go tomorrow"]],
    far: [['네, 있어요', 'Yes, I do'], ['아니요, 없어요', "No, I don't"]],
    together: [['네, 좋아요', "Yes, I'd like that"], ['아니요, 괜찮아요', "No, that's okay"]],
    praise: [['앱으로 배웠어요', 'I learned with an app'], ['혼자 배웠어요', 'I taught myself']],
    more: [['몇 시에 닫아요?', 'What time does it close?'], ['아니요, 없어요', "No, there isn't"]],
    bye: [['정말 감사합니다', 'Thank you so much'], ['안녕히 계세요', 'Goodbye (to someone who is staying)']],
  };
  const TIPS = {
    place: ['저기요, 경복궁이 어디예요?', 'Start with 저기요 or 실례합니다 to get a stranger\'s attention.'],
    way: ['아, 왼쪽으로 가면 돼요?', 'Repeating the direction as a question is the best way to check you understood.'],
    check: ['편의점에서 왼쪽으로 가면 돼요', '-(으)면 돼요 means "you just have to". It is softer than -아/어야 돼요.'],
    closed: ['그럼 내일 갈게요', '"I\'ll go tomorrow then." Many palaces and museums close one day a week.'],
    far: ['교통카드는 어디에서 사요?', '"Where do I buy a transit card?"'],
    together: ['네, 같이 가요!', '"Yes, let\'s go together!"'],
    praise: ['아니에요, 아직 잘 못해요', '"Oh no, I\'m not good yet." The usual modest answer to 한국말 잘하시네요, which you will hear a lot.'],
    more: ['몇 시에 닫아요?', 'Swap in 열어요 to ask when it opens.'],
    bye: ['도와주셔서 감사합니다', '"Thank you for helping me."'],
  };
  return { newOrder, nextState, line, answer, HINTS, TIPS, WAYS, hints: (o, st) => st === 'check' ? [WAYS[o.way || 0].hint] : HINTS[st] };
})();
if (typeof module !== 'undefined') module.exports = STREET;
