// Builds the printable grammar sheet (docs/grammar.html). print.js turns it into docs/grammar.pdf.
const { SCENES, joinTiles } = require('./scenes.js'), roman = require('./roman.js'), PATH = require('./path.js');
// Korean in [brackets] is the part to notice. ~x~ is a wrong form.
const ko = t => `<b class="k" lang="ko">${t.replace(/\[(.+?)\]/g, '<i>$1</i>')}</b>`;
const row = ([a, b, c]) => `<tr><td>${ko(a)}</td><td class="r">${roman(a.replace(/[\[\]]/g, ''))}</td><td>${b}${c ? `<small>${c}</small>` : ''}</td></tr>`;
const ex = rows => `<table class="ex">${rows.map(row).join('')}</table>`;
const bad = (no, yes, why) => `<li><span class="no" lang="ko">${no}</span> <span class="yes" lang="ko">${yes}</span><small>${why}</small></li>`;
const box = (n, title, lead, body) => `<section><h2><span>${n}</span>${title}</h2><p>${lead}</p>${body}</section>`;

const PAIRS = [
  ['은 / 는', 'eun / neun', 'topic: "as for..."', '물은', '커피는'],
  ['이 / 가', 'i / ga', 'subject: who or what', '물이', '커피가'],
  ['을 / 를', 'eul / reul', 'object: what you do it to', '물을', '커피를'],
  ['과 / 와', 'gwa / wa', '"and", "with" (more written)', '물과', '커피와'],
  ['이랑 / 랑', 'i-rang / rang', '"and", "with" (casual)', '물이랑', '커피랑'],
  ['으로 / 로', 'eu-ro / ro', 'to, by, choosing', '집으로', '버스로'],
  ['이에요 / 예요', 'i-e-yo / ye-yo', 'am, is, are', '물이에요', '커피예요'],
];
const WATCH = {
  'Describing things': 'Words with 있다 take 는: 맛있는 빵. ㅂ often becomes 우: 맵다 → 매운.', 'Making a choice': 'After ㄹ use 로, not 으로: 라벨로.', "Saying what you'll do": 'Only for yourself (I, we). Said "kke-yo".',
  'Going somewhere': 'ㄹ again: 서울로, not 서울으로.', 'At and from': 'For just being somewhere, use 에.', 'Asking someone to do it': 'On its own, 기다려요 is not a request. Add 주세요.',
  "Have and don't have": 'Takes 이/가, not 을/를: 시간이 있어요.', 'Marking what you mean': '저 + 가 is 제가. 누구 + 가 is 누가.', 'This and that': 'Joins nouns only. For actions, use -고.', Prices: '10,000 is 만, not 일만. 1,000 is 천.',
  'What you do it to': 'Not before 있어요, 없어요 or 좋아요.', 'Saying not': 'With noun + 하다, 안 goes in the middle: 공부 안 해요.', 'Saying what you want to do': 'For I and you. For others: -고 싶어 해요.', 'Polite requests': 'Never about yourself: 저는 가요, not 저는 가세요.',
  'Asking where it is': 'Spelling: 예요, but always 아니에요.', 'In, on, to and at a time': 'No 에 after 오늘, 내일, 어제 or 지금.', 'If and when': 'After ㄹ add only 면: 만들면.', 'What you have to do': '돼요, not 되요.',
  'Saying what you are talking about': 'It replaces 이/가 and 을/를. It never sits next to them.', 'Talking about the past': '듣다 → 들었어요, 쓰다 → 썼어요.', 'Saying what you can do': 'After ㄹ, just add 수: 만들 수 있어요.', 'Giving a reason': 'No past before 서: 맛있어서 먹었어요.', 'Saying but': 'The past is fine here: 비쌌지만.',
};
const UNIT_WATCH = ['ㅏ, ㅗ take 아요. Others take 어요. 하다 → 해요.', 'Not 없어요, which is "there isn\'t".', 'Replaces 은/는, 이/가, 을/를. Joins 에: 일요일에도.', '"My" is 제, not 저.', 'Places start with 에서: 여기에서 명동까지.', 'Past on the last verb only: 먹고 갔어요.', 'Before: 먹기 전에. After: 먹은 후에.', 'Replaces 을/를, 이/가. Joins 에: 아침에만.', '갈까요? is "shall we". 갈게요 is "I\'ll go".', 'Only with 가다, 오다 and other moving verbs.', '못 is "can\'t". 안 is "don\'t".', '과 after a consonant, 와 after a vowel.', 'ㅂ turns into 우: 추울 거예요.', 'Works with any verb: 타려고 해요.', 'Use before "let\'s" or a request, not 아서.', 'Join the stem: 피곤하겠어요.', 'For people only. Places take 에.', 'Goes on the one you compare with.', 'Never about yourself. 있다 → 계시다.', 'For respect: -고 계세요.', 'Questions end in 까: 있습니까?', '"Please don\'t": -지 마십시오.', 'Can sound bossy to older people.', 'Past goes on 않다: 오지 않았어요.'];
const all = Object.values(SCENES).flatMap(s => s.grammar);
for (const g of all) if (!WATCH[g.name]) throw Error('no note for ' + g.name);
const Q = [['저__ 학생이에요.', '는', "I'm a student."], ['화장실__ 어디예요?', '이', 'Where is the toilet? (은 also works)'], ['비빔밥__ 먹었어요.', '을', 'I ate bibimbap.'], ['시간__ 없어요.', '이', "I don't have time."], ['친구__ 만나요.', '를', 'I meet a friend.'], ['빵__ 커피', '과', 'bread and coffee (written)'],
  ['카페__ 일해요.', '에서', 'I work at a café.'], ['지금 카페__ 있어요.', '에', "I'm at a café now."], ['서울__ 가 주세요.', '로', 'To Seoul, please.'], ['누__ 왔어요?', '가', 'Who came?'], ['고기__ 안 먹어요. 생선__ 먹어요.', '는, 은', "I don't eat meat. Fish, I do."], ['커피__ 좋아해요.', '를', 'I like coffee.']];

