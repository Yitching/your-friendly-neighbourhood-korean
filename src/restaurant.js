// Restaurant conversation logic. Shares parse() and won() with the café in logic.js.
if (typeof require !== 'undefined') var { parse, won, TEN, BROWSE, HOWLONG, NOTIME, MOMENT } = require('./logic.js');
const FOOD = (() => {
  // name: [price, spicy, needs two portions, English]
  const DISHES = { 불고기: [15000, 0, 1, 'bulgogi'], 삼겹살: [15000, 0, 1, 'grilled pork belly'], 비빔밥: [9000, 0, 0, 'bibimbap'], 냉면: [9000, 0, 0, 'naengmyeon'], 된장찌개: [9000, 0, 0, 'soybean paste stew'], 김치찌개: [9000, 1, 0, 'kimchi stew'], 떡볶이: [6000, 1, 0, 'tteokbokki'] };
  const total = o => o.dishes.reduce((s, [k, q]) => s + DISHES[k][0] * q, 0);
  const newOrder = (twist, plays = 0) => ({ twist, dishes: [], ...(plays ? { seed: plays } : {}) });
  // ---- describing what you want: "beef that isn't spicy", "no onions", "I can't eat meat" ----
  const josa = (k, a, b) => k + ((k.charCodeAt(k.length - 1) - 0xAC00) % 28 ? a : b);
  const offerLine = k => [`그럼 ${josa(k, '은', '는')} 어떠세요? ${DISHES[k][1] ? '좀 매워요.' : '안 매워요.'}`, `Then how about ${DISHES[k][3]}? ${DISHES[k][1] ? "It's a bit spicy." : "It isn't spicy."}`];
  const haveLine = k => [`네, ${josa(k, '이', '가')} 있어요. ${DISHES[k][1] ? '좀 매워요.' : '안 매워요.'}`, `Yes, we have ${DISHES[k][3]}. ${DISHES[k][1] ? "It's a bit spicy." : "It isn't spicy."}`];
  const SAY = {
    mild: ['네, 안 맵게 해 드릴게요.', "Okay, I'll make it not spicy."], hot: ['네, 맵게 해 드릴게요!', "Okay, I'll make it spicy!"], without: ['네, 그건 빼고 해 드릴게요.', "Okay, I'll leave that out."],
    both: ['네, 안 맵게 하고 그건 빼 드릴게요.', "Okay, not spicy, and I'll leave that out."], lots: ['네, 많이 드릴게요!', "Okay, I'll give you plenty!"], salt: ['네, 안 짜게 해 드릴게요.', "Okay, I'll go easy on the salt."],
    two: ['죄송해요, 한 번에 두 가지만 돼요.', 'Sorry, only two dishes at a time.'], none: ['죄송해요, 그건 없어요.', "Sorry, we don't have that."], max: ['죄송해요, 지금은 이 인분까지만 돼요.', 'Sorry, I can only do up to two portions right now.'],
    out: ['죄송해요, 그건 오늘 다 떨어졌어요.', "Sorry, we've run out of that today."],
  };
  // Other ways to ask for a dish, by what is in it.
  const KINDS = [[/소고기|쇠고기|beef/i, '불고기'], [/돼지고기|pork/i, '삼겹살'], [/국수|면요리|noodle/i, '냉면'], [/된장/, '된장찌개'], [/야채|채소/, '비빔밥']];
  const THING = '(양파|마늘|고추|소고기|돼지고기|고기|계란|달걀|오이|대파|파|버섯|치즈|당근|새우|해산물|땅콩|견과류|김치|소스|참기름|우유|콩나물|깨)';
  const NOT = [new RegExp(THING + '(은|는|을|를|도)?(좀|다)?(빼|넣지|없이|안넣|못먹|안먹|싫)'), new RegExp(THING + '(에)?알레르기')];
  const LIKE = [[/(^|[^소지불])고기/, ['불고기', '삼겹살']], [/국물|찌개|탕|뜨거운|따뜻한/, ['된장찌개', '김치찌개']], [/시원한|차가운|찬음식/, ['냉면']], [/밥(이|을|은|도)?(먹고싶|주세요|있어요|종류)/, ['비빔밥']]];
  function describe(t) {
    const d = {}, notHot = /매운[가-힣]{0,6}?(말고|빼고|없이|안돼|싫|못먹|안먹)/.test(t), no = !notHot && NOT.map(r => t.match(r)).find(Boolean);
    if (no) d.without = no[1]; else if (/채식|비건|vegetarian|vegan/i.test(t)) d.without = '고기';
    if (notHot || /안매운|안맵|덜매운|덜맵|맵지않|맵지말|안매콤|매운(거|것|음식)?(은|는|을|를)?(말고|빼고|못|안먹|싫)/.test(t)) d.mild = true;
    else if (/매운|맵게|매콤/.test(t)) d.hot = true;
    // Only roughly what kind of food: any meat, something with soup, something cold, rice.
    const like = !d.without && LIKE.find(([x]) => x.test(t));
    if (like) d.like = like[1];
    if (/많이|넉넉|곱빼기/.test(t)) d.lots = true;
    if (/안짜|덜짜|싱겁게/.test(t)) d.salt = true;
    return d;
  }
  const noted = d => d.mild && d.without ? SAY.both : d.mild ? SAY.mild : d.without ? SAY.without : d.hot ? SAY.hot : d.salt ? SAY.salt : d.lots ? SAY.lots : undefined;
  // What to suggest. It moves on each time, so it isn't always the same dish.
  function suggest(o, d) {
    const ks = Object.keys(DISHES).filter(k => !o.dishes.some(x => x[0] === k) && k !== o.out && !(o.tried || []).includes(k) && (!d.like || d.like.includes(k)) && (!d.mild || !DISHES[k][1]) && (!d.hot || DISHES[k][1]) && (!/고기/.test(d.without || '') || k === '비빔밥') && k !== d.not);
    return ks[(o.seed || 0) % ks.length];
  }
  // Later visits suggest a different dish each time, and an answer to whatever was offered.
  function hints(o, st) {
    if (o.offer && (st === 'order' || st === 'more')) return [['네, 그거 주세요', "Yes, I'll have that"], ['다른 거 있어요?', 'Do you have anything else?']];
    if (st !== 'order' || !o.seed) return HINTS[st];
    const k = suggest({ ...o, tried: [] }, {}) || '비빔밥';
    return [[`${k} 주세요`, `${DISHES[k][3][0].toUpperCase() + DISHES[k][3].slice(1)}, please`], ['안 매운 거 주세요', "Something that isn't spicy, please"], ['뭐가 맛있어요?', "What's good here?"]];
  }
  const LINES = [...Object.keys(DISHES).flatMap(k => [offerLine(k), haveLine(k)]), ...Object.values(SAY)];
  const has1 = (o, i) => o.dishes.some(([k, q]) => DISHES[k][i] && (i !== 2 || q < 2));
  const wrongDish = o => ['냉면', '떡볶이', '된장찌개', '비빔밥'].find(k => k !== o.out && !o.dishes.some(d => d[0] === k));

  function nextState(o) {
    if (o.left) return 'end';
    if (!o.people) return 'people';
    if (o.twist === 'wait' && !o.twistDone) return 'wait';
    if (!o.dishes.length) return 'order';
    if (o.twist === 'two' && !o.twistDone && has1(o, 2)) return 'min';
    if (!o.spice && has1(o, 1)) return 'spicy';
    if (!o.enough && o.dishes.length < 2) return 'more';
    // If the two-portion surprise never came up, the wrong dish takes its place.
    if (!o.twistDone) return 'mixup';
    return !o.banchan ? 'banchan' : !o.enjoyed ? 'enjoy' : !o.paid ? 'pay' : !o.bye ? 'bye' : 'end';
  }

  const line = (o, st) => ({
    people: ['어서 오세요. 몇 분이세요?', 'Welcome! How many people?'],
    wait: ['지금 자리가 없어요. 십 분 정도 기다리실 수 있으세요?', "We're full right now. Can you wait about ten minutes?"],
    order: o.offer ? offerLine(o.offer) : ['뭐 드릴까요?', 'What can I get you?'],
    min: ['그건 이 인분부터 돼요. 이 인분 드릴까요?', 'That one starts at two portions. Shall I bring two?'],
    spicy: ['조금 매운데, 괜찮으세요?', "It's a little spicy. Is that okay?"],
    more: o.offer ? offerLine(o.offer) : ['더 시키실 거 있으세요?', 'Would you like to order anything else?'],
    mixup: o.nudge ? ['어, 잠깐만요. 이거 시키셨어요?', 'Oh, hold on. Did you order this?'] : [`${wrongDish(o)} 나왔습니다. 맛있게 드세요!`, `Here's your ${DISHES[wrongDish(o)][3]}. Enjoy! (You didn't order this.)`],
    banchan: ['반찬 더 드릴까요?', 'Would you like more side dishes?'],
    enjoy: ['맛있게 드셨어요?', 'Did you enjoy your meal?'],
    pay: [`네, ${won(total(o))}입니다.`, `Okay, that's ${total(o).toLocaleString('en')} won.`],
    bye: ['또 오세요. 안녕히 가세요!', 'Come again. Goodbye!'],
    end: o.left ? ['네, 다음에 또 오세요!', 'No problem, come again!'] : ['조심히 가세요!', 'Take care on your way!'],
  }[st]);

  const counted = t => { const m = t.match(/(한|두|세|네|다섯|여섯|일곱|여덟|[일이삼사오육]|\d)(명|분|사람)/), w = m ? m[1] : /혼자|하나/.test(t) ? '한' : /친구(하고|랑|와)/.test(t) ? '둘' : (t.match(/둘|셋|넷/) || [''])[0]; return { 한: 1, 일: 1, 두: 2, 둘: 2, 이: 2, 세: 3, 셋: 3, 삼: 3, 네: 4, 넷: 4, 사: 4, 다섯: 5, 오: 5, 여섯: 6, 육: 6, 일곱: 7, 여덟: 8 }[w] || +w || 0; };
  const SORRY = ['아이고, 미안해요. 다음에는 더 맛있게 해 드릴게요.', "Oh dear, I'm sorry. I'll make it better next time."];
  const BEST = /메뉴|추천|뭐가(제일|가장|여기서)?(맛있|좋|유명|인기|잘나)|맛있는(거|게|것|건|음식)|뭐(를|가)?먹으면|유명한|인기|잘나가는/;
  function answer(order, st, text) {
    const p = parse(text), o = { ...order, dishes: order.dishes.map(d => [...d]) }, r = { casual: p.casual }, t = text.replace(/[\s.,!?~]/g, ''), has = x => x.test(t);
    if (st === 'order' || st === 'more') delete o.offer;
    if (p.rescue) return { ...r, ok: true, rescue: true, meaning: p.meaning, o: order };
    if (st === 'bye') { if (has(/안녕히|감사|고마|잘먹|또올|네|수고/)) o.bye = true; return { ...r, ok: !!o.bye, o }; }
    if (p.leave) { o.left = true; return { ...r, ok: true, o }; }
    if (st === 'wait' && HOWLONG.test(t)) return { ...r, ok: true, sure: true, o: order, reply: TEN };
    if (st === 'wait' && NOTIME.test(t)) return { ...r, ok: true, sure: true, o: { ...o, left: true } };
    if ((st === 'order' || st === 'more') && MOMENT.test(t)) return { ...r, ok: true, sure: true, o: order, reply: BROWSE };
    let ok = false, reply;
    const yes = (p.yes || has(/좋아요|부탁|주세요|할게요/)) && !p.no, no = p.no || has(/됐어요|필요없/);
    const named = Object.keys(DISHES).filter(k => t.includes(k)).sort((a, b) => t.indexOf(a) - t.indexOf(b));
    switch (st) {
      case 'people':
        if (has(/(한|두|세|네|다섯|여섯|일곱|여덟|[일이삼사오육]|\d)(명|분|사람)|혼자|둘|셋|넷|하나|친구(하고|랑|와)/)) { o.people = ok = true; o.n = counted(t); if (o.twist !== 'wait') reply = ['네, 편한 데 앉으세요.', 'Okay, sit wherever you like.']; }
        break;
      case 'wait':
        if ((yes || p.fine || has(/기다릴|있어요/)) && !p.no) { o.twistDone = ok = true; reply = ['고마워요. 이쪽으로 앉으세요.', 'Thank you. Please sit over here.']; }
        else if (no) { o.left = ok = true; }
        break;
      case 'order': case 'more': {
        const d = describe(t), noting = Object.keys(d).length, but = Object.keys(DISHES).find(k => t.includes(k + '말고'));
        // Something named after what is in it, unless that is the thing to leave out.
        const kinds = KINDS.filter(([x, k]) => x.test(d.without ? t.replace(d.without, '') : t) && !named.includes(k)).map(x => x[1]);
        const want = [...named.filter(k => k !== but), ...(named.length ? [] : kinds)], asking = has(/있어요|있나요|매워요$|맵나요|매운가요|뭐가|뭐예요|어때요/) && !has(/주세요|시킬|먹고싶|먹을게|할게|알레르기/);
        if (d.without) o.without = [...(o.without || []), d.without];
        if (d.mild && !asking) o.mild = true;
        if (d.lots) o.lots = true;
        if (order.offer && !want.length && !noting && ((p.yes || p.fine || has(/좋아요|주세요|먹을게|할게/)) && !p.no)) want.push(order.offer);
        if (order.offer && !want.length && !noting && (p.no || has(/다른/))) {
          ok = true; o.tried = [...(o.tried || []), order.offer]; if (has(/다른/)) o.offer = suggest(o, { mild: o.mild });
        } else if (asking && want.length && (noting || has(/있어요|있나요/))) { ok = true; reply = want[0] === o.out ? SAY.out : haveLine(want[0]); }
        else if (want.length && want.every(k => k === o.out)) { ok = true; reply = SAY.out; }
        else if (want.length && !asking && !has(/안시/) && (noting || kinds.length || order.offer || but || o.mild)) {
          ok = true; reply = noted(d) || (o.mild && want.some(k => DISHES[k][1]) ? SAY.mild : undefined); if (d.mild || o.mild || d.hot) o.spice = true;
          for (const k of want.filter(k => k !== o.out)) { const q = /([이삼세사네오두2-9]|다섯)인분|(둘|두개|두그릇)/.test(t) ? 2 : 1, have = o.dishes.find(x => x[0] === k); if (have) have[1] = q; else if (o.dishes.length < 2) o.dishes.push([k, q]); else reply = SAY.two; }
          if (/([삼세사네오3-9]|다섯)인분/.test(t)) reply = SAY.max;
        } else if (!want.length && (noting || but) && (!asking || d.like)) {
          ok = true;
          // With food already ordered, "not spicy, please" is about that. Otherwise it is a hint about what to suggest.
          if (o.dishes.length && !but && !has(/(거|것|걸)(도|로|을|를)?(주세요|있|먹)|음식/)) { reply = noted(d); if (d.mild || d.hot) o.spice = true; }
          else { o.offer = suggest(o, { ...d, mild: d.mild || o.mild, not: but }); if (!o.offer) reply = SAY.none; }
        } else if (!want.length && o.seed && (has(BEST) || has(/아무거나/))) { ok = true; o.offer = suggest(o, { mild: o.mild }); }
        else if (has(/매워요|매운거|안매운|맵나요|매운가요/)) {
          ok = true;
          reply = !named.length ? ['김치찌개는 맵고, 비빔밥은 안 매워요.', "The kimchi stew is spicy, and the bibimbap isn't."] : DISHES[named[0]][1] ? ['네, 좀 매워요.', "Yes, it's a bit spicy."] : ['아니요, 안 매워요.', "No, it isn't spicy."];
        } else if (named.length && !has(/안(먹|시)|말고$/)) {
          ok = true;
          for (const k of named) {
            const after = t.slice(t.indexOf(k) + k.length).match(/^(을|를|은|는|도)?(둘|셋|넷|(두|이|2)(인분|개|그릇)|([세네삼사오3-9]|다섯)(인분|개|그릇))/);
            const q = !after ? 1 : /둘|두|이|2/.test(after[2]) ? 2 : 3;
            if (q === 3) reply = ['죄송해요, 지금은 이 인분까지만 돼요.', 'Sorry, I can only do up to two portions right now.'];
            const have = o.dishes.find(d => d[0] === k);
            if (have) have[1] = Math.min(q, 2); else if (o.dishes.length < 2) o.dishes.push([k, Math.min(q, 2)]);
            else reply = ['죄송해요, 한 번에 두 가지만 돼요.', 'Sorry, only two dishes at a time.'];
          }
        } else if (has(BEST)) { ok = true; reply = ['우리 집은 불고기가 제일 맛있어요.', 'Our bulgogi is the best thing here.']; }
        else if (has(/반찬|김치/)) { ok = o.banchan = true; reply = ['네, 반찬 더 드릴게요!', "Sure, I'll bring more side dishes!"]; }
        else if (has(/물/)) { ok = true; reply = ['물은 셀프예요. 저기 있어요.', "Water is self-service. It's over there."]; }
        else if (st === 'more' && (no || p.fine || has(/^없어|다예요|이것만|이거만|이거면|이것(으로|이면)|전부|충분/))) o.enough = ok = true;
        else if (has(/있어요|주세요|먹고싶어요|시킬게요/)) { ok = true; reply = ['죄송해요, 그건 없어요.', "Sorry, we don't have that."]; }
        break; }
      case 'min':
        // One portion isn't on offer, so the same question comes again.
        if (has(/(일|한|1)인분|하나만|한개만/)) ok = true;
        else if (no) { o.tried = [...(o.tried || []), ...o.dishes.filter(([k, q]) => DISHES[k][2] && q < 2).map(d => d[0])]; o.dishes = o.dishes.filter(([k, q]) => !DISHES[k][2] || q > 1); o.twistDone = ok = true; }
        else if (yes || p.fine || has(/이인분|2인분|두개/)) { o.dishes = o.dishes.map(([k, q]) => [k, DISHES[k][2] ? 2 : q]); o.twistDone = ok = true; }
        break;
      case 'spicy':
        if (has(/안맵|안매우|덜맵|맵지않|안매운|덜매운/)) { o.spice = ok = true; reply = ['네, 안 맵게 해 드릴게요.', "Okay, I'll make it not spicy."]; }
        else if (no || has(/못먹|안먹/)) { ok = true; o.dishes = o.dishes.filter(([k]) => !DISHES[k][1]); }
        else if (yes || p.fine || has(/매운거/)) o.spice = ok = true;
        break;
      case 'mixup':
        if (has(/안시켰|안주문|아니|아닌|잘못|다른/) || named.some(k => o.dishes.some(d => d[0] === k))) { o.twistDone = ok = true; reply = ['아이고, 미안해요! 금방 바꿔 드릴게요.', "Oh dear, I'm sorry! I'll change it right away."]; }
        else if (o.nudge && (yes || has(/시켰/))) { o.twistDone = ok = true; reply = ['그럼 맛있게 드세요!', 'Then enjoy!']; }
        else if (yes || has(/감사|고마/)) o.nudge = ok = true;
        break;
      case 'banchan': if (yes || no || p.fine || has(/반찬|김치|배불/)) o.banchan = ok = true; break;
      case 'enjoy': if (has(/맛(이)?없|별로|안맛있|짰|짜요|싱거/)) return { ...r, ok: true, sure: true, o: { ...o, enjoyed: true }, reply: SORRY };
        if (yes || no || has(/맛있|배불|최고|잘먹/)) { o.enjoyed = ok = true; if (!no) reply = ['아이고, 고마워요!', 'Oh, thank you, dear!']; } break;
      case 'pay':
        if (has(/얼마/)) ok = true;
        else if (has(/[천만백0]원/) && !p.pay) { ok = true; reply = ['네, 맞아요.', "Yes, that's right."]; }
        else if (p.pay || p.yes) o.paid = ok = true;
        break;
    }
    if (ok && !reply && ['order', 'more', 'spicy', 'min'].includes(st) && ['mixup', 'banchan', 'enjoy'].includes(nextState(o))) reply = ['네, 금방 해 드릴게요!', 'Okay, coming right up!'];
    return { ...r, ok, o, reply };
  }

  const HINTS = {
    people: [['두 명이요', 'Two people'], ['혼자예요', "I'm on my own"]],
    wait: [['네, 기다릴게요', "Yes, I'll wait"], ['다음에 올게요', "I'll come another time"]],
    order: [['불고기를 먹고 싶어요', "I'd like to eat bulgogi"], ['안 매운 거 있어요?', "Do you have something that isn't spicy?"]],
    min: [['네, 이 인분 주세요', 'Yes, two portions please'], ['아니요, 괜찮아요', "No, that's okay"]],
    spicy: [['네, 괜찮아요', "Yes, that's fine"], ['안 맵게 해 주세요', 'Please make it not spicy']],
    more: [['비빔밥도 주세요', 'Bibimbap too, please'], ['아니요, 괜찮아요', "No, that's all"]],
    mixup: [['저는 이거 안 시켰어요', "I didn't order this"], ['네, 감사합니다', 'Yes, thank you']],
    banchan: [['네, 더 주세요', 'Yes, more please'], ['아니요, 배불러요', "No, I'm full"]],
    enjoy: [['네, 맛있었어요', 'Yes, it was delicious'], ['네, 잘 먹었습니다', 'Yes, thank you for the meal']],
    pay: [['카드로 할게요', "I'll pay by card"], ['현금으로 할게요', "I'll pay in cash"]],
    bye: [['안녕히 계세요', 'Goodbye (to someone who is staying)'], ['잘 먹었습니다', 'Thank you for the meal']],
  };
  const TIPS = {
    people: ['두 명이요', 'People are counted with 한, 두, 세, 네 + 명. Staff say 분, the polite version.'],
    wait: ['얼마나 기다려야 돼요?', '"How long do I have to wait?"'],
    order: ['불고기 이 인분 주세요', 'Portions use 일, 이, 삼 + 인분. 주세요 is the everyday way to order. 먹고 싶어요 tells people what you fancy.'],
    min: ['네, 그렇게 해 주세요', 'Grilled meat often starts at two portions, so expect this one.'],
    spicy: ['안 맵게 해 주세요', '안 + 맵게 (spicily): "make it not spicy".'],
    more: ['일단 이것만 주세요', '"Just this for now, please."'],
    mixup: ['저는 불고기를 시켰는데요', '"I ordered bulgogi, though..." The 는데요 ending keeps it gentle.'],
    banchan: ['반찬 좀 더 주세요', 'Side dish refills are usually free, so you can ask first.'],
    enjoy: ['네, 잘 먹었습니다', '"I ate well." What people say after a meal, to staff or to whoever cooked.'],
    pay: ['계산할게요', '"I\'d like to pay." Usually said at the counter by the door.'],
    bye: ['안녕히 계세요', '계세요 is "stay", for when you leave. 안녕히 가세요 is what the person staying says.'],
  };
  return { newOrder, nextState, line, answer, HINTS, TIPS, DISHES, LINES, hints, SAY, SORRY, describe, suggest };
})();
if (typeof module !== 'undefined') module.exports = FOOD;
