// Taxi conversation logic. Shares parse() and won() with the café in logic.js.
if (typeof require !== 'undefined') var { parse, won } = require('./logic.js');
const TAXI = (() => {
  const PLACES = { 서울역: 12000, 명동: 13500, 홍대: 16500, 강남: 18000 };
  const COUNTRY = /싱가포르|싱가폴|말레이시아|인도|태국|베트남|필리핀|중국|대만|타이완|홍콩|일본|몽골|호주|뉴질랜드|미국|캐나다|멕시코|브라질|아르헨티나|칠레|페루|영국|아일랜드|프랑스|독일|스페인|포르투갈|이탈리아|네덜란드|벨기에|스위스|스웨덴|노르웨이|덴마크|핀란드|폴란드|러시아|우크라이나|터키|튀르키예|이집트|남아공|케냐|나이지리아|사우디|두바이|이스라엘|미얀마|캄보디아|라오스|네팔|스리랑카|파키스탄|방글라데시/;
  const newOrder = (twist, plays = 0) => ({ twist, talk: plays % 2 ? 'first' : 'from' });

  function nextState(o) {
    if (o.left) return 'end';
    if (!o.dest) return 'dest';
    if (!o.exit) return 'exit';
    if (!o.talked) return o.talk;
    if (o.twist === 'detour' && !o.twistDone) return 'detour';
    if (!o.stop) return o.twist === 'uturn' && !o.twistDone ? 'uturn' : 'stop';
    if (!o.paid) return !o.card ? 'pay' : o.nocash ? 'atm' : 'cash';
    return o.receipt ? 'end' : 'receipt';
  }

  const line = (o, st) => ({
    dest: o.other ? ['죄송한데, 거기는 잘 몰라요. 서울역, 명동, 홍대, 강남 중에 어디로 갈까요?', "Sorry, I don't know that one. Seoul Station, Myeongdong, Hongdae or Gangnam: which shall we go to?"]
      : ['안녕하세요. 어디로 가세요?', 'Hello. Where are you going?'],
    exit: ['몇 번 출구로 갈까요?', 'Which exit shall I go to?'],
    from: ['어느 나라에서 오셨어요?', 'Which country are you from?'],
    first: ['한국에는 처음이세요?', 'Is this your first time in Korea?'],
    detour: ['앞에 사고가 났어요. 좀 돌아서 가도 괜찮으세요?', "There's been an accident ahead. Is it okay if I take a detour?"],
    uturn: ['어, 지나쳤네요. 유턴할까요?', "Oh, I've driven past it. Shall I make a U-turn?"],
    stop: ['거의 다 왔어요. 어디에서 세워 드릴까요?', "We're almost there. Where should I stop?"],
    pay: [`네, ${won(PLACES[o.dest] || 12000)}입니다.`, `Okay, that's ${(PLACES[o.dest] || 12000).toLocaleString('en')} won.`],
    cash: ['죄송한데, 카드 기계가 고장 났어요. 현금 있으세요?', 'Sorry, the card machine is broken. Do you have cash?'],
    atm: ['그럼 편의점에 잠깐 들를까요? 거기서 현금을 찾으실 수 있어요.', 'Then shall we stop at a convenience store? You can take out cash there.'],
    receipt: ['영수증 드릴까요?', 'Would you like the receipt?'],
    end: o.left ? ['네, 알겠습니다. 안녕히 가세요!', 'Okay, understood. Goodbye!'] : ['좋은 하루 보내세요. 안녕히 가세요!', 'Have a good day. Goodbye!'],
  }[st]);

  // Like answer() in logic.js, plus `reply`: something the driver says before the next question.
  function answer(order, st, text) {
    const p = parse(text), o = { ...order }, r = { casual: p.casual }, t = text.replace(/[\s.,!?~]/g, ''), has = x => x.test(t);
    if (has(/천천히(좀)?(가|운전)/)) return { ...r, ok: true, o: order, reply: ['네, 천천히 갈게요.', "Okay, I'll go slowly."] };
    if (p.rescue) return { ...r, ok: true, rescue: true, meaning: p.meaning, o: order };
    if (has(/취소|안탈/)) { o.left = true; return { ...r, ok: true, o }; }
    delete o.other;
    let ok = false, reply;
    const agree = (p.yes || p.fine || has(/부탁|좋아요|그렇게해/)) && !p.no;
    const place = Object.keys(PLACES).find(k => t.includes(k)) || (/hongdae/i.test(t) ? '홍대' : /myeongdong/i.test(t) ? '명동' : /gangnam/i.test(t) ? '강남' : '');
    const early = !o.stop && !o.card;
    if (place && early && st !== 'stop' && st !== 'uturn') { if (o.dest && o.dest !== place) delete o.exit; o.dest = place; ok = true; }
    // Speech recognition often hears 일 번 출구 as 일본 or 일반 출구.
    const ex = t.replace(/일[본반]출구/, '일번출구').match(/(\d{1,2}|십?[일이삼사오육칠팔구]|십)번/);
    if (early && ex && (st === 'exit' || /출구/.test(t)) && st !== 'stop') { o.exit = ex[1]; ok = true; }
    if (!ok && ['exit', 'from', 'first', 'detour', 'uturn'].includes(st) && has(/내려|내릴|세워/)) {
      o.exit ||= 'any'; o.talked = o.stop = true; if (o.twist !== 'cash') o.twistDone = true; ok = true;
    }
    if (!ok) switch (st) {
      case 'dest': if (has(/역|공항|호텔|궁|이태원|인사동|동대문|부산|잠실|시청|타워|시장/)) { o.other = true; ok = true; } break;
      case 'exit': if (has(/아무|상관없|어디나/) || /^(\d{1,2}|[일이삼사오육칠팔구십]|하나|둘|셋|넷)$/.test(t)) { o.exit = 'any'; ok = true; } break;
      case 'from': if (COUNTRY.test(t) || has(/에서왔|사람이/)) { o.talked = ok = true; reply = ['아, 그래요? 여행 재미있게 하세요!', 'Oh, really? Enjoy your trip!']; } break;
      case 'first':
        if (p.no || has(/번째|전에|자주/)) { o.talked = ok = true; reply = ['또 오셨네요. 반가워요!', "You came back. Good to have you!"]; }
        else if (p.yes || has(/처음/)) { o.talked = ok = true; reply = ['아, 그래요? 여행 재미있게 하세요!', 'Oh, really? Enjoy your trip!']; }
        break;
      case 'detour':
        if (agree || has(/돌아서|돌아가/)) o.twistDone = ok = true;
        else if (p.no || has(/그냥/)) { o.twistDone = ok = true; reply = ['네, 그냥 갈게요.', "Okay, I'll stay on this road."]; }
        break;
      case 'uturn':
        if (agree || has(/유턴/) && !p.no) o.twistDone = ok = true;
        else if (p.no) o.twistDone = o.stop = ok = true;
        break;
      case 'stop': if (has(/여기|이쪽|저쪽|저기|거기|앞|옆|세워|내려|내릴|입구|출구/)) o.stop = ok = true; break;
      case 'pay':
        if (has(/현금|cash/i)) o.paid = ok = true;
        else if (p.pay || p.yes) { ok = true; if (o.twist === 'cash') o.card = true; else o.paid = true; }
        break;
      case 'cash':
        if (p.no || has(/없어/)) o.nocash = ok = true;
        else if (p.yes || has(/있어|현금/)) o.paid = ok = true;
        break;
      case 'atm':
        if (agree || has(/들러|편의점/)) o.paid = ok = true;
        else if (p.no) { o.paid = ok = true; reply = ['그럼 계좌 이체도 돼요.', 'Then a bank transfer is fine too.']; }
        break;
      case 'receipt': if (p.yes || p.no || p.fine || has(/주세요|버려/)) o.receipt = ok = true; break;
    }
    return { ...r, ok, o, reply };
  }

  const HINTS = {
    dest: [['서울역으로 가 주세요', 'To Seoul Station, please'], ['홍대로 가 주세요', 'To Hongdae, please']],
    exit: [['일 번 출구로 가 주세요', 'To exit 1, please'], ['아무 데나 괜찮아요', 'Anywhere is fine']],
    from: [['캐나다에서 왔어요', "I'm from Canada"], ['싱가포르에서 왔어요', "I'm from Singapore"]],
    first: [['네, 처음이에요', "Yes, it's my first time"], ['아니요, 두 번째예요', "No, it's my second time"]],
    detour: [['네, 괜찮아요', "Yes, that's fine"], ['아니요, 그냥 가 주세요', 'No, please just carry on']],
    uturn: [['네, 유턴해 주세요', 'Yes, please make a U-turn'], ['아니요, 여기서 내릴게요', "No, I'll get off here"]],
    stop: [['여기서 세워 주세요', 'Please stop here'], ['저기 앞에서 세워 주세요', 'Please stop just up there']],
    pay: [['카드로 할게요', "I'll pay by card"], ['현금으로 할게요', "I'll pay in cash"]],
    cash: [['네, 있어요', 'Yes, I do'], ['아니요, 없어요', "No, I don't"]],
    atm: [['네, 그렇게 해 주세요', 'Yes, please do that'], ['아니요, 괜찮아요', "No, that's okay"]],
    receipt: [['네, 주세요', 'Yes, please'], ['아니요, 괜찮아요', "No, I'm fine"]],
  };
  const TIPS = {
    dest: ['서울역이요', 'The short version. The full 서울역으로 가 주세요 is clearer and more polite.'],
    exit: ['일 번 출구요', 'Exit numbers use 일, 이, 삼. The counting words 하나, 둘, 셋 are not used here.'],
    from: ['싱가포르 사람이에요', 'Country + 사람이에요 says your nationality instead of where you came from.'],
    first: ['네, 이번이 처음이에요', '"Yes, this is my first time."'],
    detour: ['네, 그렇게 해 주세요', '"Yes, please do that." It works for almost any suggestion.'],
    uturn: ['아니요, 여기서 내릴게요', '내리다 is to get off or out: "I\'ll get out here."'],
    stop: ['저기 편의점 앞에서 세워 주세요', 'Name something you can both see, then add 앞에서 (in front of).'],
    pay: ['카드 돼요?', '"Do you take card?" Handy to ask before you set off.'],
    cash: ['현금이 없어요', '있어요 means have, 없어요 means don\'t have. You\'ll need both in the convenience store.'],
    atm: ['네, 부탁드려요', '"Yes, please." A polite way to accept help.'],
    receipt: ['아니요, 괜찮아요', 'The same answer as in the café. 괜찮아요 here means "no thanks".'],
  };
  return { newOrder, nextState, line, answer, HINTS, TIPS, PLACES };
})();
if (typeof module !== 'undefined') module.exports = TAXI;
