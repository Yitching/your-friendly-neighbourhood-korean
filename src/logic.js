// Café conversation logic: no DOM here, so it can be tested on its own.
const norm = s => s.toLowerCase().replace(/[.,!?~…·"']/g, ' ').replace(/\S+(\s거)?\s*말고/g, ' ').trim();

function parse(text) {
  const raw = norm(text), t = raw.replace(/\s+/g, ''), has = r => r.test(t), p = {};
  if (has(/아메리카노|아메리까노|americano|아아|뜨아|따아/)) p.drink = 'am';
  else if (has(/라떼|라테|latte/)) p.drink = 'la';
  else if (has(/커피|주스|모카|에스프레소|녹차|홍차|초코|스무디|coffee/)) p.other = true;
  if (has(/따뜻|따듯|뜨거|핫|hot|뜨아|따아/)) p.temp = 'hot';
  else if (has(/아이스|차가운|시원한|ice|아아/)) p.temp = 'ice';
  if (has(/작은|작게|스몰|small|톨|레귤러/)) p.size = 'S';
  else if (has(/큰|라지|large|크게/)) p.size = 'L';
  if (has(/가져|가지고[가갈]|나가서|포장|테이크|들고|takeout|togo/)) p.place = 'go';
  else if (has(/먹고|마시고|드시고|여기서|매장|forhere/)) p.place = 'here';
  const q = t.match(/(한|두|세|네|[1-4])(잔|개)/);
  if (q) p.qty = { 한: 1, 두: 2, 세: 3, 네: 4 }[q[1]] || +q[1];
  p.yes = !/^네(잔|개)/.test(t) && /^(네|예|응|넵|좋아|그래|알겠|오케이|오케|문제없|상관없|yes|ok)/.test(t);
  p.no = /^(아니|노$|no$|nothanks|필요없|됐어요|됐습니다|안(주셔|해)도)/.test(t);
  p.fine = has(/괜찮/);
  p.wait = has(/기다릴|기다려/);
  p.pay = has(/카드|현금|페이|여기요|여기있|계산|card|cash/);
  p.leave = has(/취소|다음에|안녕히|안마실|안할/);
  p.meaning = has(/무슨뜻|뜻이|영어로/);
  p.rescue = p.meaning || has(/천천히|다시|한번더|못알아|못들|뭐라고|모르겠|이해/);
  p.casual = !/(요|니다|니까|세요|네|예)$/.test(t) && /(줘|줄래|할게|갈게|갈래|먹을래|응|아니|좋아)$/.test(t);
  return p;
}

const D = ['', '일', '이', '삼', '사', '오', '육', '칠', '팔', '구'];
function won(n) {
  let out = '';
  for (const [v, u] of [[10000, '만'], [1000, '천'], [100, '백']]) {
    const d = Math.floor(n / v); n %= v;
    if (d) out += (d === 1 ? '' : D[d]) + u;
  }
  return out + ' 원';
}
const price = o => ((o.drink === 'la' || o.drink === 'ch' ? 5000 : 4500) + (o.size === 'L' ? 500 : 0)) * (o.qty || 1);

const newOrder = twist => ({ twist, qty: 1 });

function nextState(o) {
  if (o.left) return 'end';
  for (const k of ['drink', 'temp', 'size', 'place']) if (!o[k]) return k;
  if (!o.twistDone) {
    if (o.twist === 'ice' && o.temp === 'ice') return 'ice';
    if (o.twist === 'small' && o.size === 'S') return 'small';
    return 'wait';
  }
  return !o.paid ? 'pay' : !o.receipt ? 'receipt' : 'end';
}

function line(o, st) {
  return {
    drink: o.other ? ['저희는 아메리카노랑 라떼만 있어요. 어떤 걸로 드릴까요?', 'We only have americanos and lattes. Which would you like?']
      : o.temp || o.size || o.place ? ['네, 어떤 음료로 드릴까요?', 'Sure, which drink would you like?']
      : ['어서 오세요. 주문하시겠어요?', 'Welcome! Ready to order?'],
    temp: ['따뜻한 걸로 드릴까요, 차가운 걸로 드릴까요?', 'Would you like it hot or cold?'],
    size: ['사이즈는 어떻게 해 드릴까요?', 'What size would you like?'],
    place: ['드시고 가세요?', 'Is that for here?'],
    ice: o.nudge ? ['따뜻한 걸로 드릴까요?', 'Shall I make it a hot one?'] : ['죄송한데, 지금 얼음이 다 떨어졌어요. 어떻게 할까요?', "Sorry, we've run out of ice. What shall we do?"],
    small: ['죄송한데, 작은 컵이 다 떨어졌어요. 큰 걸로 괜찮으세요?', "Sorry, we're out of small cups. Is a large okay?"],
    wait: ['지금 주문이 많아서 십 분 정도 걸려요. 괜찮으세요?', "We're busy, so it'll take about ten minutes. Is that okay?"],
    pay: [`네, ${won(price(o))}입니다.`, `Okay, that's ${price(o).toLocaleString('en')} won.`],
    receipt: ['영수증 드릴까요?', 'Would you like the receipt?'],
    end: o.left ? ['네, 다음에 또 오세요!', 'No problem, come again!'] : o.place === 'go' ? ['맛있게 드세요. 안녕히 가세요!', 'Enjoy it. Goodbye!'] : ['맛있게 드세요!', 'Enjoy!'],
  }[st];
}

// Returns {ok, o, rescue, meaning, casual}. `o` is a new order object.
function answer(order, st, text) {
  const p = parse(text), o = { ...order }; let ok = false;
  const r = { casual: p.casual };
  if (p.rescue) return { ...r, ok: true, rescue: true, meaning: p.meaning, o: order };
  if (p.leave) { o.left = true; return { ...r, ok: true, o }; }
  delete o.other;
  if (!o.paid) {
    if (p.drink) { o.drink = p.drink; ok = true; }
    if (p.temp && !(o.twistDone && o.twist === 'ice')) { if (!(st === 'ice' && p.temp === 'ice')) { o.temp = p.temp; ok = true; } }
    if (p.size && !(o.twistDone && o.twist === 'small')) { if (!(st === 'small' && p.size === 'S')) { o.size = p.size; ok = true; } }
    if (p.place) { o.place = p.place; ok = true; }
    if (p.qty) { o.qty = p.qty; if (o.drink) ok = true; }
  }
  if (st === 'drink' && !p.drink && p.other) { o.other = true; ok = true; }
  if (st === 'place' && !p.place) { if (p.yes) { o.place = 'here'; ok = true; } else if (p.no) { o.place = 'go'; ok = true; } }
  if (st === 'ice') {
    if (o.temp === 'hot' || (o.nudge && p.yes)) { o.temp = 'hot'; o.twistDone = true; ok = true; }
    else if (o.nudge && (p.no || p.fine)) { o.left = true; ok = true; }
    else if (p.yes || p.no || p.fine) { o.nudge = true; ok = true; }
  }
  if (st === 'small') {
    if (o.size === 'L' || ((p.yes || p.fine) && !p.no)) { o.size = 'L'; o.twistDone = true; ok = true; }
    else if (p.no) { o.left = true; ok = true; }
  }
  if (st === 'wait') {
    if ((p.yes || p.fine || p.wait) && !p.no) { o.twistDone = true; ok = true; }
    else if (p.no) { o.left = true; ok = true; }
  }
  if (st === 'pay' && (p.pay || p.yes)) { o.paid = true; ok = true; }
  if (st === 'receipt' && (p.yes || p.no || p.fine || /주세요|버려|필요/.test(text))) { o.receipt = true; ok = true; }
  return { ...r, ok, o };
}

const HINTS = {
  drink: [['아이스 아메리카노 한 잔 주세요', 'One iced americano, please'], ['따뜻한 라떼 한 잔 주세요', 'One hot latte, please']],
  temp: [['차가운 걸로 주세요', 'A cold one, please'], ['따뜻한 걸로 주세요', 'A hot one, please']],
  size: [['작은 걸로 주세요', 'A small one, please'], ['큰 걸로 주세요', 'A large one, please']],
  place: [['아니요, 가져갈게요', "No, I'll take it away"], ['네, 먹고 갈게요', "Yes, I'll have it here"]],
  ice: [['그럼 따뜻한 걸로 주세요', 'Then a hot one, please'], ['다음에 올게요', "I'll come another time"]],
  small: [['네, 큰 걸로 주세요', 'Yes, a large one, please'], ['다음에 올게요', "I'll come another time"]],
  wait: [['네, 괜찮아요', "Yes, that's fine"], ['다음에 올게요', "I'll come another time"]],
  pay: [['카드로 할게요', "I'll pay by card"], ['여기요', 'Here you go']],
  receipt: [['네, 주세요', 'Yes, please'], ['아니요, 괜찮아요', "No, I'm fine"]],
};
const TIPS = {
  drink: ['아아 한 잔 주세요', 'Everyday shorthand: 아아 is short for 아이스 아메리카노.'],
  temp: ['아이스로 주세요', 'The shortest natural way to ask for it iced.'],
  size: ['작은 걸로 주세요', '걸로 주세요 works for size, temperature, colour and more.'],
  place: ['포장이요', 'Short and very common for takeaway. For here, say 먹고 갈게요.'],
  ice: ['그럼 따뜻한 걸로 주세요', '그럼 ("in that case") makes a change of plan sound smooth.'],
  small: ['네, 큰 걸로 주세요', 'Repeating the choice confirms you both mean the same thing.'],
  wait: ['네, 기다릴게요', '"Sure, I\'ll wait." Warmer than a plain yes.'],
  pay: ['카드로 할게요', 'Or hand the card over and say 여기요.'],
  receipt: ['버려 주세요', '"Please throw it away." A very common answer.'],
};
const CAFE = { newOrder, nextState, line, answer, HINTS, TIPS };
if (typeof module !== 'undefined') module.exports = { parse, won, price, newOrder, nextState, line, answer, HINTS, CAFE };
