// The Describe it game: six pictures, one is yours, and the listener rules pictures out from what you say. Content and checking, no page code.
// clues: id: [says it, meaning, says the opposite, meaning, test, opposite test]. The opposite is tested first. Order matters: a match is taken out of the sentence.
// items: [Korean, English, picture, clues that are true, clues that could go either way, a full description, its meaning, name test, the situation]
const GUESS = (() => {
  const FX = typeof FIX === 'undefined' ? require('./fix.js') : FIX;
  const no = '(가|이|는|은|를|을|도|로)?(아니|아닌|없|안들|안넣|안있|안팔|안사|거의없|안(?=써|쓰|쓴|입|끼|웃|자|마)|말고|빼)';
  const noun = (n, not = no) => [new RegExp(n), new RegExp(`(${n})${not}`)], adj = (p, stem) => [new RegExp(p), new RegExp(`안(${p})|(${stem})지(는)?않|(${p})(거|것|건)?(가|이)?(아니|말고)`)];
  const COLD = adj('차가|차갑|시원|찬거|찬음', '차갑|시원하'), color = n => [new RegExp(n), new RegExp(`(${n})(색)?(이|가|은|는)?(아니|아닌|안|없|말고)`)], RED = color('빨간|빨개|빨갛|붉은|레드'), WHITE = color('흰|하얀|하얘|하얗|화이트');
  const rounds = [
    { name: 'Food', sub: 'Spicy, cold, with meat', host: 'food', ask: 'Get Grandma Bear to bring you this one', tip: 'Put <b>안</b> in front to say what it isn\'t: 매워요 is "it\'s spicy", <b>안</b> 매워요 is "it isn\'t".',
      clues: {
        beef: ['소고기예요', "It's beef", '소고기가 아니에요', "It isn't beef", ...noun('소고기|쇠고기')], pork: ['돼지고기예요', "It's pork", '돼지고기가 아니에요', "It isn't pork", ...noun('돼지고기|돼지')], meat: ['고기예요', "It's meat", '고기가 없어요', "There's no meat", ...noun('고기')],
        spicy: ['매워요', "It's spicy", '안 매워요', "It isn't spicy", ...adj('매워|매운|맵|매콤', '맵')], cold: ['차가워요', "It's cold", '안 차가워요', "It isn't cold", ...adj('차가|차갑|시원|찬거|찬음|여름|더울|얼음', '차갑|시원하')], hot: ['뜨거워요', "It's hot", '안 뜨거워요', "It isn't hot", ...adj('뜨거|뜨겁|따뜻', '뜨겁|따뜻하')],
        soup: ['국물이 있어요', 'It has broth', '국물이 없어요', 'It has no broth', ...noun('국물|찌개|수프|탕')], noodle: ['면이에요', "It's noodles", '면이 아니에요', "It isn't noodles", ...noun('국수|면(?!서)')], rice: ['밥이 있어요', "There's rice in it", '밥이 없어요', "There's no rice", ...noun('밥|쌀|비벼|비비')],
        veg: ['채소가 많아요', 'It has lots of vegetables', '채소가 없어요', 'It has no vegetables', ...noun('채소|야채|나물')], sweet: ['달아요', "It's sweet", '안 달아요', "It isn't sweet", ...adj('달아|달고|달콤|달달|단맛|단음식|단거|단데|좀단|단고기', '달')], red: ['빨간색이에요', "It's red", '빨간색이 아니에요', "It isn't red", /빨간|빨개|빨갛|붉은|레드|고추장/, new RegExp(RED[1].source + '|고추장(을|은|이)?(안|없|빼)')],
      },
      items: [
        ['불고기', 'bulgogi', 'bulgogi', 'beef meat sweet hot', 'veg soup', '안 맵고 좀 단 소고기예요.', "It's beef that's a little sweet and not spicy.", /불고기/],
        ['삼겹살', 'grilled pork belly', 'pork', 'pork meat hot', '', '안 매운 돼지고기예요.', "It's pork that isn't spicy.", /삼겹살/],
        ['떡볶이', 'tteokbokki', 'tteok', 'spicy red hot', 'sweet rice', '빨갛고 매워요. 국물은 거의 없어요.', "It's red and spicy, with hardly any broth.", /떡볶이|떡/],
        ['냉면', 'cold noodles', 'naeng', 'cold noodle', 'soup veg meat beef', '아주 차가운 면이에요.', "It's very cold noodles.", /냉면/],
        ['비빔밥', 'bibimbap', 'bibim', 'rice veg', 'red hot meat beef', '밥하고 채소가 많아요.', "It has lots of rice and vegetables.", /비빔밥/],
        ['김치찌개', 'kimchi stew', 'jjigae', 'spicy red hot soup', 'meat pork veg', '빨갛고 매운 국물이 있어요.', 'It has a red, spicy broth.', /김치/],
      ] },
    { name: 'Drinks and sweets', sub: 'Hot, sweet, no coffee', host: 'cafe', ask: 'Get Rabbit to make you this one', tip: 'To describe a thing, change the ending and add 거: 차가워요 becomes <b>차가운 거</b>, "a cold one".',
      clues: {
        coffee: ['커피가 들어가요', "There's coffee in it", '커피가 안 들어가요', "There's no coffee in it", ...noun('커피|카페인')], milk: ['우유가 들어가요', "There's milk in it", '우유가 안 들어가요', "There's no milk in it", ...noun('우유')],
        cold: ['차가워요', "It's cold", '안 차가워요', "It isn't cold", ...COLD], hot: ['뜨거워요', "It's hot", '안 뜨거워요', "It isn't hot", ...adj('뜨거|뜨겁|따뜻', '뜨겁|따뜻하')], sweet: ['달아요', "It's sweet", '안 달아요', "It isn't sweet", ...adj('달아|달고|달콤|달달|단맛|단거|단음료|단데|단커피', '달')],
        bitter: ['써요', "It's bitter", '안 써요', "It isn't bitter", ...adj('써요|쓴|쓰고', '쓰')], ice: ['얼음이 있어요', "There's ice in it", '얼음이 없어요', "There's no ice", ...noun('얼음')], fruit: ['과일로 만들어요', "It's made with fruit", '과일이 없어요', "There's no fruit", ...noun('과일')],
        eat: ['먹는 거예요', "It's something you eat", '마시는 거예요', "It's something you drink", /먹|마시는(거|것|게)(가|이)?아니|안마셔/, /마시(?!는(거|것|게)(가|이)?아니)|(^|[^안])마셔|음료|안먹|먹지않|먹는(거|것|게)(가|이)?아니/], green: ['초록색이에요', "It's green", '초록색이 아니에요', "It isn't green", ...color('초록|녹|그린')], brown: ['갈색이에요', "It's brown", '갈색이 아니에요', "It isn't brown", ...color('갈|브라운')], red: ['빨간색이에요', "It's red", '빨간색이 아니에요', "It isn't red", ...RED], white: ['흰색이에요', "It's white", '흰색이 아니에요', "It isn't white", ...WHITE],
      },
      items: [
        ['아이스 아메리카노', 'iced americano', 'iceam', 'coffee cold bitter ice', 'brown', '차갑고 쓴 커피예요.', "It's a cold, bitter coffee.", /아메리카노|아아/],
        ['따뜻한 라떼', 'hot latte', 'latte', 'coffee milk hot', 'brown white bitter', '우유가 들어가는 따뜻한 커피예요.', "It's a hot coffee with milk.", /라떼|라테/],
        ['핫초코', 'hot chocolate', 'choco', 'milk hot sweet brown', '', '따뜻하고 단데 커피가 안 들어가요.', "It's hot and sweet, but there's no coffee in it.", /초코|초콜릿/],
        ['딸기 주스', 'strawberry juice', 'juice', 'cold sweet fruit ice red', 'milk', '과일로 만든 차가운 음료예요.', "It's a cold drink made with fruit.", /딸기|주스/],
        ['녹차', 'green tea', 'tea', 'hot green', 'bitter', '초록색이고 안 달아요.', "It's green and it isn't sweet.", /녹차/],
        ['아이스크림', 'ice cream', 'cream', 'cold sweet milk eat white', '', '차갑고 단데 마시는 게 아니에요.', "It's cold and sweet, but it isn't a drink.", /아이스크림/],
      ] },
    { name: 'Things I need', sub: 'You forgot the word', host: 'store', ask: 'Get Penguin to find this for you', tip: 'No word? Say what happened, or what you do with it: 비가 와요, or 비가 <b>올 때 써요</b>, "you use it when it rains".',
      clues: {
        rain: ['비가 올 때 써요', 'You use it when it rains', '비가 올 때 안 써요', "It isn't for rain", /비가|비올|비와|비오|비를|젖/, /비가올때안|비가안/], phone: ['휴대폰 배터리가 없어요', 'My phone battery is dead', '휴대폰에 안 써요', "It isn't for a phone", /휴대폰|핸드폰|배터리|폰이|폰에|전화|전기/, /(휴대폰|핸드폰|폰|전화)(하고|에|이|이랑)?(안|상관없|아니)/],
        teeth: ['이를 닦을 때 써요', 'You use it to brush your teeth', '이를 닦는 게 아니에요', "It isn't for teeth", /이를|이빨|양치|치아|치카|(^|[^을를안좀])닦/, /(^|이|이를|이도)안닦|(^|[^을를]|이를)닦(는)?(게|거|것|지)(가|이|는)?(아니|않)|양치(가|는)?(아니|안)/], nose: ['콧물이 나요', 'My nose is running', '코에 안 써요', "It isn't for your nose", /콧물|코를(?!닦)|코가|코풀|감기|재채기/, /코(에|를|가)?안/],
        hurt: ['손가락을 다쳤어요', 'I hurt my finger', '안 다쳤어요', "I'm not hurt", /다쳤|다쳐|다친|피가|베었|베였|상처|손가락|아파|아플/, /안(다쳤|아파)/], winter: ['겨울에 써요', 'You use it in winter', '겨울에 쓰는 게 아니에요', "It isn't for winter", /겨울|추워|추울|춥|추운|시려|따뜻/, /겨울.*(아니|안)|안(추|춥)/],
        bath: ['욕실에 있어요', "It's in the bathroom", '욕실에 없어요', "It isn't in the bathroom", ...noun('욕실에?|화장실에?')], hand: ['손에 껴요', 'You wear it on your hands', '손에 끼는 게 아니에요', "You don't wear it on your hands", /손에|손이|두손|껴요|끼는|끼고/, /손에(끼는게아니|안)|안껴/],
        long: ['길어요', "It's long", '안 길어요', "It isn't long", ...adj('길어|긴거|긴물건|길고', '길')], wipe: ['얼굴을 닦아요', 'You wipe your face with it', '얼굴을 안 닦아요', "You don't wipe your face with it", /(얼굴|입|손|코)(을|를|도)?(좀)?닦/, /(얼굴|입|손|코)(을|를|도)?(안닦|닦(는|지).*(아니|않))/], small: ['작아요', "It's small", '안 작아요', "It isn't small", /작아|작은|작고/, /안작|작지않|(^|[^가-힣])커요|^커요|큰/], white: ['흰색이에요', "It's white", '흰색이 아니에요', "It isn't white", ...WHITE],
      },
      items: [
        ['우산', 'umbrella', 'umb', 'rain long', '', '비가 올 때 쓰는 거예요.', "It's the thing you use when it rains.", /우산/, "It's pouring outside."],
        ['충전기', 'charger', 'charger', 'phone long white small', '', '휴대폰 배터리가 없어요.', 'My phone battery is dead.', /충전/, 'Your phone is about to die.'],
        ['칫솔', 'toothbrush', 'brush', 'teeth bath long small', 'white hand wipe', '이를 닦을 때 쓰는 거예요.', "It's the thing you use to brush your teeth.", /칫솔/, 'You forgot something for the hotel bathroom.'],
        ['휴지', 'tissues', 'tissue', 'nose bath white wipe', 'small winter', '콧물이 날 때 쓰는 거예요.', "It's the thing you use when your nose runs.", /휴지|티슈/, 'Your nose is running.'],
        ['반창고', 'plasters', 'plaster', 'hurt small', 'hand bath', '손가락을 다쳤을 때 쓰는 거예요.', "It's the thing you use when you hurt your finger.", /반창고|밴드/, 'You cut your finger.'],
        ['장갑', 'gloves', 'gloves', 'winter hand', 'small', '겨울에 손에 끼는 거예요.', "It's the thing you wear on your hands in winter.", /장갑/, "It's freezing, and so are your fingers."],
      ] },
    { name: 'Places', sub: 'Somewhere you can\'t name', host: 'street', ask: 'Get Jindo to show you the way here', tip: 'Say what people do there, then add <b>곳이에요</b>: 기차를 타요 becomes 기차를 <b>타는 곳이에요</b>, "it\'s where you take a train".',
      clues: {
        medicine: ['약을 사요', 'You buy medicine there', '약을 안 사요', "You don't buy medicine there", /약(을|이)?(사|파|팔|필|있)|아파|아플|아프|감기|기침|열이|두통/, /약(을|이)?(안사|안파|안팔|없)|안아/], money: ['돈을 찾아요', 'You take out money there', '돈을 찾는 곳이 아니에요', "It isn't for taking out money", /돈|현금|통장|환전/, /돈.*(아니|안찾)|돈(을)?(찾|뽑).*없/],
        train: ['기차를 타요', 'You take trains there', '기차가 없어요', 'There are no trains', /기차|열차|지하철|부산|ktx|케이티엑스/i, /(기차|열차|지하철)(가|이|를|을)?(없|안|아니)/], urgent: ['급해요', "It's urgent", '안 급해요', "It isn't urgent", /급해|급한|볼일/, /안급/], wash: ['손을 씻어요', 'You wash your hands there', '손을 씻는 곳이 아니에요', "It isn't for washing your hands", /씻/, /씻는.*아니|안씻/],
        fruit: ['과일하고 채소를 팔아요', 'They sell fruit and vegetables', '과일이 없어요', "There's no fruit", ...noun('과일|채소|야채|생선')], king: ['옛날에 왕이 살았어요', 'A king lived there long ago', '왕이 안 살았어요', 'No king lived there', /왕|한복|임금/, /왕이(안|없)/], old: ['아주 오래됐어요', "It's very old", '안 오래됐어요', "It isn't old", ...adj('오래됐|오래된|옛날', '오래되')],
        photo: ['사진을 많이 찍어요', 'People take lots of photos there', '사진을 안 찍어요', "People don't take photos there", /사진|찍/, /안찍|사진을안/], buy: ['물건을 사요', 'You buy things there', '물건을 안 사요', "You don't buy things there", /물건|쇼핑|팔아|파는|사는곳|가게|사요/, /안사|안팔|쇼핑.*아니/], crowd: ['사람이 많아요', 'There are lots of people', '사람이 많지 않아요', "There aren't many people", /사람(이|들이|도)?(아주|정말|진짜)?많|복잡|붐비/, /사람(이|은)?(안많|많지않|없|적)/], big: ['아주 커요', "It's very big", '안 커요', "It isn't big", /커요|큰|크고|넓/, /안커|안큰|크지않|작/],
      },
      items: [
        ['약국', 'pharmacy', 'pharm', 'medicine buy', '', '아플 때 약을 사는 곳이에요.', "It's where you buy medicine when you're ill.", /약국/, 'Your head hurts.'],
        ['은행', 'bank', 'bank', 'money', 'big crowd', '돈을 찾는 곳이에요.', "It's where you take out money.", /은행/, "You've run out of cash."],
        ['기차역', 'train station', 'station', 'train crowd big', 'buy photo', '크고 사람이 많아요. 기차를 타는 곳이에요.', "It's big and there are lots of people. It's where you take a train.", /역(?!사)/, 'You have a ticket to Busan.'],
        ['화장실', 'toilet', 'toilet', 'wash urgent', 'crowd', '손을 씻는 곳이에요. 좀 급해요!', "It's where you wash your hands. It's a bit urgent!", /화장실/, "You really can't wait."],
        ['시장', 'market', 'market', 'fruit buy crowd', 'big photo old', '과일하고 채소를 파는 곳이에요.', "It's where they sell fruit and vegetables.", /시장/, 'You want fresh fruit.'],
        ['경복궁', 'palace', 'palace', 'king old photo crowd big', '', '옛날에 왕이 살던 곳이에요.', "It's where a king lived long ago.", /궁/, 'You want to see something from long ago.'],
      ] },
    { name: "Nabi's cats", sub: 'Colours and clothes', host: 'river', ask: 'Tell Nabi which friend you saw', tip: 'Korean has a different "wear" for each part: 모자를 <b>썼어요</b> for hats and glasses, 옷을 <b>입었어요</b> for clothes.',
      clues: {
        red: ['빨간색 옷을 입었어요', 'wearing red clothes', '빨간색 옷이 아니에요', "The clothes aren't red", /빨간|빨강|레드/, /(빨간|빨강)(색)?(옷)?(이|을)?(아니|안입)/], blue: ['파란색 옷을 입었어요', 'wearing blue clothes', '파란색 옷이 아니에요', "The clothes aren't blue", /파란|파랑|블루/, /(파란|파랑)(색)?(옷)?(이|을)?(아니|안입)/], yellow: ['노란색 옷을 입었어요', 'wearing yellow clothes', '노란색 옷이 아니에요', "The clothes aren't yellow", /노란|노랑|옐로/, /(노란|노랑)(색)?(옷)?(이|을)?(아니|안입)/],
        white: ['흰색 고양이예요', "It's a white cat", '흰색 고양이가 아니에요', "It isn't a white cat", /흰|하얀|하얘|하얗/, /(흰|하얀)(색)?(고양이)?(가|이)?아니/], black: ['검은색 고양이예요', "It's a black cat", '검은색 고양이가 아니에요', "It isn't a black cat", /검은|검정|까만|까매/, /(검은|검정|까만)(색)?(고양이)?(가|이)?아니/], brown: ['갈색 고양이예요', "It's a brown cat", '갈색 고양이가 아니에요', "It isn't a brown cat", /갈색/, /갈색(고양이)?(가|이)?아니/],
        hat: ['모자를 썼어요', 'wearing a hat', '모자를 안 썼어요', 'not wearing a hat', /모자/, /모자(를|가|는|도)?(안|없)/], glasses: ['안경을 썼어요', 'wearing glasses', '안경을 안 썼어요', 'not wearing glasses', /안경/, /안경(을|이|은|도)?(안|없)/], flower: ['꽃을 들고 있어요', 'holding a flower', '꽃이 없어요', 'no flower', /꽃/, /꽃(을|이|은|도)?(안|없)/], asleep: ['자고 있어요', 'asleep', '안 자요', 'not asleep', /자고|자요|졸|잠/, /안자|앉아|안졸|깨어|깼/],
      },
      items: [
        ['두부', 'Dubu (tofu)', 'cat1', 'white red hat', '', '빨간색 옷을 입고 모자를 쓴 고양이예요.', 'The cat in red clothes and a hat.', /두부/], ['구름', 'Gureum (cloud)', 'cat2', 'white blue glasses flower', '', '안경을 쓰고 꽃을 든 흰색 고양이예요.', 'The white cat with glasses and a flower.', /구름/],
        ['까미', 'Kkami (inky)', 'cat3', 'black red glasses', '', '안경을 쓴 검은색 고양이예요.', 'The black cat with glasses.', /까미/], ['보리', 'Bori (barley)', 'cat4', 'black yellow hat asleep', '', '노란색 옷을 입고 자고 있는 검은색 고양이예요.', 'The black cat in yellow clothes, asleep.', /보리/],
        ['호두', 'Hodu (walnut)', 'cat5', 'brown blue hat flower', '', '모자를 쓰고 꽃을 들고 있어요.', 'Wearing a hat and holding a flower.', /호두/], ['콩이', 'Kongi (little bean)', 'cat6', 'brown yellow asleep', '', '자고 있는 갈색 고양이예요.', 'The brown cat that is asleep.', /콩이/],
      ] },
  ];
  for (const r of rounds) r.items = r.items.map(([ko, en, pic, yes, maybe, m, men, name, why]) => ({ ko, en, pic, yes: yes.split(' '), maybe: maybe ? maybe.split(' ') : [], m, men, name, why }));

  // Is a clue true of a picture? true, false, or null when it could be either.
  const holds = (x, id) => x.yes.includes(id) ? true : x.maybe.includes(id) ? null : false;
  // Find every clue in a sentence, part by part, so "not meat, and spicy" keeps its two halves apart.
  function clues(r, text) {
    const found = {}, parts = text.replace(/([가-힣]+(지만|고|데|서|요|니다))(?=\s)|[.,!?~]+/g, (x, a) => (a || '') + '|').split('|').map(s => s.replace(/\s+/g, '')).filter(Boolean);
    for (let s of parts) for (const [id, c] of Object.entries(rounds[r].clues)) {
      const n = s.match(c[5]), y = !n && s.match(c[4]); if (!n && !y) continue;
      found[id] = !n; if (/beef|pork|medicine|fruit/.test(id)) { s = s.replace((n || y)[0], ''); if (y && /beef|pork/.test(id)) found.meat = true; }
    }
    return found;
  }
  const line = (r, id, yes) => { const c = rounds[r].clues[id]; return yes ? [c[0], c[1]] : [c[2], c[3]]; };
  // What the listener makes of it. kind: got (they know), more (still several left), same (true, but no help), untrue, named, lost.
  function hear(r, i, text, out = []) {
    const R = rounds[r], x = R.items[i];
    if (x.name.test(text.replace(/\s+/g, ''))) return { kind: 'named' };
    let found = clues(r, text), fixed;
    if (!Object.keys(found).length) for (const t of FX.readings(text, all[r])) { found = clues(r, t); if (Object.keys(found).length) { fixed = t; break; } }
    const ids = Object.keys(found); if (!ids.length) return { kind: 'lost' };
    const bad = ids.find(id => holds(x, id) === !found[id]);
    if (bad) return { kind: 'untrue', bad, fixed, wrong: R.items.findIndex((y, j) => !out.includes(j) && ids.every(id => holds(y, id) === found[id] || holds(y, id) === null)), truth: line(r, bad, !found[bad]) };
    const gone = R.items.map((_, j) => j).filter(j => j !== i && (out.includes(j) || ids.some(id => holds(R.items[j], id) === !found[id])));
    return { kind: gone.length === 5 ? 'got' : gone.length > out.length ? 'more' : 'same', out: gone, said: ids.map(id => line(r, id, found[id])), fixed };
  }
  // Things that are true and would rule something out, the most useful first.
  function help(r, i, out = []) {
    const R = rounds[r], x = R.items[i], left = R.items.filter((_, j) => j !== i && !out.includes(j));
    return Object.keys(R.clues).map(id => { const v = holds(x, id); return [v === null ? 0 : left.filter(y => holds(y, id) === !v).length + (v ? .5 : 0), id, v]; }).filter(c => c[0] >= 1).sort((a, b) => b[0] - a[0]).slice(0, 3).map(([, id, v]) => line(r, id, v));
  }
  const all = rounds.map((R, r) => Object.keys(R.clues).flatMap(id => [line(r, id, true)[0], line(r, id, false)[0]]));
  const yo = k => k + ((k.charCodeAt(k.length - 1) - 0xAC00) % 28 ? '이요' : '요');
  const got = x => [`아, 알겠어요! ${yo(x.ko)}!`, `Ah, got it! ${x.en[0].toUpperCase() + x.en.slice(1)}!`];
  const SAY = { ask: ['뭐예요? 말해 주세요!', 'What is it? Tell me!'], more: ['음, 조금 더 말해 주세요.', 'Hmm, tell me a bit more.'], same: ['아직 잘 모르겠어요.', "I still can't tell."], untrue: ['이거예요?', 'Is it this one?'], lost: ['네? 다시 한번 말씀해 주세요.', 'Sorry? Could you say that again?'] };
  // [scene of the speaker or r, Korean, English]
  const lines = rounds.flatMap((R, r) => [...Object.keys(R.clues).filter(id => id !== 'wipe').flatMap(id => [line(r, id, true), line(r, id, false)]).map(l => ['r', ...l]), ...R.items.map(x => ['r', x.m, x.men]), ...R.items.map(x => [R.host, ...got(x)]), ...Object.values(SAY).map(l => [R.host, ...l])]);
  // Added later, so recorded after everything else.
  const lines2 = [true, false].map(v => ['r', ...line(2, 'wipe', v)]);
  return { rounds, holds, clues, hear, help, got, SAY, line, lines, lines2 };
})();
if (typeof module !== 'undefined') module.exports = GUESS;
