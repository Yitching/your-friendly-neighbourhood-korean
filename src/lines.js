// Lists every line the app can speak, straight from the lesson content, so audio never drifts from the text.
// Audio files are numbered by position here: only ever add new stops at the end.
const {CAFE,...L}=require('./logic.js'),T=require('./taxi.js'),{SCENES,joinTiles}=require('./scenes.js');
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
const all=[...stop(SCENES.cafe,cafe),...stop(SCENES.taxi,taxi)];
if(require.main===module)console.log(JSON.stringify(all));
module.exports=all;
