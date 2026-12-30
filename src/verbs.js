// Verb changes: from the dictionary form to what people really say, one kind of verb at a time. No page code here.
const VERBS = (() => {
  const FX = typeof FIX === 'undefined' ? require('./fix.js') : FIX, RO = typeof roman === 'undefined' ? require('./roman.js') : roman, EV = typeof everyday === 'undefined' ? require('./logic.js').everyday : everyday;
  const NOW = ['Now', 'Then'], ASK = ['Polite: 세요', 'Formal: ㅂ니다'];
  // verb | meaning | first form | in English | second form | in English | sentence | in English | two wrong shapes, each with its reason | how it is built
  // Reasons. v: wrong vowel. m: no 아 or 어. k: the change is missing. o: changed, but this verb is regular. p: 아요 after a past. j: joined too much. s: 하다. u: 으 is missing. a: 아 or 어 before 세요.
  const table = t => t.trim().split('\n').map(l => { const x = l.split('|').map(y => y.trim()); return { d: x[0], en: x[1], f: [x[2], x[4]], fe: [x[3], x[5]], s: x[6], se: x[7], no: x[8].split(',').map(w => [w.slice(1), w[0]]), how: x[9], odd: x[10] || '' }; });
  const rounds = [
    { name: 'Right now', sub: '가다 → 가요', forms: NOW, tip: 'Take off 다 and look at the last vowel. ㅏ or ㅗ takes 아요, anything else takes 어요, and 하다 becomes 해요. When two vowels meet, they join: 보 + 아요 = 봐요.',
      tell: 'Last vowel ㅏ or ㅗ: 아요. Anything else: 어요. 하다: 해요.', v: table(`
가다|go|가요|I go|갔어요|I went|저는 학교에 [가요].|I go to school.|k가아요,v거요|가 + 아요. The two ㅏ sounds become one.
보다|watch, see|봐요|I watch it|봤어요|I watched it|집에서 영화를 [봐요].|I watch films at home.|m보요,v버요|보 + 아요 → 봐요
앉다|sit|앉아요|I sit|앉았어요|I sat|저는 항상 여기 [앉아요].|I always sit here.|v앉어요,m앉요|앉 + 아요
먹다|eat|먹어요|I eat|먹었어요|I ate|회사에서 점심을 [먹어요].|I eat lunch at work.|v먹아요,m먹요|먹 + 어요
마시다|drink|마셔요|I drink|마셨어요|I drank|아침에 커피를 [마셔요].|I drink coffee in the morning.|m마시요,v마샤요|마시 + 어요 → 마셔요
배우다|learn|배워요|I learn|배웠어요|I learned|요즘 한국어를 [배워요].|I'm learning Korean these days.|m배우요,v배와요|배우 + 어요 → 배워요
읽다|read|읽어요|I read|읽었어요|I read it (before)|자기 전에 책을 [읽어요].|I read a book before bed.|v읽아요,m읽요|읽 + 어요
공부하다|study|공부해요|I study|공부했어요|I studied|도서관에서 [공부해요].|I study at the library.|m공부하요,s공부하어요|공부하 + 여요 → 공부해요`) },
    { name: 'Yesterday', sub: '오다 → 왔어요', forms: NOW, tip: 'For the past, build the now form, take off 요, and close it with ㅆ어요: 가 → 갔어요, 먹어 → 먹었어요. After that ㅆ it is always 어요, never 아요.',
      tell: 'Start from the now form: 와요 → 와 + ㅆ어요 → 왔어요.', v: table(`
오다|come|와요|I come|왔어요|I came|어제 한국에 [왔어요].|I came to Korea yesterday.|k오았어요,p왔아요|와 + ㅆ어요
만나다|meet|만나요|I meet them|만났어요|I met them|주말에 친구를 [만났어요].|I met a friend at the weekend.|p만났아요,k만나았어요|만나 + ㅆ어요
사다|buy|사요|I buy it|샀어요|I bought it|시장에서 과일을 [샀어요].|I bought fruit at the market.|v사었어요,p샀아요|사 + ㅆ어요
기다리다|wait|기다려요|I wait|기다렸어요|I waited|버스를 오래 [기다렸어요].|I waited a long time for the bus.|p기다렸아요,v기다리았어요|기다려 + ㅆ어요
쉬다|rest|쉬어요|I rest|쉬었어요|I rested|어제는 집에서 [쉬었어요].|I rested at home yesterday.|v쉬았어요,j쉈어요|쉬어 + ㅆ어요
찍다|take (a photo)|찍어요|I take a photo|찍었어요|I took a photo|바다에서 사진을 [찍었어요].|I took photos at the sea.|v찍았어요,p찍었아요|찍어 + ㅆ어요
좋다|be good|좋아요|It's good|좋았어요|It was good|날씨가 정말 [좋았어요].|The weather was really good.|v좋었어요,p좋았아요|좋아 + ㅆ어요
운동하다|exercise|운동해요|I exercise|운동했어요|I exercised|아침에 [운동했어요].|I exercised in the morning.|p운동했아요,s운동하었어요|운동해 + ㅆ어요`) },
    { name: 'ㅡ disappears', sub: '바쁘다 → 바빠요', forms: NOW, tip: 'When a verb ends in ㅡ, that ㅡ drops before 아 or 어. Then look at the vowel before it: ㅏ or ㅗ takes ㅏ, anything else takes ㅓ. With no vowel before it, use ㅓ.',
      keep: 'ㅡ is too weak to stay in front of 아 or 어, so it drops', tell: 'Cover the ㅡ and look at the vowel before it. 바쁘다: ㅏ, so 바빠요. 예쁘다: ㅖ, so 예뻐요. 쓰다: nothing before it, so 써요.', v: table(`
바쁘다|busy|바빠요|I'm busy|바빴어요|I was busy|오늘은 조금 [바빠요].|I'm a little busy today.|k바쁘어요,v바뻐요|바ㅃ + 아요
아프다|hurt, be ill|아파요|It hurts|아팠어요|It hurt|배가 [아파요].|My stomach hurts.|v아퍼요,k아프어요|아ㅍ + 아요
나쁘다|bad|나빠요|It's bad|나빴어요|It was bad|오늘 공기가 [나빠요].|The air is bad today.|k나쁘어요,v나뻐요|나ㅃ + 아요
배고프다|hungry|배고파요|I'm hungry|배고팠어요|I was hungry|벌써 [배고파요].|I'm hungry already.|v배고퍼요,k배고프어요|배고ㅍ + 아요
예쁘다|pretty|예뻐요|It's pretty|예뻤어요|It was pretty|이 카페가 정말 [예뻐요].|This café is really pretty.|v예빠요,k예쁘어요|예ㅃ + 어요
크다|big|커요|It's big|컸어요|It was big|이 옷은 너무 [커요].|These clothes are too big.|k크어요,v카요|ㅋ + 어요
쓰다|write, use|써요|I write it|썼어요|I wrote it|여기에 이름을 [써요].|You write your name here.|k쓰어요,v싸요|ㅆ + 어요
끄다|turn off|꺼요|I turn it off|껐어요|I turned it off|자기 전에 불을 [꺼요].|I turn off the light before bed.|v까요,k끄어요|ㄲ + 어요`) },
    { name: 'ㅂ turns into 우', sub: '맵다 → 매워요', forms: NOW, tip: 'Most describing words that end in ㅂ swap it for 우 before 아 or 어: 맵다 → 매우 + 어요 → 매워요. 돕다 is special and takes 와. A few everyday verbs, such as 입다, keep their ㅂ.',
      keep: 'ㅂ turns into 우 here', over: 'ㅂ', like: '맵다', tell: 'A describing word that ends in ㅂ almost always changes. 입다 (wear), 잡다 (catch) and 좁다 (narrow) keep it.', v: table(`
맵다|spicy|매워요|It's spicy|매웠어요|It was spicy|이 김치는 너무 [매워요].|This kimchi is too spicy.|k맵어요,v매와요|매우 + 어요
춥다|cold (weather)|추워요|It's cold|추웠어요|It was cold|밖이 정말 [추워요].|It's really cold outside.|k춥어요,v추와요|추우 + 어요
덥다|hot (weather)|더워요|It's hot|더웠어요|It was hot|여름에는 아주 [더워요].|It's very hot in summer.|v더와요,k덥어요|더우 + 어요
어렵다|difficult|어려워요|It's difficult|어려웠어요|It was difficult|한국어 발음이 [어려워요].|Korean pronunciation is difficult.|k어렵어요,v어려와요|어려우 + 어요
쉽다|easy|쉬워요|It's easy|쉬웠어요|It was easy|이 문제는 [쉬워요].|This question is easy.|v쉬와요,k쉽어요|쉬우 + 어요
무겁다|heavy|무거워요|It's heavy|무거웠어요|It was heavy|제 가방이 [무거워요].|My bag is heavy.|k무겁어요,v무거와요|무거우 + 어요
돕다|help|도와요|I help|도왔어요|I helped|주말에 엄마를 [도와요].|I help my mum at the weekend.|k돕아요,v도워요|도오 + 아요. 돕다 takes 오, not 우|odd
입다|wear|입어요|I wear it|입었어요|I wore it|명절에 한복을 [입어요].|I wear a hanbok on holidays.|o이워요,v입아요|입 + 어요. This one is regular|reg`) },
    { name: 'ㄷ turns into ㄹ', sub: '듣다 → 들어요', forms: NOW, tip: 'Three very common verbs swap ㄷ for ㄹ before a vowel: 듣다 (listen), 걷다 (walk) and 묻다 (ask). The others you will meet, such as 받다 and 닫다, keep their ㄷ.',
      keep: 'ㄷ turns into ㄹ before a vowel in this verb', over: 'ㄷ', like: '듣다', tell: 'Learn the three that change: 듣다, 걷다, 묻다 (ask). 받다, 닫다, 믿다 and 얻다 stay the same.', v: table(`
듣다|listen, hear|들어요|I listen|들었어요|I listened|저는 매일 음악을 [들어요].|I listen to music every day.|k듣어요,v들아요|들 + 어요
걷다|walk|걸어요|I walk|걸었어요|I walked|저녁마다 공원을 [걸어요].|I walk in the park every evening.|k걷어요,v걸아요|걸 + 어요
묻다|ask|물어요|I ask|물었어요|I asked|모르면 친구한테 [물어요].|If I don't know, I ask a friend.|v물아요,k묻어요|물 + 어요
받다|receive|받아요|I get it|받았어요|I got it|생일에 선물을 [받아요].|I get presents on my birthday.|o발아요,v받어요|받 + 아요. This one is regular|reg
닫다|close|닫아요|I close it|닫았어요|I closed it|추워서 창문을 [닫아요].|I close the window because it's cold.|v닫어요,o달아요|닫 + 아요. This one is regular|reg
믿다|believe, trust|믿어요|I believe you|믿었어요|I believed you|저는 제 친구를 [믿어요].|I trust my friend.|o밀어요,v믿아요|믿 + 어요. This one is regular|reg`) },
    { name: '르 doubles its ㄹ', sub: '모르다 → 몰라요', forms: NOW, tip: 'Verbs that end in 르 lose the ㅡ and gain an extra ㄹ: 모르다 → 몰 + 라요. The vowel before 르 decides between 라 and 러. 들르다 (stop by) already has two ㄹ, so it only loses the ㅡ.',
      keep: '르 loses its ㅡ and the ㄹ doubles', tell: 'Look at the vowel before 르. 모르다: ㅗ, so 몰라요. 부르다: ㅜ, so 불러요.', v: table(`
모르다|not know|몰라요|I don't know|몰랐어요|I didn't know|저는 그 사람을 [몰라요].|I don't know that person.|k모르어요,v몰러요|몰 + 라요
부르다|call, sing|불러요|I sing|불렀어요|I sang|노래방에서 노래를 [불러요].|I sing at the singing room.|v불라요,k부르어요|불 + 러요
고르다|choose|골라요|I choose it|골랐어요|I chose it|선물을 천천히 [골라요].|I take my time choosing a present.|k고르어요,v골러요|골 + 라요
빠르다|fast|빨라요|It's fast|빨랐어요|It was fast|지하철이 더 [빨라요].|The subway is faster.|v빨러요,k빠르어요|빨 + 라요
다르다|different|달라요|It's different|달랐어요|It was different|두 개가 조금 [달라요].|The two are a little different.|k다르어요,v달러요|달 + 라요
누르다|press|눌러요|I press it|눌렀어요|I pressed it|내릴 때 버튼을 [눌러요].|You press the button when you get off.|v눌라요,k누르어요|눌 + 러요
들르다|stop by|들러요|I stop by|들렀어요|I stopped by|집에 갈 때 편의점에 [들러요].|I stop by the convenience store on my way home.|k들르어요,v들라요|들ㄹ + 어요. Only the ㅡ drops|odd`) },
    { name: 'ㄹ drops out', sub: '살다 → 사세요', forms: ASK, tip: 'ㄹ stays before 아 and 어: 살아요. But it drops before ㄴ, ㅂ and ㅅ, so you hear 사세요? and 삽니다. Other consonants stay and need 으 before 세요: 앉으세요.',
      keep: 'ㄹ drops before ㅅ and ㅂ, and it never takes 으', tell: 'Stem ends in ㄹ: take it off, then add 세요 or ㅂ니다. Any other consonant: add 으세요 or 습니다.', v: table(`
살다|live|사세요|Do you live here?|삽니다|I live here|지금 어디에 [사세요]?|Where do you live now?|k살으세요,k살세요|사 + 세요
알다|know|아세요|Do you know it?|압니다|I know it|이 노래를 [아세요]?|Do you know this song?|k알으세요,k알세요|아 + 세요
만들다|make|만드세요|Do you make it?|만듭니다|I make it|김치를 직접 [만드세요]?|Do you make your own kimchi?|k만들으세요,k만들세요|만드 + 세요
열다|open|여세요|Please open it|엽니다|I open it|더우면 창문을 [여세요].|Please open the window if you're hot.|k열으세요,k열세요|여 + 세요
팔다|sell|파세요|Do you sell it?|팝니다|We sell it|여기 우산도 [파세요]?|Do you sell umbrellas here too?|k팔으세요,k팔세요|파 + 세요
놀다|have fun, hang out|노세요|Please have fun|놉니다|I have fun|주말에 재미있게 [노세요].|Have fun at the weekend.|k놀으세요,k놀세요|노 + 세요
앉다|sit|앉으세요|Please sit down|앉습니다|I sit|여기 편하게 [앉으세요].|Please sit here and make yourself comfortable.|u앉세요,a앉아세요|앉 + 으세요. This one is regular|reg
읽다|read|읽으세요|Please read it|읽습니다|I read it|이 안내문을 [읽으세요].|Please read this notice.|u읽세요,a읽어세요|읽 + 으세요. This one is regular|reg`) },
    { name: 'ㅅ drops out', sub: '낫다 → 나아요', forms: NOW, tip: 'In 낫다 (get better), 붓다 (swell) and 짓다 (build), ㅅ drops before a vowel. The two vowels it leaves stay apart: 나아요, not 나요. 씻다, 웃다 and 벗다 keep their ㅅ.',
      keep: 'ㅅ drops before a vowel in this verb', over: 'ㅅ', like: '낫다', tell: 'Learn the three that change: 낫다, 붓다, 짓다. Everyday ones such as 씻다, 웃다 and 벗다 stay the same.', v: table(`
낫다|get better|나아요|It gets better|나았어요|It got better|약을 먹으면 금방 [나아요].|If you take medicine, you get better soon.|k낫아요,j나요|나 + 아요
붓다|swell|부어요|It swells|부었어요|It swelled|라면을 먹고 자면 얼굴이 [부어요].|If I eat ramyeon and go to bed, my face swells.|j붜요,k붓어요|부 + 어요
짓다|build|지어요|They build it|지었어요|They built it|집 앞에 건물을 [지어요].|They're putting up a building in front of my house.|k짓어요,j져요|지 + 어요
씻다|wash|씻어요|I wash|씻었어요|I washed|먼저 손을 [씻어요].|I wash my hands first.|o씨어요,v씻아요|씻 + 어요. This one is regular|reg
웃다|laugh, smile|웃어요|I laugh|웃었어요|I laughed|친구가 자주 [웃어요].|My friend laughs a lot.|v웃아요,o우어요|웃 + 어요. This one is regular|reg
벗다|take off|벗어요|I take them off|벗었어요|I took them off|집에서는 신발을 [벗어요].|We take our shoes off at home.|o버어요,v벗아요|벗 + 어요. This one is regular|reg`) },
  ];
  const all = rounds.flatMap((r, i) => r.v.map((v, j) => ({ ...v, r: i, id: `verb${i}-v${j}` })));
  // The last round mixes every kind.
  const MIX = { name: 'All mixed up', sub: 'Every kind, in any order', tip: 'Real talk doesn\'t tell you which kind of verb is coming. Look at the end of the stem, decide if it changes, then add the ending.' };
  const pick = (P, i, n) => list(i).map(v => [P.rev[v.id]?.b ?? .5, Math.random(), v]).sort((a, b) => a[0] - b[0] || a[1] - b[1]).slice(0, n).map(x => x[2]).sort(() => Math.random() - .5);
  // How it comes back in Review: build the whole sentence.
  const card = v => ({ en: `${v.se} (${v.d})`, ans: full(v).replace(/[.?]$/, '').split(' '), odd: v.no[0][0], why: v.how.endsWith('.') ? v.how : v.how + '.' });
  const list = i => i < rounds.length ? all.filter(v => v.r === i) : all;
  const ko = s => `<span lang="ko">${s}</span>`, full = v => v.s.replace(/[[\]]/g, ''), key = v => v.s.match(/\[(.+)\]/)[1];
  // Why a shape is wrong.
  function why(v, w) {
    const c = v.no.find(x => x[0] === w)?.[1], r = rounds[v.r], stem = v.d.slice(0, -1), past = v.f.indexOf(key(v)) === 1 && r.forms === NOW;
    return { v: v.odd === 'odd' && v.d === '돕다' ? `${ko('돕다')} is the odd one out. It takes ${ko('오 + 아')}, which joins into ${ko('와')}.` : v.d === '돕다' ? '' : `The wrong vowel. ${r.keep && v.odd !== 'reg' && v.r === 3 ? `${ko('우')} takes ${ko('어')}, and together they make ${ko('워')}` : `Here ${ko(stem)} takes ${ko(/[ㅏㅑㅗㅘ]/.test(vowel(v.f[0])) ? '아' : '어')}`}.`,
      m: `The ending needs ${ko('아')} or ${ko('어')} before ${ko('요')}.`, p: `After the past ${ko('ㅆ')} it is always ${ko('어요')}.`, s: `${ko('하')} always becomes ${ko(past ? '했' : '해')}.`,
      k: r.keep ? `${r.keep}.` : 'The two vowels join into one.', o: `${ko(v.d)} is regular, so its ${ko(r.over)} stays. That change is for verbs like ${ko(r.like)}.`,
      j: v.r === 1 ? `${ko('쉬')} and ${ko('어')} stay apart in writing.` : `The vowels stay apart, because ${ko('ㅅ')} used to sit between them.${w === '져요' ? ` ${ko('져요')} means "I lose".` : ''}`,
      u: `A stem that ends in a consonant needs ${ko('으')} before ${ko('세요')}.`, a: `${ko('세요')} goes on the stem itself, not on the ${ko('아요')} or ${ko('어요')} form.` }[c] || '';
  }
  // The vowel a form's 아 or 어 shows up as.
  const vowel = f => { const c = f.replace(/요$/, '').at(-1), n = c.charCodeAt(0) - 0xAC00; return 'ㅏㅐㅑㅒㅓㅔㅕㅖㅗㅘㅙㅚㅛㅜㅝㅞㅟㅠㅡㅢㅣ'[(n % 588) / 28 | 0]; };
  // What someone said or typed for one form of a verb. {ok} or {ok:false, why}.
  function check(v, n, text) {
    const f = v.f[n], o = v.f[1 - n], r = rounds[v.r], clean = s => s.replace(/[.,!?~]/g, ' ').trim();
    const has = w => [text, EV(text)].some(t => { const a = clean(t).split(/\s+/); return a.includes(w) || a.slice(-2).join('') === w || a.join('') === w; });
    const no = w => ({ ok: false, why: why(v, w) || 'Not quite the shape yet.', said: w });
    const other = () => ({ ok: false, why: `${ko(o)} is "${v.fe[1 - n]}". This time it is "${v.fe[n]}".` });
    const dict = () => ({ ok: false, why: `${ko(v.d)} is the dictionary form. Take off ${ko('다')} and change the ending.` });
    if (!FX.hangul(text)) {
      const c = [f, o, ...v.no.map(x => x[0]), v.d], hit = FX.nearest(text, c);
      return !hit ? { ok: false, why: '' } : hit === f ? { ok: true } : hit === o ? other() : hit === v.d ? dict() : no(hit);
    }
    if (clean(text).split(/\s+/).includes(f)) return { ok: true };
    if (r.forms === ASK && n === 1 && has(o)) return other();
    if (has(f)) return { ok: true };
    if (has(o)) return other();
    const bad = v.no.find(x => has(x[0])); if (bad) return no(bad[0]);
    if (has(v.d)) return dict();
    // Speech recognition may write another word that sounds just the same: 낳아요 for 나아요.
    const last = clean(text).split(/\s+/).at(-1); if (RO(last) === RO(f) || last.replace(/^이쁘?/, '예').replace(/^이뻐/, '예뻐') === f || last.replace(/^이뻤/, '예뻤') === f) return { ok: true };
    if (r.forms === ASK && last === v.d.slice(0, -1).replace(/$/, '') + (/[ㅏㅑㅗ]/.test(vowel(v.d.slice(0, -1) + '요')) ? '아요' : '어요')) return { ok: false, why: `${ko(last)} is the everyday form. This time use ${n ? `the formal ${ko('ㅂ니다')}` : ko('세요')}.` };
    // The same mistake in the other tense: 맵었어요.
    const st = v.d.slice(0, -1); if (v.odd !== 'reg' && r.keep && last.startsWith(st) && !f.startsWith(st)) return { ok: false, why: `${r.keep}.` };
    return { ok: false, why: '' };
  }
  return { rounds: [...rounds, MIX], all, list, pick, card, why, check, full, key, lines: all.flatMap(v => [['r', v.f[0], v.fe[0]], ['r', v.f[1], v.fe[1]], ['r', full(v), v.se]]) };
})();
if (typeof module !== 'undefined') module.exports = VERBS;
