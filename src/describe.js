// Describing what you want at the café, in the taxi and in the store: "something without milk", "somewhere good for shopping",
// "I'm thirsty". It wraps each place's own logic, which still handles everything it already knew. No page code here.
const DESCRIBE = (() => {
  const S = typeof STORE === 'undefined' ? require('./store.js') : STORE, T = typeof TAXI === 'undefined' ? require('./taxi.js') : TAXI, L = typeof won === 'undefined' ? require('./logic.js') : { won, parse };
  const flat = s => s.replace(/[\s.,!?~]/g, ''), REQUEST = /주세요|줘|할게|주문|시킬|살게|부탁/;
  const YES = /^(네|예|응|좋|그래|오케이)|그거|그걸로|그럼|주세요|할게|거기로|가요$|갈게|괜찮아요/, OTHER = /다른|말고/, NO = /^(아니|아뇨|싫|별로)|안좋아/;

  // ---- café ----
  const CUPS = {
    am: ['아메리카노 주세요', ['그럼 아메리카노는 어떠세요? 안 달아요.', "Then how about an americano? It isn't sweet."]],
    clear: ['아메리카노 주세요', ['그럼 아메리카노는 어떠세요? 우유가 안 들어가요.', "Then how about an americano? There's no milk in it."]],
    cold: ['아이스 아메리카노 주세요', ['그럼 시원한 아메리카노는 어떠세요?', 'Then how about a cold americano?']],
    la: ['라떼 주세요', ['그럼 라떼는 어떠세요? 우유가 들어가서 부드러워요.', "Then how about a latte? It has milk in it, so it's smooth."]],
    warm: ['따뜻한 라떼 주세요', ['그럼 따뜻한 라떼는 어떠세요?', 'Then how about a hot latte?']],
    ch: ['초코라떼 주세요', ['그럼 초코라떼는 어떠세요? 커피가 안 들어가요.', "Then how about a chocolate latte? There's no coffee in it."]],
    sweet: ['초코라떼 주세요', ['그럼 초코라떼는 어떠세요? 달고 맛있어요.', "Then how about a chocolate latte? It's sweet and tasty."]],
  };
  const C = {
    // what was described, what to suggest
    want: [
      [/우유(가|를|은|는)?(못|안|없|빼|싫|말고)|우유알레르기|유당|비건|채식/, ['clear']],
      [/(커피|카페인)(를|을|가|이|은|는)?(못|안|없|싫|말고)|커피아닌/, ['ch']],
      [/안단|안달|덜단|달지않|단(거|것|건|걸)?(은|는|를)?(못|싫|말고)/, ['am', 'la']],
      [/안쓴|안쓰|쓰지않|덜쓴|쓴(거|것|건)?(은|는)?(못|싫|말고)|부드러운|우유(가|를)?(들어간|있는|많)|연한/, ['la', 'sweet']],
      [/^(제일|좀|아주|뭔가)?(단|달콤한|달달한)|(^|[^안])(단거|단것|단음료|단걸|달콤|달달)/, ['sweet']],
      [/진한|쓴|강한|졸려|피곤/, ['am', 'la']], [/목말라|목이말라|더워|덥/, ['cold']], [/추워|춥|감기/, ['warm']],
      [/녹차|홍차|주스|스무디|에이드|차있|차주/, ['ch'], 'none'],
      [/추천|맛있|인기|유명|아무거나|뭐가좋|다른거|다른음료|메뉴/, ['la', 'sweet', 'am']],
    ],
    // facts: americano, latte, chocolate latte
    ask: [
      [/달아요|단가요|달죠|단거예요/, { am: ['아니요, 안 달아요. 좀 써요.', "No, it isn't sweet. It's a bit bitter."], la: ['아니요, 안 달아요.', "No, it isn't sweet."], ch: ['네, 달아요.', 'Yes, it is sweet.'] }],
      [/써요\?|써요$|쓴가요/, { am: ['네, 좀 써요.', 'Yes, a little bitter.'], la: ['아니요, 부드러워요.', "No, it's smooth."], ch: ['아니요, 달아요.', "No, it's sweet."] }],
      [/우유(가|도)?(들어|있)/, { am: ['아니요, 우유는 안 들어가요.', "No, there's no milk in it."], la: ['네, 우유가 들어가요.', "Yes, there's milk in it."], ch: ['네, 우유가 들어가요.', "Yes, there's milk in it."] }],
      [/(커피|카페인)(가|이|도)?(들어|있)/, { am: ['네, 커피예요.', "Yes, it's coffee."], la: ['네, 커피예요.', "Yes, it's coffee."], ch: ['아니요, 커피는 안 들어가요.', "No, there's no coffee in it."] }],
      [/얼마(?!나(걸|기다|오래|더))/, { am: ['작은 건 사천오백 원이에요.', 'The small one is 4,500 won.'], la: ['작은 건 오천 원이에요.', 'The small one is 5,000 won.'], ch: ['작은 건 오천 원이에요.', 'The small one is 5,000 won.'] }],
    ],
    // extra wishes, at any point before the end. The last item is what to order instead of a bare wish.
    also: [
      [/디카페인/, ['네, 디카페인으로 해 드릴게요.', "Okay, I'll make it decaf."]], [/두유/, ['네, 두유로 바꿔 드릴게요.', "Okay, I'll use soy milk."]], [/오트|귀리/, ['네, 오트 우유로 바꿔 드릴게요.', "Okay, I'll use oat milk."]],
      [/텀블러|제컵/, ['네, 여기에 담아 드릴게요.', "Sure, I'll put it in this."]], [/빨대/, ['빨대는 저기 있어요.', 'Straws are over there.']], [/캐리어|나눠담|따로담/, ['네, 캐리어에 담아 드릴게요.', "Okay, I'll put them in a carrier."]],
      [/미지근|뜨겁지않|안뜨겁|덜뜨겁/, ['네, 너무 뜨겁지 않게 해 드릴게요.', "Okay, I'll make sure it's not too hot."], '따뜻한 거'],
      [/와이파이|비밀번호/, ['비밀번호는 영수증에 있어요.', 'The password is on the receipt.']], [/화장실/, ['화장실은 저기 있어요.', 'The toilet is over there.']],
      [/케이크|빵|쿠키|배고파|먹을거|먹을것/, ['죄송해요, 음료만 있어요.', 'Sorry, we only have drinks.']],
      [/중간|미디엄|보통사이즈|medium/i, ['작은 거하고 큰 거만 있어요.', 'We only have small and large.']],
    ],
  };
  const NONE = ['죄송해요, 그건 없어요.', "Sorry, we don't have that."];
  const cups = t => /초코|초콜릿/.test(t) ? 'ch' : /아메리카노|아아|뜨아/.test(t) ? 'am' : /라떼|라테/.test(t) ? 'la' : '';

  // ---- taxi ----
  const RIDES = {
    명동: [['그럼 명동은 어떠세요? 쇼핑하기 좋아요.', "Then how about Myeongdong? It's good for shopping."]], 홍대: [['그럼 홍대는 어떠세요? 젊은 사람이 많아요.', 'Then how about Hongdae? There are lots of young people.']],
    강남: [['그럼 강남은 어떠세요? 맛있는 식당이 많아요.', 'Then how about Gangnam? There are lots of good restaurants.']], 서울역: [['그럼 서울역으로 갈까요? 거기에서 기차를 탈 수 있어요.', 'Then shall we go to Seoul Station? You can take a train there.']],
    air: [['서울역에서 공항 기차를 탈 수 있어요. 서울역으로 갈까요?', 'You can take the airport train from Seoul Station. Shall we go there?'], '서울역'], tower: [['남산은 명동에서 가까워요. 명동으로 갈까요?', 'Namsan is close to Myeongdong. Shall we go to Myeongdong?'], '명동'],
    note: [['아, 여기는 명동이네요. 명동으로 갈까요?', "Ah, this is in Myeongdong. Shall we go to Myeongdong?"], '명동'],
  };
  const R = {
    want: [
      [/공항|비행기/, ['air']], [/남산|타워|야경/, ['tower']], [/기차|케이티엑스|ktx|부산|대전|경주/i, ['서울역']], [/쇼핑|화장품|백화점|옷|선물|기념품/, ['명동']], [/클럽|음악|노래|놀|젊은|공연|술|버스킹/, ['홍대', '강남']],
      [/맛집|맛있|먹|배고|식당|회사|비싼/, ['강남', '명동']], [/주소|지도|(^|[^가-힣])여기로|^여기(로|까지|요|에|좀|가)|이쪽으로/, ['note']], [/추천|유명|재미있|재밌|아무데|구경|예쁜|좋은데|좋은곳|다른데|관광/, ['홍대', '명동', '강남']],
    ],
    // [test, reply, which questions it can answer, what it settles]
    also: [
      [/추워|춥|에어컨(을|은)?(좀)?꺼/, ['네, 에어컨을 끌게요.', "Okay, I'll turn off the air conditioning."]], [/더워|덥|에어컨/, ['네, 바로 틀게요.', "Okay, I'll turn it on now."]],
      [/창문(을|은)?(좀)?닫/, ['네, 창문을 닫을게요.', "Okay, I'll close the window."]], [/창문/, ['네, 창문을 열게요.', "Okay, I'll open the window."]],
      [/(음악|노래|라디오|소리)(을|를|가|는)?(좀)?(꺼|줄여|작게|너무|시끄)|시끄러|조용히/, ['네, 소리를 줄일게요.', "Okay, I'll turn the sound down."]], [/음악|노래|라디오/, ['네, 음악을 틀게요.', "Okay, I'll put some music on."], ['exit', 'from', 'first', 'detour', 'stop']],
      [/멀미|속이(좀)?안좋|토할|어지러/, ['네, 천천히 갈게요.', "Okay, I'll go slowly."]], [/트렁크|짐(이|을)|가방/, ['네, 트렁크를 열어 드릴게요.', "Okay, I'll open the boot for you."]],
      [/얼마나걸|몇분|오래걸|멀어요|먼가요/, ['십오 분 정도 걸려요.', 'It takes about fifteen minutes.']],
      [/어디가(제일)?(좋|재미|재밌|맛있)|추천/, ['명동하고 홍대가 재미있어요.', 'Myeongdong and Hongdae are fun.'], ['exit', 'from', 'first', 'stop']],
      [/빠른길|지름길|안막히는/, ['네, 빠른 길로 갈게요.', "Okay, I'll take the quick way."]],
      [/엘리베이터|에스컬레이터|계단/, ['네, 엘리베이터가 있는 출구로 갈게요.', "Okay, I'll go to the exit with a lift."], ['exit'], { exit: 'any' }], [/가까운|제일큰|사람(이)?(적|없|많)|(쪽|근처|앞)(으로|에|이요|요|$)/, ['네, 그쪽으로 갈게요.', "Okay, I'll head that way."], ['exit'], { exit: 'any' }],
      [/(조금|좀|더|쭉|계속)(만)?(더)?(가|직진)/, ['네, 조금 더 갈게요.', "Okay, I'll go a little further."], ['stop']],
      [/안전한|안복잡|조용한|편한|넓은/, ['네, 안전한 곳에서 세워 드릴게요.', "Okay, I'll stop somewhere safe."], ['stop'], { stop: true }],
      [/지나|신호등|횡단보도|건물|골목|오른쪽|왼쪽|건너편|맞은편|정류장|호텔|편의점|카페|은행|약국/, ['네, 거기에서 세워 드릴게요.', "Okay, I'll stop there."], ['stop'], { stop: true }],
    ],
  };
  const fare = k => [`${k}까지 ${L.won(T.PLACES[k])} 정도예요.`, `It's about ${T.PLACES[k].toLocaleString('en')} won to ${{ 서울역: 'Seoul Station', 명동: 'Myeongdong', 홍대: 'Hongdae', 강남: 'Gangnam' }[k]}.`];
  const HOTEL = ['호텔이 어디에 있어요?', 'Where is your hotel?'];

  // ---- store ----
  const topic = k => S.ITEMS[k][1], name = k => S.ITEMS[k][2], itemOffer = k => [`그럼 ${topic(k)} 어떠세요?`, `Then how about ${name(k)}?`], itemPrice = k => [`${topic(k)} ${L.won(S.ITEMS[k][0])}이에요.`, `${name(k).replace(/^an? /, 'The ').replace(/^[a-z]/, c => c.toUpperCase())} ${k === '과자' ? 'are' : 'is'} ${S.ITEMS[k][0].toLocaleString('en')} won.`];
  const M = {
    want: [
      [/(커피|카페인)(를|을|가|이)?(못|안|없|싫|말고)/, ['물', '우유']], [/우유(를|을|가|이)?(못|안|없|싫|말고)/, ['물', '커피']],
      [/안매운|안맵|덜매운|맵지않|매운(거|것|음식)?(은|는|을)?(못|싫|말고|빼)/, ['김밥', '과자']], [/매운|매콤/, ['라면']],
      [/고기(가|를|는|은)?(못|안|없|빼|싫)|채식|비건/, ['과자']],
      [/비가|비와|비오|젖/, ['우산']], [/배터리|충전|휴대폰|핸드폰|폰이/, ['충전기']],
      [/졸려|피곤|잠(?!깐|시)|카페인/, ['커피']], [/제일싼|가장싼|싼거|싼것|안비싼/, ['물'], 'cheap'],
      [/목말라|목이말라|(시원한|차가운|찬)(거|것|음료)|마실|음료|더워/, ['물', '우유', '커피']], [/추워|(따뜻한|뜨거운)(거|것|음식)|국물|(^|[^가-힣])면|^면/, ['라면']],
      [/간식|단거|단것|달콤|달달|초콜릿|초코|심심|영화|과일/, ['과자']], [/아침/, ['우유', '김밥']],
      [/배고|먹을|식사|점심|저녁|밥|간단/, ['김밥', '라면', '과자']], [/추천|맛있|인기|유명|아무거나|뭐가좋|다른거|다른것/, ['라면', '과자', '김밥', '커피']],
    ],
    // a thing with a description: "ramyeon that isn't spicy"
    kind: [
      [/안매운|안맵|덜매운|맵지않/, ['네, 안 매운 것도 저기 있어요.', "Yes, there are ones that aren't spicy over there too."], ['라면', '과자', '김밥', '삼각김밥']], [/매운|매콤/, ['네, 매운 건 저기 있어요.', 'Yes, the spicy ones are over there.'], ['라면', '과자', '김밥', '삼각김밥']],
      [/고기(가|는|를)?(없|안|빼)/, ['네, 고기 없는 것도 있어요.', "Yes, there are ones without meat too."], ['라면', '김밥', '삼각김밥']],
      [/안단|달지않|덜단|무설탕/, ['네, 안 단 건 왼쪽에 있어요.', "Yes, the ones that aren't sweet are on the left."], ['커피', '과자', '우유']], [/(^|[^안])(단|달콤한|달달한)(커피|과자|우유|거)/, ['네, 단 건 오른쪽에 있어요.', 'Yes, the sweet ones are on the right.'], ['커피', '과자', '우유']],
      [/따뜻한|뜨거운/, ['네, 따뜻한 건 여기 있어요.', 'Yes, the warm ones are right here.'], ['커피', '우유']], [/시원한|차가운|아이스/, ['네, 시원한 건 냉장고에 있어요.', 'Yes, the cold ones are in the fridge.'], ['커피', '우유', '물']],
      [/큰/, ['네, 큰 건 아래에 있어요.', 'Yes, the big ones are at the bottom.']], [/작은/, ['네, 작은 건 위에 있어요.', 'Yes, the small ones are at the top.']],
      [/싼/, ['네, 싼 것도 있어요.', 'Yes, there are cheap ones too.']], [/아이폰|삼성|갤럭시|타입/, ['네, 그 휴대폰 충전기도 있어요.', 'Yes, we have chargers for that phone too.'], ['충전기']],
    ],
    also: [
      [/뜨거운물/, ['뜨거운 물은 저기 있어요.', 'Hot water is over there.']], [/젓가락|숟가락|빨대|휴지/, ['네, 여기 있어요!', 'Here you are!']], [/화장실/, ['화장실은 밖에 있어요.', 'The toilet is outside.']],
      [/(현금|돈)(을|를)?(좀)?(찾|뽑)|인출기|atm/i, ['현금 인출기는 저기 있어요.', 'The cash machine is over there.']], [/교통카드|티머니/, ['교통카드는 여기에서 살 수 있어요.', 'You can buy a transit card here.']],
      [/(^|[^가-힣])약|^약|감기약|두통|머리가아|배가아/, ['죄송해요, 약은 약국에 있어요.', "Sorry, you'd find medicine at a pharmacy."]],
    ],
  };
  const SPICY = ['매운 것도 있고 안 매운 것도 있어요.', "There are spicy ones and ones that aren't."], MILD = ['안 매워요.', "It isn't spicy."];
  const CHEAP = ['물이 제일 싸요. 물은 어떠세요?', 'Water is the cheapest. How about water?'];

  const PLACE = {
    cafe: { at: ['drink'], again: ['네, 어떤 음료로 드릴까요?', 'Sure, which drink would you like?'], what: x => cups(CUPS[x] ? CUPS[x][0] : x) || x, d: C, offer: k => CUPS[k][1], text: k => CUPS[k] ? CUPS[k][0] : '', hints: [['네, 그걸로 주세요', "Yes, I'll have that"], ['다른 거 있어요?', 'Do you have anything else?']],
      say: { drink: [['단 거 주세요', 'Something sweet, please'], ['커피 못 마셔요', "I can't drink coffee"], ['안 단 거 있어요?', "Do you have something that isn't sweet?"], ['우유 안 들어간 거 주세요', 'Something without milk, please'], ['추천해 주세요', 'What do you recommend?']] } },
    taxi: { at: ['dest'], again: ['그럼 어디로 갈까요?', 'So where shall we go?'], what: x => RIDES[x] && RIDES[x][1] || x, d: R, offer: k => RIDES[k][0], text: k => (RIDES[k][1] || k) + '으로 가 주세요', hints: [['네, 거기로 가 주세요', 'Yes, take me there, please'], ['다른 데 가고 싶어요', "I'd like to go somewhere else"]],
      say: { dest: [['쇼핑하고 싶어요', 'I want to go shopping'], ['기차 타고 싶어요', 'I want to take a train'], ['맛있는 거 먹고 싶어요', 'I want to eat something good'], ['재미있는 데로 가 주세요', 'Take me somewhere fun, please']], stop: [['횡단보도 지나서 세워 주세요', 'Please stop after the crossing'], ['조금 더 가 주세요', 'A little further, please']] } },
    store: { at: ['ask', 'more'], again: ['네, 뭐 찾으세요?', 'Sure, what are you looking for?'], what: x => x === 'cheap' ? '물' : x, d: M, offer: k => k === 'cheap' ? CHEAP : itemOffer(k), text: k => (k === 'cheap' ? '물' : k) + ' 주세요', hints: [['네, 그거 주세요', "Yes, I'll take that"], ['다른 거 있어요?', 'Do you have anything else?']],
      say: { ask: [['목말라요', "I'm thirsty"], ['안 매운 라면 있어요?', "Do you have ramyeon that isn't spicy?"], ['배고파요', "I'm hungry"], ['마실 거 있어요?', 'Do you have something to drink?'], ['비가 와요. 우산 있어요?', "It's raining. Do you have umbrellas?"]] } },
  };

  function wrap(k, talk) {
    const W = PLACE[k]; if (!W) return talk;
    const any = W.d.want[W.d.want.length - 1][1], first = W.at[0];
    const newOrder = (twist, plays = 0) => ({ ...talk.newOrder(twist, plays), ...(plays ? { seed: plays } : {}) });
    const line = (o, st) => o.offer && W.at.includes(st) ? W.offer(o.offer) : st === first && o.hi && !o.other ? W.again : talk.line(o, st);
    // Suggest something that hasn't been turned down yet, starting somewhere different each visit.
    // Only open requests move around: with a reason attached, the best fit goes first.
    const pick = (o, list) => { const no = [...(o.tried || []), ...(o.items || [])].map(W.what), l = list.filter(x => !no.includes(W.what(x))); return l[k === 'store' || list === any ? (o.seed || 0) % (l.length || 1) : 0]; };
    const named = t => k === 'cafe' ? cups(t) : k === 'taxi' ? Object.keys(T.PLACES).find(p => t.includes(p)) || '' : Object.keys(S.ITEMS).find(i => S.ITEMS[i][3].test(t)) || '';
    // The café's own logic only knows two drinks. A chocolate latte is ordered like a latte and then renamed.
    function base(o, st, text) {
      const ch = k === 'cafe' && !o.paid && /초코|초콜릿/.test(flat(text)) && !/케이크|쿠키|빵/.test(text), r = talk.answer(o, st, ch ? text.replace(/핫\s*(초코|초콜릿)/, '핫 라떼').replace(/(초코|초콜릿)\s*(라떼|라테|우유|음료)?/, '라떼') : text);
      return ch && r.o.drink === 'la' ? { ...r, o: { ...r.o, drink: 'ch' } } : r;
    }
    // Greet once: after the first exchange they ask again without the hello.
    const answer = (o, st, text) => { const x = reply(o, st, text); return st === first && x.ok && !x.rescue && !x.o[first === 'dest' ? 'dest' : 'drink'] && !x.o.items?.length && !x.o.left ? { ...x, o: { ...x.o, hi: true } } : x; };
    function reply(order, st, text) {
      const t = flat(text), p = L.parse(text), o = { ...order }, r = { casual: p.casual }, D = W.d, here = W.at.includes(st), has = x => x.test(t);
      delete o.offer; delete o.about;
      const last = order.offer || order.about, yes = (reply, x = o) => ({ ...r, ok: true, sure: true, o: x, reply }), bare = reply => yes(reply, here && last ? { ...o, about: last } : o);
      if (p.rescue || p.leave && !has(/안달|안단/)) return base(p.rescue ? order : o, st, text);
      const thing = named(t), without = t.replace(new RegExp(`[가-힣]*?(${k === 'taxi' ? '홍대|명동|강남|서울역' : '아메리카노|초코라떼|라떼|삼각김밥|김밥|라면|커피|우유|과자|우산|충전기|물'})(은|는|이|가|을|를)?말고(요)?`), '');
      let want = named(without); const wish = here && D.want.find(([x]) => x.test(t));
      const suggest = list => { const x = pick(o, list); return x ? yes(undefined, { ...o, offer: x }) : bare(k === 'taxi' ? undefined : NONE); };
      const asked = here && last && !thing && has(/얼마|달아요|써요$|들어가요|들어있어요|매워요/) && !has(REQUEST); if (asked) want = W.what(last);
      // A yes or no to the last suggestion, or to the thing just asked about.
      if (here && last && !thing && !asked) {
        if (has(OTHER) || order.offer && has(NO) && !wish) { if (order.offer) o.tried = [...(o.tried || []), order.offer]; return has(OTHER) ? suggest(D.want[D.want.length - 1][1]) : { ...r, ok: true, sure: true, o }; }
        if (has(YES) && !wish && t.length < 14) { const x = base(o, st, W.text(last) + (k === 'cafe' ? ' ' + text.replace(/^(네|예)\s*/, '') : '')); return { ...x, sure: true, casual: p.casual }; }
      }
      // "Not that one": suggest something else, unless they also said what they want.
      if (here && thing && !want && t !== without) { o.tried = [...(o.tried || []), thing]; return suggest(wish ? wish[1] : any); }
      const cut = t !== without && want ? without : text;

      if (k === 'cafe') {
        const about = want || (st === 'drink' ? '' : o.drink), fact = !has(REQUEST) && !o.paid && about && D.ask.find(([x]) => x.test(t));
        if (fact && ['pay', 'receipt'].includes(st) && has(/얼마/)) return bare();
        if (fact) return yes(fact[1][about], st === 'drink' ? { ...o, about: about } : o);
        const also = st !== 'end' && D.also.find(([x]) => x.test(t));
        if (also) { const x = base(o, st, also[2] || text.replace(/두유|오트\s*우유/, '')); return x.ok && !x.o.other ? { ...x, sure: true, reply: also[1] } : bare(also[1]); }
        if (st === 'temp' && has(/더워|덥|목말라/)) return { ...base(o, st, '차가운 거'), sure: true };
        if (st === 'temp' && has(/추워|춥|감기/)) return { ...base(o, st, '따뜻한 거'), sure: true };
        if (wish && !want) { if (p.temp) o.temp = p.temp; if (p.size) o.size = p.size; if (p.place) o.place = p.place; const x = suggest(wish[1]); return wish[2] && x.o.offer ? { ...x, reply: NONE } : x; }
      }
      if (k === 'taxi' && !o.paid && st !== 'end') {
        const to = want || o.dest;
        if (has(/얼마(예|에|나나|쯤|정도|$)|요금|비싸/) && to && !['pay', 'cash', 'atm', 'receipt'].includes(st)) return bare(fare(to));
        const also = !['pay', 'cash', 'atm', 'receipt'].includes(st) && !want && D.also.find(y => (!y[2] || y[2].includes(st)) && y[0].test(t));
        if (also && !(st === 'dest' && wish) && !(st === 'exit' && has(/번/)) && !(st === 'exit' && has(/세워|내려|내릴/)) && !(st === 'uturn' && has(/여기|내릴/))) return yes(also[1], { ...o, ...(also[3] || {}) });
        if (here && !want && has(/호텔|숙소/)) return bare(HOTEL);
        if (wish && !want) return suggest(wish[1]);
      }
      if (k === 'store' && !o.paid) {
        const also = !(st === 'heat' || st === 'offer') && !(st === 'bag' && has(/봉투/)) && D.also.find(([x]) => x.test(t));
        if (also && !(want && !has(/뜨거운물/))) return bare(also[1]);
        if (here && want) {
          if (has(/얼마/)) return yes(itemPrice(want), { ...o, about: want });
          if (has(/매워요$|맵나요|매운가요/)) return yes(want === '라면' ? SPICY : MILD, { ...o, about: want });
          const cant = new RegExp(want + '(을|를|은|는|이|가)?(못|안(마|먹)|싫|알레르기)').test(t);
          if (cant) return suggest((wish ? wish[1] : any).filter(x => x !== want));
          const kind = D.kind.find(y => y[0].test(t) && (!y[2] || y[2].includes(want))), x = base(o, st, cut);
          return kind && x.o.items.length > o.items.length && !(x.o.twist === 'soldout' && want === '삼각김밥') ? { ...x, sure: true, reply: kind[1] } : t !== without ? { ...x, sure: true } : x;
        }
        if (wish && !want) return suggest(wish[2] === 'cheap' ? ['cheap'] : wish[1]);
      }
      return t !== without && want ? { ...base(o, st, cut), sure: true, casual: p.casual } : base(o, st, text);
    }
    // Once a place is familiar, one of the suggested answers is a description.
    function hints(o, st) {
      if (o.offer && W.at.includes(st)) return W.hints;
      const h = talk.hints ? talk.hints(o, st) : talk.HINTS[st], say = o.seed && W.say[st];
      return say ? [h[0], say[o.seed % say.length], ...h.slice(1)] : h;
    }
    return { ...talk, newOrder, line, answer, hints, xhints: [...W.hints, ...Object.values(W.say).flat()] };
  }
  // Everything new that is spoken: [place, Korean, English].
  const lines = [
    ...Object.values(CUPS).map(x => ['cafe', ...x[1]]), ...C.ask.flatMap(x => Object.values(x[1]).map(l => ['cafe', ...l])), ...C.also.map(x => ['cafe', ...x[1]]), ['cafe', ...NONE],
    ...Object.values(RIDES).map(x => ['taxi', ...x[0]]), ...R.also.map(x => ['taxi', ...x[1]]), ...Object.keys(T.PLACES).map(x => ['taxi', ...fare(x)]), ['taxi', ...HOTEL], ['taxi', ...PLACE.taxi.again],
    ...Object.keys(S.ITEMS).flatMap(x => [['store', ...itemOffer(x)], ['store', ...itemPrice(x)]]), ...M.kind.map(x => ['store', ...x[1]]), ...M.also.map(x => ['store', ...x[1]]), ['store', ...CHEAP], ['store', ...SPICY], ['store', ...MILD], ['store', ...NONE],
  ];
  return { wrap, lines, PLACE };
})();
if (typeof module !== 'undefined') module.exports = DESCRIBE;
