// Lists every line the app can speak, straight from the source, so audio never drifts from the text.
const fs=require('fs'),L=require('./logic.js'),src=fs.readFileSync(__dirname+'/page.html','utf8');
const grab=(from,to)=>src.slice(src.indexOf(from),src.indexOf(to,src.indexOf(from)));
const {DIALOG,PHR,CATCH,DRILLS,join}=new Function(grab('const DIALOG=','const PARTS=')+grab('const GRAM=','const tiles=')+'return{DIALOG,PHR,CATCH,DRILLS,join}')();
const r=new Set(['안녕하세요. 주문하시겠어요?','네? 다시 한번 말씀해 주세요.']),o=new Set();
DIALOG.forEach(d=>(d[0]==='r'?r:o).add(d[1]));PHR.forEach(p=>r.add(p[0]));CATCH.forEach(c=>r.add(c[0]));DRILLS.forEach(d=>r.add(join(d.ans)));
for(const x of[{},{other:1},{temp:'ice'},{nudge:1},{left:1},{place:'go'},{place:'here'}])for(const st of['drink','temp','size','place','ice','small','wait','receipt','end'])r.add(L.line(x,st)[0]);
for(const drink of['am','la'])for(const size of['S','L'])for(const qty of[1,2,3,4])r.add(L.line({drink,size,qty},'pay')[0]);
const out=[...[...r].map(t=>['r',t]),...[...o].map(t=>['o',t])];
if(require.main===module)console.log(JSON.stringify(out));
module.exports=out;
