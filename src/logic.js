// Café conversation logic: no DOM here, so it can be tested on its own.
const norm = s => s.toLowerCase().replace(/[.,!?~…·"']/g, ' ').replace(/\S+(\s거)?\s*말고/g, ' ').trim();

function parse(text) {
  const raw = norm(text), t = raw.replace(/\s+/g, ''), has = r => r.test(t), p = {};
  if (has(/아메리카노|아메리까노|americano|아아|뜨아|따아/)) p.drink = 'am';
  else if (has(/라떼|라테|latte/)) p.drink = 'la';
  else if (has(/커피|주스|모카|에스프레소|녹차|홍차|초코|스무디|coffee/)) p.other = true;
  if (has(/따뜻|따듯|뜨거|뜨겁(?!지)|핫|hot|뜨아|따아/)) p.temp = 'hot';
  else if (has(/아이스|차가운|차갑(?!지)|시원[한하](?!지)|(^|[^반])찬(거|걸|것|음료)|얼음(을|은|도)?(좀|많이|조금|가득)?(넣어|주세요|있)|ice|아아/)) p.temp = 'ice';
  if (has(/작은|작게|스몰|small|톨|레귤러/)) p.size = 'S';
  else if (has(/큰|라지|large|크게/)) p.size = 'L';
  if (has(/가져|(가지|갖)고[가갈나]|나가서|포장|테이크|들고|(^|[^비])싸(주|서|가|갈)|takeout|togo/)) p.place = 'go';
  else if (has(/먹고|마시고|드시고|여기서|매장|안에서|앉아서|있다갈|forhere/)) p.place = 'here';
  const q = t.match(/(한|두|세|네|[1-4])(잔|개)/);
  if (q) p.qty = { 한: 1, 두: 2, 세: 3, 네: 4 }[q[1]] || +q[1];
  p.yes = !/^네(잔|개|명(?!동)|시(?!간|장|작|원|청|킬|켰))/.test(t) && /^(네|예(?!뻐|쁘|쁜)|응|넵|좋아|그래|그럼요|그럼$|물론|당연|맞아|알겠|오케이|오케|문제없|상관없|yes|ok)/.test(t);
  p.no = /^(아니|아뇨|아녀|노$|no$|nothanks|필요없|됐어요|됐습니다|안(주셔|해)도)/.test(t);
  p.fine = has(/괜찮/);
  p.wait = has(/기다릴|기다려/) && !has(/얼마나|못기다|안기다/);
  p.pay = has(/카드|현금|페이|여기요|여기있|계산|card|cash/);
  p.leave = has(/취소|다음에|안녕히|안마실|안할/);
  p.meaning = has(/무슨뜻|뜻이|영어로/);
  p.rescue = p.meaning || has(/천천히|다시(?!왔|오|가고|갈|만나|봐)|한번더|못알아|못들|뭐라고|모르겠|이해/);
  p.casual = !/(요|니다|니까|세요|네|예)$/.test(t) && /(줘|줄래|할게|갈게|갈래|먹을래|응|아니|좋아)$/.test(t);
  return p;
}

const D = ['', '일', '이', '삼', '사', '오', '육', '칠', '팔', '구'];
function won(n) {
  let out = '';
  for (const [v, u] of [[10000, '만'], [1000, '천'], [100, '백']]) {
    const d = Math.floor(n / v); n %= v;
    if (d) out += (d === 1 ? '' : D[d]) + u + (v === 10000 && n ? ' ' : '');
  }
  return out + ' 원';
}
const price = o => ((o.drink === 'la' || o.drink === 'ch' ? 5000 : 4500) + (o.size === 'L' ? 500 : 0)) * (o.qty || 1);

// The formal ending and a hesitant start, turned into the everyday sentence: 없습니다 → 없어요, "음, 네" → 네.
// Used only when an answer wasn't understood as it was said.
function everyday(text) {
  const V = i => ({ 20: 6, 13: 14, 8: 9, 18: 4 }[i] ?? i), at = c => c.charCodeAt(0) - 0xAC00, put = (n, v, f) => String.fromCharCode(0xAC00 + (n / 588 | 0) * 588 + v * 28 + f);
  return text.replace(/^\s*((음+|어+|아+|저기요?|저|그|죄송하지만|죄송한데요?|죄송해요|미안해요|미안하지만)[\s,.!~…]+)+(?=\S)/, '')
    .replace(/([가-힣])겠습니다/g, (x, c) => /[알르먹]/.test(c) ? c + '겠어요' : at(c) % 28 ? c + '을게요' : String.fromCharCode(c.charCodeAt(0) + 8) + '게요')
    .replace(/주십시오/g, '주세요').replace(/십시오/g, '세요').replace(/좋습니/g, '좋아요').replace(/많습니/g, '많아요').replace(/같습니/g, '같아요').replace(/찮습니/g, '찮아요')
    .replace(/([가-힣])습니/g, (x, c) => at(c) % 28 === 17 ? put(at(c), at(c) % 588 / 28 | 0, 0) + '워요' : c + '어요').replace(/입니(?=[다까])/g, '이에요').replace(/합니(?=[다까])/g, '해요')
    .replace(/([가-힣])니(?=[다까])/g, (x, c) => at(c) % 28 === 17 ? put(at(c), V(at(c) % 588 / 28 | 0), 0) + '요' : x).replace(/요[다까]/g, '요').trim();
}
const LANDS = /싱가포르|싱가폴|말레이시아|인도|태국|베트남|필리핀|중국|대만|타이완|홍콩|마카오|일본|몽골|호주|뉴질랜드|미국|캐나다|멕시코|브라질|아르헨티나|칠레|페루|콜롬비아|영국|스코틀랜드|아일랜드|프랑스|독일|스페인|포르투갈|이탈리아|그리스|네덜란드|벨기에|스위스|오스트리아|체코|헝가리|루마니아|크로아티아|스웨덴|노르웨이|덴마크|핀란드|폴란드|러시아|우크라이나|카자흐스탄|우즈베키스탄|터키|튀르키예|이집트|모로코|남아공|남아프리카|케냐|나이지리아|가나|에티오피아|사우디|두바이|이란|이스라엘|미얀마|캄보디아|라오스|브루나이|네팔|스리랑카|파키스탄|방글라데시/;
// Short answers for "how long?" and "just a moment", which people ask everywhere.
const TEN = ['십 분 정도 걸려요.', 'About ten minutes.'], BROWSE = ['네, 천천히 보세요.', 'Okay, take your time looking.'], HOLD = ['네, 천천히 하세요.', 'Okay, take your time.'];
const NOTIME = /못기다|안기다|시간(이|은)?없|바빠|바쁘|급해/, HOWLONG = /얼마나|몇분|오래(걸|기다)/, MOMENT = /(잠깐|잠시)(만|요|$)|아직(안|못)?(정|골|고르|생각)|고르고있|생각(좀)?(해|하)/;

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
    ice: o.nudge ? ['따뜻한 걸로 드릴까요?', 'Shall I make it a hot one?'] : ['죄송한데, 지금 얼음이 다 떨어졌어요. 어떻게 해 드릴까요?', "Sorry, we've run out of ice. What would you like to do?"],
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
  const t = text.replace(/[\s.,!?~]/g, '');
  if (st === 'wait' && HOWLONG.test(t)) return { ...r, ok: true, sure: true, o: order, reply: TEN };
  if (st === 'wait' && NOTIME.test(t)) return { ...r, ok: true, sure: true, o: { ...o, left: true } };
  if (st === 'drink' && !p.drink && MOMENT.test(t)) return { ...r, ok: true, sure: true, o: order, reply: BROWSE };
  if ((st === 'ice' || st === 'temp') && /얼음(은|을)?(없이|빼|안넣|없어도)/.test(t)) return { ...r, ok: true, sure: true, o: { ...o, temp: 'ice', twistDone: st === 'ice' || o.twistDone }, reply: ['네, 그렇게 해 드릴게요.', "Sure, I'll do it that way."] };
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
  if (st === 'receipt' && (p.yes || p.no || p.fine || /주세요|버려|필요|없어/.test(text))) { o.receipt = true; ok = true; }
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
if (typeof module !== 'undefined') module.exports = { parse, everyday, LANDS, TEN, BROWSE, HOLD, HOWLONG, NOTIME, MOMENT, won, price, newOrder, nextState, line, answer, HINTS, CAFE };