module.exports = () => `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Korean grammar sheet | Dongne</title>
<link href="https://fonts.googleapis.com/css2?family=Jua&family=Nanum+Gothic:wght@400;700;800&display=swap" rel="stylesheet">
<style>
@page{size:A4;margin:12mm 13mm}
*{box-sizing:border-box}body{margin:0 auto;max-width:800px;padding:20px 16px 40px;font:14px/1.5 "Nanum Gothic",sans-serif;color:#2e1019;background:#fff}
h1,h2{font-family:Jua,"Nanum Gothic",sans-serif;font-weight:400;margin:0;line-height:1.2}h1{font-size:28px}h2{font-size:19px;margin:0 0 4px}h2 span{color:#b81f3d;margin-right:8px}
p{margin:0 0 8px}small{display:block;font-size:12px;color:#5d3a45}.top{display:flex;justify-content:space-between;align-items:center;gap:16px;flex-wrap:wrap;margin-bottom:12px}.top p{margin:4px 0 0}
.act{display:flex;gap:8px;flex-wrap:wrap}.act a,.act button{font:16px Jua,sans-serif;padding:10px 16px;border:2px solid #4b1a2a;border-radius:16px;background:#fff;color:#4b1a2a;text-decoration:none;cursor:pointer}.act .go{background:#d92b4b;color:#fff}
section{margin:0 0 18px;break-inside:avoid}table{border-collapse:collapse;width:100%}td,th{padding:4px 8px 4px 0;text-align:left;vertical-align:top;border-bottom:1px solid #dcc9cf}th{font-weight:700;font-size:12px;border-bottom:2px solid #4b1a2a}
.k{font-size:16px;font-weight:700;word-break:keep-all}.k i{font-style:normal;color:#b81f3d;border-bottom:2px solid #b81f3d}.r{font-size:12px;color:#5d3a45}.ex td:nth-child(1){width:37%}.ex td:nth-child(2){width:27%}
.duo{display:grid;grid-template-columns:1fr 1fr;gap:4px 24px}.duo h3{font-size:14px;margin:0}.duo ul{margin:2px 0 8px;padding-left:18px}
.fix{list-style:none;margin:6px 0 0;padding:0;display:grid;grid-template-columns:1fr 1fr;gap:6px 24px}.fix li{break-inside:avoid}.no{text-decoration:line-through;color:#6d5159;margin-right:8px}.yes{font-weight:700;font-size:15px}.yes:before{content:"→ ";font-weight:400}
.pat td:nth-child(1){width:25%}.pat td:nth-child(2){width:41%}.pat tr{break-inside:avoid}thead{display:table-header-group}.pat .k{font-size:14px}.pat td:nth-child(2) small{margin-bottom:2px}.pat br{display:none}
ol{margin:0;padding-left:24px;columns:2;column-gap:28px}ol li{break-inside:avoid;margin-bottom:7px}.gap{display:inline-block;width:42px;border-bottom:1.5px solid #2e1019;height:1em}.ans{margin-top:10px;font-size:12px}.new{break-before:page}
@media print{.pat br{display:inline}body{padding:0;max-width:none;font-size:11.5px;line-height:1.42}.act{display:none}h1{font-size:24px}h2{font-size:16px}.k{font-size:13.5px}small,.r,th,.ans{font-size:11px}.pat td:nth-child(2) small{display:inline;margin-left:8px}.pat td:nth-child(2){width:47%}.pat td:nth-child(1){width:24%}.pat td{padding:1.5px 12px 1.5px 0;word-break:keep-all}.yes{font-size:12.5px}.duo h3{font-size:12px}.pat .k{font-size:12px}section{margin-bottom:13px}td,th{padding-top:3px;padding-bottom:3px}*{-webkit-print-color-adjust:exact;print-color-adjust:exact}}
@media(max-width:560px){.duo,.fix{grid-template-columns:1fr}ol{columns:1}.ex .r{display:none}.ex td:nth-child(1){width:52%}.pat td,.pat th{display:block;width:auto!important;border:0}.pat thead{display:none}.pat tr{display:block;border-bottom:1px solid #dcc9cf;padding:8px 0}}
</style></head><body>
<div class="top"><div><h1>Korean grammar sheet</h1><p>The particles people mix up, and every pattern in Dongne so far.</p></div><div class="act"><a class="go" href="grammar.pdf" download="Korean grammar sheet.pdf">Download the PDF</a><button onclick="print()">Print</button></div></div>

${box(1, 'Which shape do I use?', 'Look at the last block of the word before it. Does it end in a consonant at the bottom, like <b lang="ko">물</b>, or in a vowel, like <b lang="ko">커피</b>? The particle joins straight on, with no space.', `<table><thead><tr><th>Particle</th><th>Say</th><th>Job</th><th>After a consonant</th><th>After a vowel</th></tr></thead>${PAIRS.map(([a, r, j, c, v]) => { const [x, y] = a.split(' / '); return `<tr><td>${ko(a)}</td><td class="r">${r}</td><td>${j}</td><td>${ko(c.replace(new RegExp(x + '$'), '[$&]'))}</td><td>${ko(v.replace(new RegExp(y + '$'), '[$&]'))}</td></tr>`; }).join('')}</table>
<p style="margin-top:6px"><b>Two odd ones.</b> <b lang="ko">과/와</b> looks backwards: the one that starts with a consonant goes after a consonant. <b lang="ko">(으)로</b> treats a final ㄹ like a vowel: <b lang="ko">서울로, 지하철로</b>.</p>`)}

${box(2, '은/는 or 이/가? <small style="display:inline">(eun/neun or i/ga)</small>', 'The hardest pair, because English has no match. Ask yourself: am I pointing out <b>who or what</b>, or am I <b>saying something about</b> a thing we both have in mind?', `<div class="duo"><div><h3>이/가 points it out</h3><ul><li>answers "who?" or "which one?"</li><li>something new in the conversation</li><li>with 있어요, 없어요, 좋아요, 아니에요</li></ul></div><div><h3>은/는 talks about it</h3><ul><li>introducing yourself, general facts</li><li>something already mentioned</li><li>contrast: this one, but not that one</li></ul></div></div>${ex([['누[가] 왔어요? 민지[가] 왔어요.', 'Who came? Minji came.', 'The answer is the new part.'], ['민지[는] 뭐 해요? 민지[는] 자요.', "What's Minji doing? She's sleeping.", 'Minji is known. "Sleeping" is the news.'], ['저[는] 학생이에요.', "I'm a student.", 'As for me, ...'], ['물[이] 없어요.', "There's no water.", ''], ['커피[는] 좋아해요. 차[는] 안 좋아해요.', "Coffee, I like. Tea, I don't.", 'Contrast. Here 는 replaces 를.']])}`)}

${box(3, '이/가 or 을/를? <small style="display:inline">(i/ga or eul/reul)</small>', '이/가 marks the one <b>doing or being</b>. 을/를 marks the thing it is <b>done to</b>. The trap is that some English objects are subjects in Korean.', ex([['친구[가] 빵[을] 먹어요.', 'My friend eats bread.', 'friend = doer, bread = eaten'], ['커피[가] 좋아요.', 'I like coffee.', '좋다, "to be good", describes the coffee'], ['커피[를] 좋아해요.', 'I like coffee.', '좋아하다, "to like", is something you do'], ['시간[이] 있어요?', 'Do you have time?', 'Literally "does time exist?"'], ['친구[를] 만나요. 버스[를] 타요.', 'I meet a friend. I take the bus.', 'No 에 or 하고 needed']]))}

<div class="new"></div>
${box(4, '와/과, 하고, (이)랑: three ways to say "and"', 'All three join nouns and also mean "with". The difference is mostly how formal you sound. For speaking, 하고 is always safe and never changes shape.', ex([['커피[와] 빵, 빵[과] 커피', 'coffee and bread, bread and coffee', 'writing, speeches'], ['커피[하고] 빵 주세요.', 'Coffee and bread, please.', 'everyday speech'], ['친구[랑] 갔어요. 동생[이랑] 갔어요.', 'I went with a friend. I went with my younger sibling.', 'casual speech']]))}

${box(5, '에 or 에서? <small style="display:inline">(e or e-seo)</small>', '<b>에</b> is a point: being there, going there, a time. <b>에서</b> is where an action happens, or where something starts.', ex([['카페[에] 있어요. 카페[에] 가요.', "I'm at the café. I'm going to the café.", 'being, going'], ['카페[에서] 일해요.', 'I work at the café.', 'doing something there'], ['싱가포르[에서] 왔어요.', "I'm from Singapore.", 'starting point'], ['세 시[에] 만나요.', "Let's meet at three.", 'time']]))}

${box(6, 'Common mistakes', '', `<ul class="fix">${[
  bad('저가 할게요', '제가 할게요', 'I\'ll do it. 저 + 가 = 제가, 나 + 가 = 내가.'), bad('누구가 왔어요?', '누가 왔어요?', 'Who came? 누구 + 가 = 누가.'),
  bad('저는이 학생이에요', '저는 학생이에요', 'One marker per word. 은/는 replaces 이/가 and 을/를.'), bad('물을 있어요?', '물이 있어요? / 물 있어요?', 'Is there water? Dropping it in speech is natural.'),
  bad('학생을 아니에요', '학생이 아니에요', "I'm not a student. 아니에요 takes 이/가."), bad('친구에 만나요', '친구를 만나요', 'I meet a friend. Same with 버스를 타요, I take the bus.'),
  bad('서울으로 가요', '서울로 가요', 'To Seoul. ㄹ takes 로.'), bad('내일에 가요', '내일 가요', "I'm going tomorrow. No 에 after 오늘, 내일, 어제, 지금."),
  bad('안 공부해요', '공부 안 해요', "I don't study. 안 goes just before 해요."), bad('맛있은 빵', '맛있는 빵', 'Tasty bread. 있다 and 없다 words take 는.'),
  bad('저는 가세요', '저는 가요', 'I go. -(으)세요 honours other people, never yourself.'), bad('맛있었어서 먹었어요', '맛있어서 먹었어요', 'It was tasty, so I ate it. No past before 서.'),
  bad('삼 시 서른 분', '세 시 삼십 분', '3:30. Hours use 하나, 둘, 셋. Minutes use 일, 이, 삼.'), bad('커피 두 주세요', '커피 두 잔 주세요', 'Two coffees. Numbers need a counter: 잔, 개, 명.')].join('')}</ul>`)}

${box(7, 'Verbs that change before 아/어', '', `<table><thead><tr><th>Ends in</th><th>What happens</th><th>Examples</th></tr></thead>${[['ㅂ', 'usually turns into 우', '맵다 → 매워요, 춥다 → 추워요', '입다 → 입어요 stays regular'], ['ㄷ', 'sometimes turns into ㄹ', '듣다 → 들어요, 걷다 → 걸어요', '받다 → 받아요 stays regular'], ['ㅡ', 'drops', '쓰다 → 써요, 바쁘다 → 바빠요', ''], ['르', 'becomes ㄹ + 라 or 러', '모르다 → 몰라요, 부르다 → 불러요', '따르다 → 따라요, 들르다 → 들러요 only drop ㅡ'], ['하다', 'becomes 해', '일하다 → 일해요', '']].map(([a, b, c, d]) => `<tr><td>${ko(a)}</td><td>${b}</td><td>${ko(c)}${d ? `<small>${d}</small>` : ''}</td></tr>`).join('')}</table>`)}

<section class="new" style="break-inside:auto"><h2><span>8</span>Every pattern in the app</h2><p>"Verb" means the dictionary form without 다: 먹다 → 먹. An (으) appears only after a consonant other than ㄹ.</p><table class="pat"><thead><tr><th>Pattern</th><th>Examples</th><th>Watch out</th></tr></thead>${all.map(g => `<tr><td><b class="k" lang="ko">${g.form}</b><small>${g.name}</small></td><td>${g.d.slice(0, 2).map(d => `<b class="k" lang="ko">${joinTiles(d[1])}</b><small>${d[0]}</small>`).join('<br>')}</td><td>${WATCH[g.name]}</td></tr>`).join('')}${PATH.UNITS.flatMap(u => u.grammar).map((g, i) => `<tr><td><b class="k" lang="ko">${g.form}</b><small>${g.name}</small></td><td>${g.d.slice(0, 2).map(d => `${ko(PATH.dot(d[1]))}<small>${d[0]}</small>`).join('<br>')}</td><td>${g.watch || UNIT_WATCH[i]}</td></tr>`).join('')}</table></section>

${box(9, 'Try it', 'Fill in the missing particle.', `<ol>${Q.map(([q, , e]) => `<li><b class="k" lang="ko">${q.replace(/__/g, '<span class="gap"></span>')}</b><small>${e.replace(/ \(은.*/, '')}</small></li>`).join('')}</ol><p class="ans"><b>Answers</b> ${Q.map(([, a, e], i) => `${i + 1}. <span lang="ko">${a}</span>${/은 also/.test(e) ? ' (은 also works)' : ''}`).join(' &nbsp; ')}</p>`)}
<small>From Dongne, your-friendly-neighbourhood-korean.vercel.app. Not yet checked by a native speaker.</small>
</body></html>`;
