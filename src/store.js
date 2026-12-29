// Convenience store conversation logic. Shares parse() and won() with the café in logic.js.
if (typeof require !== 'undefined') var { parse, won, BROWSE, MOMENT } = require('./logic.js');
const STORE = (() => {
  // name: [price, topic form, English, how to spot it once spaces are removed]
  const ITEMS = {
    삼각김밥: [1500, '삼각김밥은', 'triangle kimbap', /삼각김밥/], 김밥: [3000, '김밥은', 'kimbap', /(^|[^각])김밥/],
    물: [1000, '물은', 'water', /(^|[^건선])물(?![건티])|생수/], 우유: [2000, '우유는', 'milk', /우유/], 커피: [2000, '커피는', 'coffee', /커피/],
    과자: [2000, '과자는', 'snacks', /과자/], 라면: [1500, '라면은', 'ramyeon', /라면/], 우산: [8000, '우산은', 'an umbrella', /우산/], 충전기: [12000, '충전기는', 'a charger', /충전기/],
  };
  const total = o => o.items.reduce((s, k) => s + ITEMS[k][0], 0);
  const newOrder = twist => ({ twist, items: [] });
  const soldOut = o => o.twist === 'soldout' && !o.twistDone && o.items.includes('삼각김밥');

  function nextState(o) {
    if (o.left) return 'end';
    if (soldOut(o)) return 'soldout';
    if (!o.items.length) return 'ask';
    if (!o.enough && o.items.length < 2) return 'more';
    if (!o.heat && o.items.some(k => /김밥/.test(k))) return 'heat';
    // If the sold-out surprise never came up, the two-for-one offer takes its place.
    if (!o.twistDone && o.twist !== 'card') return 'offer';
    return !o.bag ? 'bag' : !o.paid ? o.card ? 'nocard' : 'pay' : !o.receipt ? 'receipt' : 'end';
  }

  const found = k => [`네, ${ITEMS[k][1]} 저기 있어요.`, `Yes, the ${ITEMS[k][2].replace(/^an? /, '')} is over there.`];
  const line = (o, st) => ({
    ask: o.what ? ['네, 뭐 찾으세요?', 'Sure, what are you looking for?'] : ['어서 오세요. 찾으시는 거 있으세요?', 'Welcome! Are you looking for anything?'],
    more: o.what ? ['네, 뭐 찾으세요?', 'Sure, what are you looking for?'] : ['더 필요하신 거 있으세요?', 'Do you need anything else?'],
    soldout: ['죄송한데, 삼각김밥은 다 떨어졌어요. 김밥은 어떠세요?', "Sorry, the triangle kimbap is sold out. How about a kimbap roll?"],
    heat: ['데워 드릴까요?', 'Shall I heat it up for you?'],
    offer: ['이거 원 플러스 원이에요. 하나 더 가져오세요!', "This is buy one, get one free. Go and grab another!"],
    bag: ['봉투 필요하세요?', 'Do you need a bag?'],
    pay: [`네, ${won(total(o))}입니다.`, `Okay, that's ${total(o).toLocaleString('en')} won.`],
    nocard: ['죄송한데, 이 카드가 안 돼요. 다른 카드 있으세요?', "Sorry, this card isn't working. Do you have another one?"],
    receipt: ['영수증 드릴까요?', 'Would you like the receipt?'],
    end: o.left ? ['네, 안녕히 가세요!', 'Okay, goodbye!'] : ['감사합니다. 안녕히 가세요!', 'Thank you. Goodbye!'],
  }[st]);

  function answer(order, st, text) {
    const p = parse(text), o = { ...order, items: [...order.items] }, r = { casual: p.casual }, t = text.replace(/[\s.,!?~]/g, ''), has = x => x.test(t);
    if (p.rescue) return { ...r, ok: true, rescue: true, meaning: p.meaning, o: order };
    if (p.leave) { o.left = true; return { ...r, ok: true, o }; }
    delete o.what;
    let ok = false, reply;
    const yes = (p.yes || has(/좋아요|부탁|주세요/)) && !p.no, no = p.no || p.fine || has(/필요없|됐어요/);
    switch (st) {
      case 'ask': case 'more': {
        const want = Object.keys(ITEMS).filter(k => ITEMS[k][3].test(t)).sort((a, b) => t.search(ITEMS[a][3]) - t.search(ITEMS[b][3])), fresh = want.filter(k => !o.items.includes(k));
        if (want.length) {
          ok = true;
          const room = 2 - o.items.length, took = fresh.slice(0, room);
          o.items.push(...took);
          const here = took.filter(k => !(k === '삼각김밥' && soldOut(o)));
          if (fresh.length > room) reply = ['죄송해요, 한 번에 두 가지만 도와드릴 수 있어요.', 'Sorry, I can only help with two things at a time.'];
          else if (has(/(두|세|네|다섯|[2-9])(개|병|잔|봉지)/)) reply = ['죄송해요, 지금은 하나씩만 있어요.', "Sorry, there's only one of each right now."];
          else if (here.length === 2) reply = ['네, 둘 다 저기 있어요.', "Yes, they're both over there."];
          else if (here.length) reply = found(here[0]);
          else if (!took.length) reply = found(want[0]);
        } else if (st === 'more' && (no || has(/^없어|다예요|이것만|이거만|이거면|이것(으로|이면)|전부|충분/))) o.enough = ok = true;
        else if (st === 'ask' && no) { o.what = ok = true; reply = ['네, 천천히 보세요.', 'Okay, take your time.']; }
        else if (MOMENT.test(t) || has(/구경|둘러|그냥(좀)?(보|봐|볼)|보고있/)) { ok = true; if (st === 'ask') o.what = true; return { ...r, ok, sure: true, o, reply: BROWSE }; }
        else if (/^(네|예)?(있어요)?$/.test(t) && t) o.what = ok = true;
        else if (has(/있어요|있나요|주세요|찾/)) { ok = true; reply = ['죄송해요, 그건 없어요.', "Sorry, we don't have that."]; }
        break;
      }
      case 'soldout':
        if (no && !has(/김밥/)) { o.items = o.items.filter(k => k !== '삼각김밥'); o.twistDone = ok = true; }
        else if (yes || has(/김밥/)) { o.items = o.items.map(k => k === '삼각김밥' ? '김밥' : k); o.twistDone = ok = true; }
        break;
      case 'heat': if (yes || no || has(/데워/)) o.heat = ok = true; break;
      case 'offer': if (yes || no || has(/감사|고마|가져올|하나더|정말/)) o.twistDone = ok = true; break;
      case 'bag': if (yes || no || has(/봉투|필요|가방|없어/)) o.bag = ok = true; break;
      case 'pay':
        if (has(/얼마/)) ok = true;
        else if (has(/[천만백0]원/) && !p.pay) { ok = true; reply = ['네, 맞아요.', "Yes, that's right."]; }
        else if (has(/현금|cash/i)) o.paid = ok = true;
        else if (p.pay || p.yes) { ok = true; if (o.twist === 'card') o.card = true; else o.paid = true; }
        break;
      case 'nocard':
        if (no || has(/없어/) && !has(/현금/)) { o.paid = ok = true; reply = ['그럼 현금으로 하셔도 돼요.', 'Then you can pay in cash.']; }
        else if (yes || has(/있어|현금|여기/)) o.paid = ok = true;
        break;
      case 'receipt': if (yes || no || has(/버려/)) o.receipt = ok = true; break;
    }
    return { ...r, ok, o, reply };
  }

  const HINTS = {
    ask: [['물 있어요?', 'Do you have water?'], ['삼각김밥하고 물 주세요', 'A triangle kimbap and water, please']],
    more: [['삼각김밥도 있어요?', 'Do you have triangle kimbap too?'], ['아니요, 이게 다예요', "No, that's everything"]],
    soldout: [['네, 김밥 주세요', "Yes, I'll take the kimbap"], ['아니요, 괜찮아요', "No, that's okay"]],
    heat: [['네, 데워 주세요', 'Yes, please heat it up'], ['아니요, 괜찮아요', "No, that's okay"]],
    offer: [['네, 가져올게요', "Okay, I'll get one"], ['아니요, 하나만 할게요', "No, I'll just take one"]],
    bag: [['네, 봉투 주세요', 'Yes, a bag please'], ['봉투는 괜찮아요', 'No bag, thanks']],
    pay: [['카드로 할게요', "I'll pay by card"], ['현금으로 할게요', "I'll pay in cash"]],
    nocard: [['네, 있어요', 'Yes, I do'], ['아니요, 없어요', "No, I don't"]],
    receipt: [['네, 주세요', 'Yes, please'], ['아니요, 괜찮아요', "No, I'm fine"]],
  };
  const TIPS = {
    ask: ['물 어디 있어요?', 'Add 어디 (where) to ask where something is.'],
    more: ['아니요, 그게 다예요', '"No, that\'s all."'],
    soldout: ['그럼 김밥 하나 주세요', '그럼 ("in that case") is the word you used when Rabbit ran out of ice.'],
    heat: ['네, 데워 주세요', 'Same pattern as in the taxi: verb + 아/어 주세요.'],
    offer: ['아, 정말요? 감사합니다!', '"Oh, really? Thank you!" You\'ll also see 1+1 and 2+1 on shelf labels.'],
    bag: ['아니요, 봉투는 괜찮아요', 'Shops usually charge a little for a bag, so they ask first.'],
    pay: ['천오백 원이요?', 'Repeat the price with 이요? to check that you heard it right.'],
    nocard: ['잠깐만요', '"Just a moment." It buys you time while you look for another card.'],
    receipt: ['영수증은 버려 주세요', '"Please throw the receipt away."'],
  };
  return { newOrder, nextState, line, answer, HINTS, TIPS, ITEMS, found };
})();
if (typeof module !== 'undefined') module.exports = STORE;
