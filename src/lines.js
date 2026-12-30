// Lists every line the app can speak, straight from the lesson content, so audio never drifts from the text.
// Audio files are numbered by position here: only ever add new stops at the end.
const {CAFE,...L}=require('./logic.js'),T=require('./taxi.js'),M=require('./store.js'),F=require('./restaurant.js'),R=require('./street.js'),V=require('./river.js'),X=require('./extras-data.js'),K=require('./course.js'),{SCENES,joinTiles}=require('./scenes.js');
function stop(c,extra){
  const host=new Set(extra.slice(0,2)),otter=new Set();
  c.dialog.forEach(d=>(d[0]==='o'?otter:host).add(d[1]));c.phrases.forEach(p=>host.add(p[0]));c.questions.forEach(q=>host.add(q[0]));c.grammar.forEach(g=>g.d.forEach(d=>host.add(joinTiles(d[1]))));
  extra.slice(2).forEach(x=>host.add(x));
  return [...[...host].map(t=>[c.who,t]),...[...otter].map(t=>['o',t])];
}
const cafe=['안녕하세요. 주문하시겠어요?','네? 다시 한번 말씀해 주세요.'];
for(const x of[{},{other:1},{temp:'ice'},{nudge:1},{left:1},{place:'go'},{place:'here'}])for(const st of['drink','temp','size','place','ice','small','wait','receipt','end'])cafe.push(L.line(x,st)[0]);
for(const drink of['am','la'])for(const size of['S','L'])for(const qty of[1,2,3,4])cafe.push(L.line({drink,size,qty},'pay')[0]);
const taxi=['네? 다시 한번 말씀해 주세요.','안녕하세요. 어디로 가세요?'];
for(const x of[{},{other:1},{left:1}])for(const st of['dest','exit','from','first','detour','uturn','stop','cash','atm','receipt','end'])taxi.push(T.line(x,st)[0]);
for(const dest in T.PLACES)taxi.push(T.line({dest},'pay')[0]);
taxi.push('네, 천천히 갈게요.','아, 그래요? 여행 재미있게 하세요!','또 오셨네요. 반가워요!','네, 그냥 갈게요.','그럼 계좌 이체도 돼요.');
const store=['네? 다시 한번 말씀해 주세요.','어서 오세요. 찾으시는 거 있으세요?'];
for(const x of[{},{what:1},{left:1}])for(const st of['ask','more','soldout','heat','offer','bag','nocard','receipt','end'])store.push(M.line({items:[],...x},st)[0]);
const names=Object.keys(M.ITEMS);
for(const k of names)store.push(M.found(k)[0]);
for(const x of names)for(const y of names)store.push(M.line({items:x===y?[x]:[x,y]},'pay')[0]);
store.push('죄송해요, 한 번에 두 가지만 도와드릴 수 있어요.','죄송해요, 지금은 하나씩만 있어요.','네, 둘 다 저기 있어요.','네, 천천히 보세요.','죄송해요, 그건 없어요.','네, 맞아요.','그럼 현금으로 하셔도 돼요.');
const food=['네? 다시 한번 말씀해 주세요.','어서 오세요. 몇 분이세요?'];
for(const x of[{},{nudge:1},{left:1},{dishes:[['냉면',1]]},{dishes:[['냉면',1],['떡볶이',1]]}])for(const st of['people','wait','order','min','spicy','more','mixup','banchan','enjoy','bye','end'])food.push(F.line({dishes:[],...x},st)[0]);
const all1=Object.keys(F.DISHES).flatMap(k=>[[k,1],[k,2]]);
for(const x of all1)for(const y of[null,...all1])if(!y||y[0]!==x[0])food.push(F.line({dishes:y?[x,y]:[x]},'pay')[0]);
// Replies are written in the logic files as reply = ['Korean', 'English'].
const replies=f=>[...require('fs').readFileSync(__dirname+'/'+f,'utf8').split('function answer')[1].split('const HINTS')[0].matchAll(/(?:reply = |reply: |walk = |\? |: |\()\(?\[?'([^']*[가-힣][^']*)', ["']/g)].map(m=>m[1]);
food.push(...replies('restaurant.js'));
const street=['네? 다시 한번 말씀해 주세요.','안녕하세요. 뭐 도와드릴까요?'];
for(const x of[{},{lost:1},{left:1},{way:1},{way:2}])for(const st of['place','way','check','closed','far','together','praise','more','bye','end'])street.push(R.line(x,st)[0]);
street.push(...replies('street.js'));
const all=[...stop(SCENES.cafe,cafe),...stop(SCENES.taxi,taxi),...stop(SCENES.store,store),...stop(SCENES.food,food),...stop(SCENES.street,street),...stop(SCENES.river,['네? 다시 한번 말씀해 주세요.',...V.LINES,...Object.values(V.TIPS).map(t=>t[0])]),...X.lines.map(t=>['r',t])];
// Suggested answers, for the phrasebook. Anything already recorded is skipped.
const have=new Set(all.map(l=>l[1].replace(/[.!]$/,'')));
for(const c of Object.values(SCENES))for(const[t]of Object.values(c.talk.HINTS).flat())if(!have.has(t.replace(/[.!]$/,''))){have.add(t.replace(/[.!]$/,''));all.push(['r',t])}
// The beginner course, word packs and short scenes. Dialogue lines need their own voice; single words reuse any recording.
const by=new Set(all.map(l=>l.join('|').replace(/[.!]$/,''))),single=K.lines.length-K.scenes.slice(0,10).flatMap(s=>s.d).length;
K.lines.forEach(([w,t],i)=>{const k=t.replace(/[.!]$/,'');if(i<single?have.has(k):by.has(w+'|'+k))return;have.add(k);by.add(w+'|'+k);all.push([w,t])});
// The particle game reuses any recording of the same sentence.
for(const l of require('./particles.js').lines){const k=l[1].replace(/[.!]$/,'');if(!have.has(k)){have.add(k);all.push(l)}}
// The Longer answers game: Nabi asks in Nabi's own voice, and the answers reuse any recording.
const LA=require('./longer.js');for(const l of [...LA.asked.map(t=>[SCENES.river.who,t]),...LA.lines.map(t=>['r',t])]){const k=l[1].replace(/[.!]$/,''),q=l[0]==='r'?have.has(k):by.has(l[0]+'|'+k)||all.some(x=>x[0]===l[0]&&x[1]===l[1]);if(!q){have.add(k);by.add(l[0]+'|'+k);all.push(l)}}
// Short scenes added later. They go last so that earlier clips keep their numbers.
for(const x of K.scenes.slice(10,20).flatMap(s=>s.d))if(!all.some(l=>l[0]===x[0]&&l[1]===x[1]))all.push([x[0],x[1]]);
// Nabi's first line in each scene you can act out.
const RO=require('./roles.js');for(const r of RO.slice(0,20))if(!all.some(l=>l[0]===SCENES.river.who&&l[1]===r[1]))all.push([SCENES.river.who,r[1]]);
// The TOPIK path: examples, sentences to say and listening questions, then its words.
const PA=require('./path.js'),unitLines=(a,b)=>{
for(const [w,t] of PA.linesOf(PA.UNITS.slice(a,b)))if(!all.some(l=>l[1]===t&&(w==='r'||l[0]===w)))all.push([w,t]);
for(const x of [...K.scenes.slice(20+a,20+b).flatMap(s=>s.d),...RO.slice(20+a,20+b).map(r=>[SCENES.river.who,r[1]])])if(!all.some(l=>l[0]===x[0]&&l[1]===x[1]))all.push([x[0],x[1]]);
for(const [,l] of K.packs.slice(12+a,12+b))for(const [t] of l)if(!all.some(x=>x[1].replace(/[.!]$/,'')===t))all.push(['r',t]);
};
// One level at a time, so that earlier clips keep their numbers.
for(const l of PA.LEVELS)unitLines(l.first,l.first+l.n);
// The themed word packs: each word, then its example.
const themed=(from,to)=>{for(const [,l] of K.packs.slice(from,to))for(const [t,,x] of l){if(!all.some(y=>y[1].replace(/[.!]$/,'')===t))all.push(['r',t]);const s=PA.plain(x);if(!all.some(y=>y[1]===s))all.push(['r',s])}};
themed(K.WORD0,K.WORD0+43);
// The mock test, where a woman's and a man's voice have to be told apart, so the speaker matters.
for(const [w,t] of require('./mock.js').lines)if(!all.some(l=>l[0]===w&&l[1]===t))all.push([w,t]);
// The extra surprises, in the voice of whoever lives there.
for(const [k,t] of require('./twists.js').lines)if(!all.some(l=>l[0]===SCENES[k].who&&l[1]===t))all.push([SCENES[k].who,t]);
// Answers to descriptions and questions at the café, in the taxi and in the store.
for(const [k,t] of require('./describe.js').lines)if(!all.some(l=>l[0]===SCENES[k].who&&l[1]===t))all.push([SCENES[k].who,t]);
// The Describe it game. Clues reuse any recording by the reader.
for(const [k,t] of require('./guess.js').lines){const w=k==='r'?'r':SCENES[k].who;if(!all.some(l=>l[1]===t&&(k==='r'||l[0]===w)))all.push([w,t])}
// The second mock test.
for(const [w,t] of require('./mock.js').lines2)if(!all.some(l=>l[0]===w&&l[1]===t))all.push([w,t]);
// The word packs added later.
themed(K.WORD0+43);
// Replies added when more ways of answering were understood, then two late clues for the Describe it game.
const B=require('./logic.js'),MORE=require('./river.js').MORE;
for(const [k,l] of [['cafe',B.TEN],['cafe',B.BROWSE],['food',B.TEN],['food',require('./restaurant.js').SORRY],['food',B.BROWSE],['taxi',require('./taxi.js').HERE],...['cafe','taxi','store','food','street'].map(k=>[k,B.HOLD]),...Object.values(MORE).flatMap(x=>[['river',[x[0]]],['river',[x[1]]]]),['river',['네, 천천히 해요.']],['river',['응, 천천히 해.']]])
  if(!all.some(x=>x[0]===SCENES[k].who&&x[1]===l[0]))all.push([SCENES[k].who,l[0]]);
for(const [w,t] of require('./guess.js').lines2)if(!all.some(l=>l[1]===t))all.push([w,t]);
// Reworded sentences. The old recording keeps its place, so saved clips stay right, and the new one goes at the end.
for(const [was,now] of [['못 가요. 왜냐하면 일이 많아요.','못 가요. 왜냐하면 일이 많거든요.'],['입을 크게 여세요.','입을 크게 벌리세요.']]){const i=all.findIndex(l=>l[1]===now);all[i]=['r',was];all.push(['r',now])}
// Numbers and dates.
for(const [w,t] of require('./numbers.js').lines)if(!all.some(l=>l[1].replace(/[.!]$/,'')===t))all.push([w,t]);
if(require.main===module)console.log(JSON.stringify(all));
module.exports=all;
