const L=require('./logic.js'),a=require('assert');
function run(tw,says){let o=L.newOrder(tw),path=[];for(const s of says){const st=L.nextState(o);const r=L.answer(o,st,s);path.push(st+(r.rescue?'?':r.ok?'':'!'));o=r.o}return[path.join(' '),L.nextState(o),o]}
const t=(tw,says,path,end)=>{const r=run(tw,says);a.equal(r[0],path);a.equal(r[1],end);return r[2]};
t('ice',['아이스 아메리카노 한 잔 주세요','천천히 말해 주세요','작은 걸로 주세요','아니요, 가져갈게요.','그럼 따뜻한 걸로 주세요','카드로 할게요','아니요 괜찮아요'],'drink size? size place ice pay receipt','end');
t('ice',['작은 아아 포장이요','네','네','여기요','네'],'drink ice ice pay receipt','end');
t('ice',['아메리카노','차가운 걸로','큰 거','네','아이스 주세요','아니요','아니요'],'drink temp size place ice! ice ice','end');
t('small',['따뜻한 라떼 작은 걸로 두 잔 주세요','먹고 갈게요','네 괜찮아요','네'],'drink place small pay','receipt');
t('ice',['뜨거운 거 말고 아이스 아메리카노 주세요','바나나','스몰'],'drink size! size','place');
t('wait',['녹차 주세요','따뜻한 라떼 주세요','큰 걸로','포장','네 기다릴게요'],'drink drink size place wait','pay');
for(const tw of['ice','small','wait']){for(const i of[0,1]){let o=L.newOrder(tw),n=0;while(L.nextState(o)!=='end'&&n++<12){const s=L.nextState(o),r=L.answer(o,s,L.HINTS[s][i][0]);a(r.ok,s+i);o=r.o}a(n<12)}}
a.equal(L.won(4500),'사천오백 원');a.equal(L.won(5000),'오천 원');a.equal(L.won(11000),'만 천 원');a.equal(L.won(10000),'만 원');a.equal(L.won(25500),'이만 오천오백 원');
a(L.parse('아메리카노 줘').casual);a(!L.parse('가져갈게요').casual);
console.log('logic ok');

// ---- taxi ----
const T=require('./taxi.js');
function ride(tw,plays,says){let o=T.newOrder(tw,plays),path=[];for(const s of says){const st=T.nextState(o),r=T.answer(o,st,s);path.push(st+(r.rescue?'?':r.ok?'':'!'));o=r.o}return path.join(' ')+' > '+T.nextState(o)}
const q=(tw,n,says,want)=>a.equal(ride(tw,n,says),want);
q('detour',0,['서울역으로 가 주세요','1번 출구로 가 주세요','싱가포르에서 왔어요.','네, 괜찮아요','여기서 세워 주세요','카드로 할게요','아니요 괜찮아요'],'dest exit from detour stop pay receipt > end');
q('cash',1,['서울역 삼 번 출구로 가 주세요','이번이 처음이에요','저기 앞에서요','카드요','아니요, 없어요','네','네'],'dest first stop pay cash atm receipt > end');
q('uturn',1,['경복궁이요','강남이요','천천히 가 주세요','다시 말해 주세요','바나나','십일 번이요','아니요, 두 번째예요','아니요, 여기서 내릴게요','현금이요'],'dest dest exit exit? exit! exit first uturn pay > receipt');
q('cash',0,['홍대','아무 데나 괜찮아요','여기서 내릴게요','현금으로 할게요'],'dest exit from pay > receipt');
q('detour',0,['명동','2번','아니 강남으로 가 주세요'],'dest exit from > exit');
for(const tw of['detour','cash','uturn'])for(const pl of[0,1])for(const i of[0,1]){let o=T.newOrder(tw,pl),n=0;while(T.nextState(o)!=='end'&&n++<15){const s=T.nextState(o),r=T.answer(o,s,T.HINTS[s][i][0]);a(r.ok&&!r.rescue,s+i);a(T.TIPS[s]);o=r.o}a(n<15)}
q('detour',0,['서울역','일본 출구로 가 주세요','일본에서 왔어요'],'dest exit from > detour');
console.log('taxi ok');

// ---- store ----
const M=require('./store.js'),said=new Set(require('./lines.js').map(l=>l[1])),heard=x=>{if(x)a(said.has(x[0]),'not recorded: '+x[0])};
function shop(tw,says){let o=M.newOrder(tw),path=[];for(const s of says){const st=M.nextState(o);heard(M.line(o,st));const r=M.answer(o,st,s);heard(r.reply);path.push(st+(r.rescue?'?':r.ok?'':'!'));o=r.o}return path.join(' ')+' > '+M.nextState(o)+' '+o.items.join('+')}
const m=(tw,says,want)=>a.equal(shop(tw,says),want);
m('soldout',['삼각김밥하고 물 주세요','네, 김밥 주세요','네, 데워 주세요','봉투는 괜찮아요','사천 원이요?','카드로 할게요','아니요'],'ask soldout heat bag pay pay receipt > end 김밥+물');
m('soldout',['삼각김밥 있어요?','아니요, 괜찮아요','물 있어요?','아니요, 이게 다예요'],'ask soldout ask more > bag 물');
m('card',['네','맥주 있어요?','건물 있어요?','물 두 병 주세요','한 번 더 말해 주세요','삼각 김밥도 있어요?','아니요','네, 주세요','여기요','아니요, 없어요','버려 주세요'],'ask ask ask ask more? more heat bag pay nocard receipt > end 물+삼각김밥');
m('offer',['바나나','우산하고 충전기하고 라면 주세요','감사합니다','봉투 주세요','얼마예요?','현금이요'],'ask! ask offer bag pay pay > receipt 우산+충전기');
m('card',['아니요','커피 주세요','커피 주세요','없어요'],'ask ask more more > bag 커피');
for(const tw of['soldout','card','offer'])for(const i of[0,1]){let o=M.newOrder(tw),n=0;while(M.nextState(o)!=='end'&&n++<15){const s=M.nextState(o),r=M.answer(o,s,M.HINTS[s][i][0]);a(r.ok&&!r.rescue,s+i);a(M.TIPS[s]);o=r.o}a(n<15,tw+i)}
const{isRight}=require('./scenes.js');a(isRight(['커피','+하고','물','주세요'],['물','+하고','커피','주세요']));a(!isRight(['물','커피','+하고','주세요'],['물','+하고','커피','주세요']));
console.log('store ok');

// ---- restaurant ----
const F=require('./restaurant.js');
function eat(tw,says){let o=F.newOrder(tw),path=[];for(const s of says){const st=F.nextState(o);heard(F.line(o,st));const r=F.answer(o,st,s);heard(r.reply);path.push(st+(r.rescue?'?':r.ok?'':'!'));o=r.o}return path.join(' ')+' > '+F.nextState(o)+' '+o.dishes.map(d=>d.join('')).join('+')}
const f=(tw,says,want)=>a.equal(eat(tw,says),want);
f('mixup',['두 명이요','불고기를 먹고 싶어요','비빔밥도 주세요','저는 냉면을 안 시켰어요','아니요, 배불러요','네, 맛있었어요','이만사천 원이요?','카드로 할게요','안녕히 계세요'],'people order more mixup banchan enjoy pay pay bye > end 불고기1+비빔밥1');
f('two',['2명이요','불고기 주세요','네, 이 인분 주세요','안 매운 거 있어요?','김치찌개 주세요','안 맵게 해 주세요','네, 더 주세요','네'],'people order min more more spicy banchan enjoy > pay 불고기2+김치찌개1');
f('wait',['혼자예요','네, 기다릴게요','뭐라고 하셨어요?','피자 주세요','물 주세요','비빔밥은 매워요?','떡볶이 주세요','아니요','삼겹살 이 인분하고 냉면 주세요'],'people wait order? order order order order spicy order > banchan 삼겹살2+냉면1');
f('mixup',['바나나','세 명','냉면 하나 주세요','없어요','감사합니다','아니요'],'people! people order more mixup mixup > banchan 냉면1');
for(const tw of['mixup','two','wait'])for(const i of[0,1]){let o=F.newOrder(tw),n=0;while(F.nextState(o)!=='end'&&n++<20){const s=F.nextState(o),k=s==='order'&&n>3?0:i,r=F.answer(o,s,F.HINTS[s][k][0]);a(r.ok&&!r.rescue,s+i);a(F.TIPS[s]);o=r.o}a(n<20,tw+i)}
console.log('restaurant ok');

// ---- street ----
const R=require('./street.js');
function askway(tw,n,says){let o=R.newOrder(tw,n),path=[];for(const s of says){const st=R.nextState(o);heard(R.line(o,st));const r=R.answer(o,st,s);heard(r.reply);path.push(st+(r.rescue?'?':r.note?'~':r.ok?'':'!'));o=r.o}return path.join(' ')+' > '+R.nextState(o)}
const w=(tw,n,says,want)=>a.equal(askway(tw,n,says),want);
w('closed',0,['경복궁 어디예요?','네, 감사합니다','오른쪽으로 가야 돼요','천천히 다시 말해 주세요','왼쪽으로 가면 돼요?','그럼 내일 갈게요','앱으로 배웠어요','몇 시에 닫아요?','아니요, 없어요','감사합니다'],'place way check~ way? way closed praise more more bye > end');
w('far',1,['길을 잃었어요','경복궁에 가고 싶어요','걸어서 갈 수 있어요?','네','은행','뭐라고 하셨어요?','네','오른쪽이요','아니요, 없어요'],'place place way way check! check? way check far > praise');
w('closed',2,['화장실이 어디예요?','네','횡단보도를 건너야 돼요','아니요 괜찮아요','아니에요'],'place way check together praise > more');
w('far',0,['바나나','에펠탑 어디예요?','약국 어디 있어요?','멀어요?','네'],'place! place place way way > check');
for(const tw of['closed','far','together'])for(const n of[0,1,2,3])for(const i of[0,1]){let o=R.newOrder(tw,n),k=0;while(R.nextState(o)!=='end'&&k++<20){const s=R.nextState(o),h=R.hints(o,s),j=['way','more'].includes(s)&&k>4+i?s==='way'?0:1:i,r=R.answer(o,s,(h[j]||h[0])[0]);a(r.ok&&!r.rescue&&!r.note,s+i);a(R.TIPS[s]);o=r.o}a(k<20,tw+n+i)}
console.log('street ok');

// ---- river ----
const N=require('./river.js');
function chat(tw,says){let o=N.newOrder(tw),path=[],rep='';for(const s of says){const st=N.nextState(o);heard(N.line(o,st));heard(N.huh(o));const r=N.answer(o,st,s);heard(r.reply);path.push(st+(r.rescue?'?':r.note?'~':r.ok?'':'!'));rep=r.reply?.[0];o=r.o}return path.join(' ')+' > '+N.nextState(o)+(rep?' '+rep:'')}
const c=(tw,says,want)=>a.equal(chat(tw,says),want);
c('invite',['저는 네이선이에요','호주에서 왔어요','친구하고 홍대에 갔어요','네, 먹을 수 있어요','어렵지만 재미있어요','드라마를 좋아해서 배워요','뭐 좋아해요?','어디에 살아요?','네, 좋아요!','네, 또 만나요!'],'name from did food hard why ask ask invite bye > end');
c('casual',['네이선','일본','응, 좋아','비빔밥 먹었어','응','재밌어','친구가 있어서'],'name~ from~ speak did food hard why > ask 와, 멋있다!');
c('casual',['안녕하세요','예린이에요','미국 사람이에요. 나비 씨는요?','아니요, 존댓말이 편해요','홍대에 가요'],'name name from speak did~ > food 와, 좋았겠어요!');
c('age',['네','바나나예요','바나나','영국에서 왔어요','무슨 뜻이에요?','부산에 다시 갔어요','너는?','아니요, 못 먹어요'],'name! name from! from did? did food food > hard 괜찮아요. 저도 잘 못 먹어요.');
{let o={...N.newOrder('age'),name:1,from:1,did:1,food:1,hard:1,why:1};const r=(s,st=N.nextState(o))=>{const x=N.answer(o,st,s);heard(x.reply);o=x.o;return x.reply?.[0]};
a.equal(r('영어 할 수 있어요?'),'영어는 조금 할 수 있어요.');a.equal(r('없어요'),undefined);a.equal(N.nextState(o),'age');a.equal(r('스물다섯 살이에요'),'와, 우리 동갑이에요!');a.equal(N.nextState(o),'bye')}
a.equal(N.answer({twist:'invite',asked:2},'invite','다음에 가요').reply[0],'괜찮아요. 다음에 같이 가요.');a.equal(N.answer({twist:'invite',asked:2},'invite','일요일은 어때요?').reply[0],'네, 그날도 좋아요!');
a(N.answer({asked:0},'did','먹었어').casual===undefined||!N.answer({asked:0,banmal:true},'did','좋아').casual);
for(const st of Object.keys(N.HINTS))for(const[k]of N.hints({banmal:true},st))a(!/요[!?]?$/.test(k),k);
for(const tw of['invite','casual','age'])for(const i of[0,1]){let o=N.newOrder(tw),k=0;while(N.nextState(o)!=='end'&&k++<20){const s=N.nextState(o),h=N.hints(o,s)[i][0],r=N.answer(o,s,h);a(r.ok&&!r.rescue&&!r.note&&!r.casual,s+h);heard(r.reply);a(N.TIPS[s]);o=r.o}a(k<20)}
console.log('river ok');

// ---- review ----
const V=require('./review.js'),{SCENES:SC}=require('./scenes.js'),blank=()=>({at:Object.fromEntries(Object.keys(SC).map(k=>[k,{g:0,done:[]}])),rev:{}});
{const P=blank();a.equal(V.due(P,SC,100).length,0);P.at.cafe.g=12;P.at.taxi.g=4;P.at.taxi.done=[2];
a.equal(V.due(P,SC,100).length,21);const ids=V.pick(P,SC,100);a.equal(ids.length,10);a.equal(new Set(ids).size,10);
V.grade(P,'cafe-d0',true,100);a.deepEqual(P.rev['cafe-d0'],{b:2,d:101});V.grade(P,'cafe-d0',true,100);a.equal(P.rev['cafe-d0'].b,2,'early practice does not move the schedule');
V.grade(P,'cafe-d0',true,101);a.deepEqual(P.rev['cafe-d0'],{b:3,d:104});V.grade(P,'cafe-d1',false,100);a.equal(V.due(P,SC,100).length,19);a.equal(V.pick(P,SC,101)[0]!==undefined&&V.pick(P,SC,101).includes('cafe-d1'),true,'weak cards come first');
a(V.said('3,000원',['삼','+천','원']));a(V.said('커피하고 물 주세요.',['물','+하고','커피','주세요']));a(V.said('1번 출구로 가 주세요',['일 번','출구','+로','가 주세요']));a(V.said('물 있어요',['물','있어요?']));a(!V.said('물 없어요',['물','있어요?']));
a.equal(V.today(new Date(2026,0,2,0,5))-V.today(new Date(2026,0,1,23,55)),1)}
console.log('review ok');

// ---- practice corner and phrasebook ----
const X=require('./extras-data.js'),{joinTiles:J}=require('./scenes.js'),voiced=new Set([...said].map(t=>t.replace(/[.!]$/,''))),need=t=>a(voiced.has(t.replace(/[.!]$/,'')),'not recorded: '+t);
for(const c of Object.values(SC)){a.equal(c.pantry.length,c.grammar.length,c.name);c.grammar.forEach(g=>a.equal(g.d.length,4,g.name));c.phrases.forEach(x=>need(x[0]));Object.values(c.talk.HINTS).flat().forEach(h=>need(h[0]));c.grammar.forEach(g=>g.d.forEach(d=>need(J(d[1]))))}
for(const l of X.read){a(l.d.length>=5);a.equal(new Set(l.d.map(x=>x[l.signs?3:2])).size,l.d.length)}a.equal(new Set(X.times.map(x=>x[1])).size,X.times.length);
const K=require('./course.js'),rm=require('./roman.js');
for(const s of K.steps){a.equal(s.d.length,6);a.equal(new Set(s.d.map(x=>x[1])).size,6,s.name);for(const t of s.try){a.equal(new Set(t.slice(1,4)).size,3);for(const x of t.slice(1,4))a(s.d.some(y=>y[0]===x),x)}}
for(const[n,d]of K.packs){a.equal(d.length,12,n);a.equal(new Set(d.map(x=>x[0])).size,12,n);a.equal(new Set(d.map(x=>x[1])).size,12,n)}
for(const s of K.scenes){a(K.GROUPS.includes(s.in),s.name);a(s.d.some(x=>x[0]==='o'));s.d.forEach((x,i)=>{a.equal(x.length,3);if(i)a.notEqual(x[0],s.d[i-1][0],s.name)})}a.equal(K.scenes.length,35);for(const s of K.scenes)for(const q of s.ask)a.equal(new Set(q).size,4,q[0]);
for(const l of K.lines){need(l[1]);a(/^[a-z ,.!?'\-]+$/i.test(rm(l[1])),l[1]+rm(l[1]))}
for(const[k,v]of Object.entries({감사합니다:'gam-sa-ham-ni-da',못해요:'mo-tae-yo',읽어요:'il-geo-yo',괜찮아요:'gwaen-cha-na-yo',박물관:'bang-mul-gwan',같이:'ga-chi',없어요:'eop-sseo-yo',연락:'yeol-lak','할 수 있어요':'hal ssu i-sseo-yo'}))a.equal(rm(k),v);
{globalThis.COURSE=K;const P=blank();for(let i=0;i<12;i++)V.learn(P,`pack2-w${i}`,i===3,100);a.equal(V.due(P,SC,101).length,12);const c=V.learned(P,SC)[3];a.equal(c.kind,'hear');a.equal(new Set([c.en,...c.wrong]).size,3);P.rev['pack2-w3'].b=2;a.equal(V.learned(P,SC)[3].kind,'build');delete globalThis.COURSE}
{const G=require('./longer.js');a.equal(G.rounds.length,5);G.rounds.forEach((r,ri)=>r.q.forEach((x,i)=>{for(let n=0;n<5;n++){const s=G.step(ri,i,n),o=[s.ans,...s.wrong.map(w=>w[0])];a.equal(new Set(o).size,3,x.q[0]+n);a(s.en&&s.title&&s.wrong.every(w=>w[1]),x.q[0]+n);if(n>2)a(G.at(x,n+1).endsWith(s.ans))}
a(!/undefined| {2}|\.\./.test(G.at(x,5)));for(const t of[G.at(x,3),G.at(x,5),G.at(x,3).replace('.','')])a(G.said(t,x).ok,t);a(!G.said(x.w[0],x).ok,x.w[0]);a(!G.said('네',x).ok);const no=G.said(G.at(x,2),x);a(!no.ok,G.at(x,2));a.equal(no.missing,x.d[0]);
const f=(x.w[0].charCodeAt(x.w[0].length-1)-0xAC00)%28>0;for(const[c,v]of[['을','를'],['이','가']]){if(x.p[0]===c)a(f,x.w[0]);if(x.p[0]===v)a(!f,x.w[0])}}));
const s=G.all[0];a(G.said('명동에서 스킨케어 제품 샀어요',s).ok);a(G.said('myeongdongeseo seukinkeeo jepumeul sasseoyo',s).ok);a.equal(G.said('명동에서 스킨케어 제품',s).missing,'샀어요')}
{const G=require('./particles.js');a.equal(G.rounds.length,6);const sim=(x,y)=>{const p=s=>s.replace(/[^가-힣0-9]/g,'');x=p(x);y=p(y);let n=0;for(const c of new Set(y))if(x.includes(c))n++;return n/new Set(y).size>=.6};
for(const r of G.rounds.slice(0,5)){a(r.q.length>=12);a.equal(new Set(r.q.map(q=>q.ko)).size,r.q.length);for(const q of r.q){need(q.ko);a(q.why&&!q.wrong.includes(q.ans),q.ko);a.equal(G.said(q.ko,q,sim),'yes',q.ko);if(!q.fix)a.notEqual(G.said(q.s.replace(/\[.+?\]/,q.wrong[0]),q,sim),'yes',q.ko+' accepts '+q.wrong[0]);else a.notEqual(G.said(q.s.replace(/\[.+?\]/,q.wrong[0]),q,sim),'yes',q.ko)}}
a.equal(G.said('바나나',G.rounds[1].q[0],sim),'no');const P={rev:{}};for(const q of G.rounds[1].q)P.rev[q.id]={b:3,d:0};P.rev['part1-q4'].b=0;for(let i=0;i<20;i++)a(G.pick(P,1,5).some(q=>q.id==='part1-q4'))}
{const F=require('./fix.js'),j=(k,o,st,t)=>{const c=SC[k];return F.judge(c.talk,o,st,t,[...Object.values(c.talk.HINTS).flat().map(h=>h[0]),...c.phrases.map(p=>p[0])])},o={twist:'ice',qty:1};
for(const t of['아이스 아메라카노 한잔 주세요','aiseu amerikano han jan juseyo'])a.equal(j('cafe',o,'drink',t).o.drink,'am',t);
a.equal(j('cafe',{...o,drink:'am'},'temp','차가은 걸로 주세요').o.temp,'ice');a.equal(j('cafe',{...o,drink:'am'},'temp','따듯한 걸로 주세요').o.temp,'hot');
a.equal(j('taxi',SC.taxi.talk.newOrder('cash'),'dest','서올역으로 가 주세요').o.dest,'서울역');
for(const t of['바나나','I want coffee please now','ㅋㅋ'])a(!j('cafe',{...o,drink:'am'},'temp',t).ok,t);
a(!j('cafe',{...o,drink:'am'},'temp','작은 걸로 주세요').o.temp);const m=F.model(SC.cafe.talk,{...o,drink:'am'},'temp',j('cafe',{...o,drink:'am'},'temp','차가운 거 주세요'),'차가운 거 주세요',SC.cafe.talk.HINTS.temp);a.equal(m[0],'차가운 걸로 주세요');
}
{const B=require('./nabi.js'),g=B.read({ko:'네',grow:[{ko:'스킨케어',add:'x'},{ko:'스킨케어 제품을 샀어요.',en:'I bought skincare.',add:'Add the verb'},{ko:'스킨케어 제품을 샀어요',en:'same'},{ko:'hi'},null,{ko:'명동에서 스킨케어 제품을 샀어요.',en:'b',add:'Say where'}]},'스킨케어').grow;a.deepEqual(g.map(x=>x.add),['Add the verb','Say where']);
a.equal(B.rung(g,'스킨케어 제품을 샀어요'),0);a.equal(B.rung(g,'명동에서 스킨케어 제품을 샀어요!'),1);for(const t of['스킨케어','네, 좋아요','옷을 샀어요','비싸요'])a.equal(B.rung(g,t),-1,t);a.equal(B.rung(undefined,'네'),-1);a.equal(B.rung([],'네'),-1);g[0].did=true;a.notEqual(B.rung(g,'스킨케어 제품을 샀어요'),0);a.deepEqual(B.read({ko:'네',grow:'x'},'네').grow,[]);
const go=[{ko:'명동에 갔어요.',en:'x',add:'y'}];a.equal(B.read({ko:'네',fix:'명동에 갔어요',grow:go},'명동').fix,'');a.equal(B.read({ko:'네',fix:'명동에 갔어요',grow:go},'명동을 갔어요').fix,'명동에 갔어요');
const last=t=>B.messages(1,'some',[{ko:'뭐 샀어요?',en:''},{me:true,text:t}]).at(-1).content;for(const t of['스킨케어','치킨 먹었어요','네'])a(last(t).includes('뭐 샀어요?'),t);for(const t of['안녕하세요','나비 씨는요?','명동에서 친구하고 옷을 샀어요'])a(!last(t).includes('Note'),t);}
{const B=require('./nabi.js');a.equal(B.ROLES.length,K.scenes.length);for(const[i,r]of B.ROLES.entries()){need(r[1]);a.equal(r[3].length,3);const m=B.messages('s'+i,'some',[{ko:r[1],en:r[2]},{me:true,text:'네'}]);a(m[0].content.includes(r[0])&&m[0].content.includes(r[3][2])&&m[0].content.includes('"done":[1]'));a(!/undefined|\$\{/.test(m[0].content));a(!m[2].content.includes('Note'))}
for(const t of['s35','s','x1',5,-1,'0',null,'s1x','__proto__'])a.equal(B.topic(t),null,String(t));a.deepEqual(B.read({ko:'네',done:[1,1,3,9,'2',null]},'x').done,[1,3]);a.deepEqual(B.read({ko:'네',done:2},'x').done,[]);a(!B.messages(0,'new',[{ko:'가',en:''},{me:true,text:'네'}])[0].content.includes('"done"'))}
{const B=require('./nabi.js');for(const t of B.TOPICS)need(t[2]);const m=B.messages(0,'new',[{ko:'가',en:'a'},{me:true,text:'네'}]);a.deepEqual(m.map(x=>x.role),['user','assistant','user']);a(m[0].content.includes('beginner'));
const long=[{ko:'가',en:'a'}];for(let i=0;i<12;i++)long.push({me:true,text:'네'},{ko:'가',en:'a'});long.pop();const l=B.messages(0,'some',long);a(l[0].content.includes('last message')&&l.at(-1).role==='user'&&l.length<=17);
a.equal(B.early('{"ko":"좋아요! \\"네\\"","en'),'좋아요! "네"');a.equal(B.early('{"ko":"좋아'),'');a.equal(B.read({ko:'hi'},''),null);a.equal(B.read(null,''),null);a.equal(B.read({ko:'네',fix:'네, 좋아요.',why:'x'},'네 좋아요').why,'');a.deepEqual(B.read({ko:'네',try:[{ko:1},{ko:'네',en:3}]},'x').next,[['네','']]);}
console.log('extras ok');
require('./nabi.test.js');

// ---- every line needs its three audio files, and every tile set needs unique tiles ----
const fs=require('fs'),lines=require('./lines.js'),{SCENES}=require('./scenes.js');
lines.forEach((l,i)=>{for(const k of'snf')a(fs.existsSync(`${__dirname}/../docs/audio/${k}${i}.mp3`),`no audio ${k}${i}: ${l[1]}`)});
for(const c of Object.values(SCENES))for(const g of c.grammar)for(const d of g.d)a.equal(new Set([...d[1],d[2]]).size,d[1].length+1,d[0]);
console.log('audio ok');

// ---- describing food, the extra surprises and the changing goals ----
{const T=require('./twists.js'),clip=new Set(lines.map(l=>l.join('|'))),dr=(t,o={},st='order')=>{const r=F.answer({twist:'mixup',seed:3,people:true,dishes:[],...o},st,t);return[r.o.dishes.map(d=>d.join('')).join('+'),r.o.offer||'',r.reply?r.reply[0]:'']},is=(t,...w)=>a.deepEqual(dr(t),w,t);
for(const t of['안 매운 소고기 주세요','안 매운 불고기 주세요','소고기 안 매운 거','매운 소고기 말고요','매운 소고기 싫어요','저는 안 매운 소고기 먹고 싶어요'])is(t,'불고기1','','네, 안 맵게 해 드릴게요.');
is('안 매운 소고기 있어요?','','','네, 불고기가 있어요. 안 매워요.');is('불고기 매워요?','','','아니요, 안 매워요.');is('떡볶이 안 맵게 해 주세요','떡볶이1','','네, 안 맵게 해 드릴게요.');
is('비빔밥 고기 빼고 주세요','비빔밥1','','네, 그건 빼고 해 드릴게요.');is('고기 못 먹어요','','비빔밥','');is('안 매운 찌개 주세요','','된장찌개','');is('시원한 거 주세요','','냉면','');is('불고기 이 인분 주세요','불고기2','','');
a.equal(dr('네, 좋아요',{offer:'냉면'})[0],'냉면1');a.notEqual(dr('다른 거 있어요?',{offer:'냉면'})[1],'냉면');
a(new Set([1,2,3,4,5,6,7].map(seed=>dr('추천해 주세요',{seed})[1])).size>4);
for(const seed of[1,2,3,4,5,6,7])for(const t of['안 매운 거 주세요','매운 거 주세요','고기 주세요','땅콩 알레르기가 있어요'])a(dr(t,{seed})[1],t+seed);
const met=new Set();
for(const k in SCENES){const C=SCENES[k],G=T.GOALS[k];T.X[k].forEach(x=>{a(C.talk.TIPS['x_'+x[0]],x[0])});
 for(const tw of C.twists)for(const[x]of T.X[k])G.forEach((g,gi)=>{for(const h of[0,1]){let o=C.talk.newOrder(tw,gi+1),n=0,st;o.x=x;const log=[],used={};
  while((st=C.talk.nextState(o))!=='end'&&n++<30){if(st.startsWith('x_'))met.add(k+st);const l=C.talk.line(o,st);a(l[1],st);a(clip.has(C.who+'|'+l[0]),l[0]);
   const hs=C.talk.hints(o,st),t=o.offer?hs[0][0]:g[2][st]&&!used[st]?g[2][st][0]:st==='min'||st==='way'||st==='order'||st==='wait'?hs[0][0]:hs[used[st]?+(k!=='taxi'):Math.min(h,hs.length-1)][0];used[st]=1;
   const r=C.talk.answer(o,st,t);a(r.ok&&!r.rescue,[k,st,t].join());if(r.reply)a(clip.has(C.who+'|'+r.reply[0]),r.reply[0]);log.push({st,text:t,ok:true});o=r.o}
  a(n<30,[k,tw,x,gi,h].join());if(!h&&!o.left)for(const[w,y]of T.check(k,gi,o,log))a(y,[k,tw,x,gi,w].join())}})}
for(const k in T.X)for(const[x]of T.X[k])a(met.has(k+'x_'+x),x);
const sold={...SCENES.food.talk.newOrder('two',2),x:'soldout',people:true,dishes:[['냉면',1]]},bf=SCENES.food.talk;a.equal(bf.nextState(sold),'x_soldout');
let sr=bf.answer(sold,'x_soldout','그럼 비빔밥 주세요');a.deepEqual(sr.o.dishes,[['비빔밥',1]]);a.equal(bf.answer(sr.o,'more','냉면 주세요').reply[0],'죄송해요, 그건 오늘 다 떨어졌어요.');
a(bf.answer(sold,'x_soldout','다시 말해 주세요').rescue);a(!bf.answer({...sold,x:'grill'},'x_grill','바나나').ok);
console.log('surprises ok')}

// ---- describing things at the café, in the taxi and in the store ----
{const DS=require('./describe.js'),FX=require('./fix.js'),clip=new Set(lines.map(l=>l.join('|')));for(const[k,ko,en]of DS.lines)a(clip.has(SCENES[k].who+'|'+ko)&&en,ko);
const d=(k,st,o,t)=>{const T=SCENES[k].talk,r=FX.judge(T,{...T.newOrder('zz',1),...o},st,t,[...Object.values(T.HINTS).flat(),...T.xhints].map(h=>h[0]));a(r.ok&&!r.fixed,t);const l=T.line(r.o,T.nextState(r.o))[0];a(clip.has(SCENES[k].who+'|'+l),l);if(r.reply)a(clip.has(SCENES[k].who+'|'+r.reply[0]),r.reply[0]);return r},
offers=(k,o,x)=>{for(const t in x)a.equal(d(k,k==='cafe'?'drink':k==='taxi'?'dest':'ask',o,t).o.offer,x[t],t)};
offers('cafe',{},{'단 거 주세요':'sweet','안 단 거 있어요?':'am','커피 못 마셔요':'ch','우유 안 들어간 거 주세요':'clear','안 쓴 거 주세요':'la','목말라요':'cold','추워요':'warm','녹차 주세요':'ch','라떼 말고요':'am'});
offers('taxi',{},{'쇼핑하고 싶어요':'명동','기차 타고 싶어요':'서울역','맛있는 거 먹고 싶어요':'강남','공항으로 가 주세요':'air','남산 가고 싶어요':'tower','클럽 많은 데로 가 주세요':'홍대'});
offers('store',{},{'비가 와요':'우산','휴대폰 배터리가 없어요':'충전기','단 거 있어요?':'과자','매운 거 주세요':'라면','제일 싼 거 주세요':'cheap','고기 없는 거 있어요?':'과자'});a(d('store','ask',{},'우유 못 마셔요').o.offer!=='우유');
a.equal(d('cafe','drink',{offer:'ch'},'네, 아이스로 주세요').o.temp,'ice');a.equal(d('cafe','drink',{},'핫초코 주세요').o.drink,'ch');a.equal(L.price({drink:'ch',size:'L',qty:2}),11000);a(!d('cafe','drink',{},'라떼 달아요?').o.drink);a.equal(d('cafe','drink',{about:'la'},'그거 주세요').o.drink,'la');
a(d('cafe','drink',{offer:'ch'},'다른 거 있어요?').o.offer!=='sweet');a.equal(d('cafe','size',{drink:'la',temp:'ice'},'우유 말고 두유로 해 주세요').reply[0],'네, 두유로 바꿔 드릴게요.');
a.equal(d('taxi','dest',{offer:'tower'},'네, 거기로 가 주세요').o.dest,'명동');a.equal(d('taxi','dest',{},'명동 말고 홍대로 가 주세요').o.dest,'홍대');a.equal(d('taxi','stop',{dest:'명동',exit:'any',talked:true},'조금 더 가 주세요').o.stop,undefined);a(d('taxi','stop',{dest:'명동',exit:'any',talked:true},'횡단보도 지나서 세워 주세요').o.stop);
a.deepEqual(d('store','ask',{},'안 매운 라면 있어요?').o.items,['라면']);a.deepEqual(d('store','ask',{},'커피 말고 물 주세요').o.items,['물']);a.deepEqual(d('store','ask',{},'물 얼마예요?').o.items,[]);a.deepEqual(d('store','ask',{},'물 두 개 주세요').o.items,['물']);a(d('store','more',{items:['물']},'아니요').o.enough);
console.log('descriptions ok')}

// ---- the Describe it game ----
{const G=require('./guess.js'),ART=require('./guess-art.js'),clip=new Set(lines.map(l=>l.join('|'))),spoken=new Set(lines.map(l=>l[1]));
for(const[k,ko,en]of G.lines)a(en&&(k==='r'?spoken.has(ko):clip.has(SCENES[k].who+'|'+ko)),ko);
a.equal(G.rounds.length,5);G.rounds.forEach((R,r)=>{a.equal(R.items.length,6);for(const id in R.clues)for(const v of[true,false])a.equal(G.clues(r,G.line(r,id,v)[0])[id],v,G.line(r,id,v)[0]);
R.items.forEach((x,i)=>{a(!ART(x.pic).includes('undefined')&&ART(x.pic).length>200,x.pic);for(const id of[...x.yes,...x.maybe])a(R.clues[id],id);a.equal(G.hear(r,i,x.m).kind,'got',x.m);a.equal(G.hear(r,i,x.ko).kind,'named');a.equal(G.hear(r,i,'안녕하세요').kind,'lost');
for(const id in R.clues)for(const v of[true,false])if(G.holds(x,id)===v){const k=G.hear(r,i,G.line(r,id,v)[0]).kind;a(['got','more','same'].includes(k),x.en+G.line(r,id,v)[0]+k)}
for(const first of G.help(r,i)){let out=G.hear(r,i,first[0]).out,n=1;while(out.length<5&&n++<5){const h=G.help(r,i,out);a(h.length,x.en);out=G.hear(r,i,h[0][0],out).out}a.equal(out.length,5,x.en)}})});
const h=(r,i,t)=>G.hear(r,i,t).kind;a.equal(h(0,0,'매워요'),'untrue');a.equal(h(0,3,'차가운 국수예요'),'got');a.equal(h(0,2,'매운데 국물 없어요'),'got');a.equal(h(0,0,'고기인데 안 매워요'),'more');a.equal(h(1,2,'커피 말고 따뜻하고 단 거 주세요'),'got');a.equal(h(1,5,'차갑고 단데 마시는 게 아니에요'),'got');a.equal(h(2,0,'밖에 비가 와요'),'got');a.equal(h(3,0,'머리가 아파요'),'got');a.equal(h(3,3,'너무 급해요'),'got');a.equal(h(4,5,'노란 옷 입고 자는 고양이 모자는 없어요'),'got');a.equal(G.hear(0,0,'안 매어요').fixed,'안 매워요');
console.log('describe it ok')}

// ---- the TOPIK path ----
{const PT=require('./path.js'),RV=require('./review.js'),L=require('./lines.js'),K=require('./course.js');
const spoken=new Set(L.map(l=>l[1])),known=new Set(L.map(l=>l[1].replace(/[.!]$/,'')));
// Clips are numbered by place, so earlier lines must never move.
a.equal(require('crypto').createHash('sha1').update(JSON.stringify(L.slice(0,1038)).replace(/ /g,'')).digest('hex'),'a8d893c7678ff595530415848a3dde25edc269aa');
a.equal(PT.LEVEL1.length,46);a.equal(PT.LEVEL2.length,44);const PTS=[...PT.LEVEL1,...PT.LEVEL2];a.equal(new Set(PTS.map(x=>x[0])).size,PTS.length);
for(const[,,w]of PTS){const u=w.match(/^u(\d+)\.(\d)$/),s=w.match(/^([a-z]+)(\d)$/);a(u?PT.UNITS[u[1]].grammar[u[2]]:require('./scenes.js').SCENES[s[1]].grammar[s[2]],w)}
PT.UNITS.forEach((u,i)=>{a.equal(K.packs[PT.PACK0+i][0],u.name);a.equal(K.scenes[PT.SCENE0+i].name,u.scene.name);a.equal(u.grammar.length,4);
for(let n=0;n<4;n++)a(PTS.some(x=>x[2]===`u${i}.${n}`),`u${i}.${n} missing from the map`);
for(let n=0;n<16;n++){const x=PT.at(i,n),c=PT.card(i,n),ko=PT.plain(x[1]);a.equal(new Set([PT.key(x[1]),x[2],x[3]]).size,3,ko);a.equal(c.ans.join(' '),ko.replace(/[.!?]/g,''));a(!c.ans.includes(c.odd));a(spoken.has(PT.dot(ko)),ko);a(RV.said(ko,c.ans),ko)}
const near=()=>true;
for(const s of u.say){a.equal(PT.said(PT.plain(s[1]),s[1],near),'yes');a(PT.must(s[1]).length);a.equal(PT.said(PT.swap(s[1],''),s[1],near),'point',s[1]);a(spoken.has(PT.plain(s[1])))}
a.equal(u.exam.length,6);for(const q of u.exam){a.equal(new Set(q.a).size,4,q.q);a(q.why);a.equal(!!q.who,['hear','news'].includes(q.k));if(q.k==='gap')a(q.q.includes('( )'));if(q.who)a(spoken.has(q.q))}
for(const w of u.words)a(known.has(w[0]),w[0])});
a.equal(RV.spell('9시부터 6시까지'),'아홉 시부터 여섯 시까지');a.equal(RV.spell('2시간'),'2시간');
const P={at:Object.fromEntries(Object.keys(require('./scenes.js').SCENES).map(k=>[k,{g:0,done:[]}])),rev:{'unit2-d5':{b:0,d:0}}};global.PATH=PT;a.deepEqual(RV.learned(P,require('./scenes.js').SCENES).map(c=>[c.id,c.ans.join(' ')]),[['unit2-d5','저녁 먹으러 갈까요']]);
{const B=require('./nabi.js'),d=(i,t,x)=>B.did('s'+(20+i),[{ko:'해 본 적이 때 죠 자'},{me:true,text:t}],x);
for(const[i,l]of[[6,['불고기 먹어 봤어요','낚시한 적이 없어요','심심할 때 자요']],[7,['편한 옷 찾아요','예쁘네요','작아 보여요']],[8,['먹어도 돼요?','몇 시까지 오면 돼요?','깨우지 마세요']],[9,['목이 아픈데 약 있어요?','감기 걸린 거 같아요','일 때문에 못 잤어요']],[10,['먹으면서 봐요','쉬거나 자요','보다가 잤어요']],[11,['요리하는 걸 좋아해요','수영할 줄 몰라요','주말마다 해요']],[12,['가기로 했어요','살게 됐어요','좋으면 좋겠어요']],[13,['춥죠?','하나밖에 없어요','겨울처럼 추워요']],[14,['나 쉬고 있어','영화 보자!','기다려 줘']]])l.forEach((t,n)=>{a.deepEqual(d(i,t,[n+1]),[n+1],t);a.deepEqual(d(i,'네, 좋아요',[n+1]),[],i+' '+n)});
const p=i=>B.messages('s'+i,'some',[{ko:'안녕',en:'Hi'},{me:true,text:'응'}])[0].content;a(/반말, never/.test(p(34))&&!/polite 해요/.test(p(34)));a(!/반말/.test(p(33)))}
{const c=require('./particles.js').compare;a(/makes a sentence polite/.test(c('지금 집에서 쉬고 있어요','지금 집에서 쉬고 있어.',true)));a(/polite/.test(c('내 친구예요','내 친구야',true)));a(!/makes a sentence/.test(c('홍대를 가요','홍대에 가요',true)))}
console.log('path ok')}
// ---- themed word packs ----
{const K=require('./course.js'),W=require('./words.js'),L=require('./lines.js'),RV=require('./review.js'),spoken=new Set(L.map(l=>l[1])),bare=new Set(L.map(l=>l[1].replace(/[.!]$/,''))),seen=new Set();
a.equal(require('crypto').createHash('sha1').update(JSON.stringify(L.slice(0,3761)).replace(/ /g,'')).digest('hex'),'3bc05275a15fb50dd55e73f322f5e431af8660f8');a.equal(K.WORD0,27);a.equal(W.PACKS.length,66);
for(const p of K.packs)for(const x of p[1]){a(!seen.has(x[0]),'twice: '+x[0]);seen.add(x[0])}
a.deepEqual(K.SHELVES.flatMap(([,f,n])=>[...Array(n)].map((_,j)=>f+j)).sort((x,y)=>x-y),K.packs.map((_,i)=>i));
for(const[n,d]of W.PACKS)for(const x of d){a.equal(x.length,5,x[0]);a(x[2].includes(`[${x[0]}]`)&&/[.!?]$/.test(x[2])&&x[3],x[0]);a.equal(/요$/.test(x[0]),/다$/.test(x[4]),x[0]);a(bare.has(x[0]),x[0]);a(spoken.has(x[2].replace(/[[\]]/g,'')),x[2])}
globalThis.COURSE=K;const P=blank();RV.learn(P,'pack30-w0',true,1);const c=RV.learned(P,require('./scenes.js').SCENES)[0];a.equal(c.ko,K.packs[30][1][0][0]);a(!/[[\]]|undefined/.test(c.why)&&c.why);delete globalThis.COURSE;console.log('words ok')}
// ---- the pop-up dictionary ----
{const D=require('./dict.js'),L=require('./lines.js'),f=w=>D.find(w)[0],got=w=>{const h=f(w);return h?[h.word,...h.parts.map(p=>p[0])].join(' '):''};
for(const l of L)for(const w of l[1].split(/[^가-힣]+/))if(w)a(f(w),'no meaning for '+w+' in '+l[1]);
for(const[w,x]of Object.entries({먹었어요:'먹다 -았/었 -아/어요',갈게요:'가다 -(으)ㄹ게요',추워졌어요:'춥다 -아/어지다 -았/었 -아/어요',걸어서:'걷다 -아/어서',지으세요:'짓다 -(으)세요',서울에서는:'서울 에서 은/는',학생이에요:'학생 이다',친구예요:'친구 이다',나는:'나 은/는',하셨어요:'하다 -(으)시 -았/었 -아/어요',드셨어요:'드시다 -았/었 -아/어요',맛있었어요:'맛있다 -았/었 -아/어요',커피죠:'커피 이다 -죠?',하얀:'하얗다 -(으)ㄴ',만드는:'만들다 -는',몰라요:'모르다 -아/어요',오천:'오천',학교까지만:'학교 까지 만'}))a.equal(got(w),x);
a.equal(f('오천').en,'the number 5,000');a.equal(f('스물다섯').en,'the number 25');a(D.find('들어요').some(h=>h.word==='듣다')&&D.find('들어요').some(h=>h.word==='들다'));a.deepEqual(D.find('쿠쿠쿠'),[]);for(const w of['에서','에','을','한테','고','는데'])a(D.find(w)[0].ending,w);a.deepEqual(D.look('  <b>!').words,[]);
a.equal(D.search('eat')[0].word,'먹다');a.equal(D.search('먹었어요')[0].word,'먹다');a.deepEqual(D.search('((('),[]);a(D.find('베개가')[0].ex);
// Every saved word can be found again by its name.
for(const l of L)for(const w of l[1].split(/[^가-힣]+/))if(w)for(const h of D.find(w))a(h.ending||/^the number/.test(h.en)||D.get(h.word),h.word);
// Words a pack shows in the past still open from the present, and the other way round.
for(const[w,d]of[['끊겨요','끊기다'],['놓쳐요','놓치다'],['깨져요','깨지다'],['깨졌어요','깨지다'],['태어났어요','태어나다'],['넘어져요','넘어지다'],['젖어서','젖다']])a.equal(D.find(w)[0]?.word,d,w);
console.log('dictionary ok')}
// ---- the mock test ----
{const M=require('./mock.js'),D=require('./dict.js'),L=require('./lines.js');
for(const set of[0,1]){M.use(set);a.deepEqual([M.PARTS.listen.items.length,M.PARTS.read.items.length],[15,20]);
for(const k in M.PARTS){const it=M.PARTS[k].items;a.equal(it.reduce((n,x)=>n+x.pts,0),100);
it.forEach((x,i)=>{a.equal(new Set(x.a||x.fix).size,4);a(M.KIND[x.k]&&x.why&&(x.say?!x.text:x.text&&x.en),k+i);if(x.k==='gap')a(/\( ㉠? ?\)/.test(x.text));
for(const go of[0,1,2,3]){const o=M.options(k,i,go);a.deepEqual([...o].sort(),[...(x.a||x.fix)].sort());a.equal(o.filter((_,j)=>M.isRight(k,i,j,go)).length,1)}a(!M.isRight(k,i,null,0));
for(const w of JSON.stringify([x,M.KIND[x.k]]).replace(/<[^>]*>|\( ?㉠? ?\)[을]?/g,' ').split(/[^가-힣]+/))if(w&&!/^[가나다라]$/.test(w))a(D.find(w).length,'dictionary: '+w)});
for(const go of[0,1,2,3]){const all=it.map((_,i)=>M.options(k,i,go).indexOf(M.right(k,i)));a.equal(M.score(k,all,go),100);a.equal(M.score(k,all.map(()=>null),go),0);for(let j=0;j<4;j++)a(all.filter(x=>x===j).length<=it.length*.34)}}}M.use(0);
for(const l of[...M.lines,...M.lines2])a(L.some(x=>x[0]===l[0]&&x[1]===l[1]),l[1]);
a.deepEqual([79,80,139,140].map(M.level),[0,1,1,2]);console.log('mock ok')}
// ---- why a particle was wrong ----
{const G=require('./particles.js');for(const q of G.rounds.slice(0,4).flatMap(r=>r.q))for(const w of q.wrong){const e=G.explain(q,w);a(e.no.length>20&&e.tell&&!/undefined/.test(e.no),q.ko)}
for(const q of G.rounds[4].q)a(q.why);
a(/any|doing/.test(G.explain(G.rounds[2].q[0],'가').no));a(/not for times/.test(G.explain(G.rounds[3].q[4],'에서').no));
a.equal(G.compare('카페에 일해요','카페에서 일해요'),'에 is where something is, where it is going, or when. 에서 is where an action happens, or where it starts, and that is what fits here.');
a(/shape is 이/.test(G.compare('물가 없어요','물이 없어요')));a.equal(G.compare('저는 가요','저는 갔어요'),'');a(/있어요 and 없어요/.test(G.compare('토요일에 시간을 있어요','토요일에 시간이 있어요',true)));a(/좋아하다/.test(G.compare('드라마가 좋아해요','드라마를 좋아해요.',true)));a(/go to takes 에/.test(G.compare('홍대를 갔어요','홍대에 갔어요',true)));a.equal(G.compare('홍대를 가요','홍대에 갔어요',true),'');console.log('why ok')}
{const B=require('./nabi.js'),d=(i,t,x)=>B.did('s'+(20+i),[{ko:'한테 보다 까요'},{me:true,text:t}],x);a.deepEqual(d(4,'할머니 선물이에요',[1]),[]);a.deepEqual(d(4,'할머니께 드릴 거예요',[1,2]),[1]);a.deepEqual(d(4,'장갑보다 예뻐요',[2]),[2]);a.deepEqual(d(1,'영화 보고 싶어요',[2]),[]);a.deepEqual(d(1,'운동하고 자요',[2]),[2]);a.deepEqual(d(0,'저도 커피를 좋아해요',[3]),[3]);a.deepEqual(d(2,'저녁 먹으러 가요',[1,3]),[3]);a.deepEqual(d(3,'부산에 갈 거예요',[1,2]),[1]);a.deepEqual(d(5,'피곤하지 않아요',[2,3]),[2]);a.deepEqual(B.did('s14',[{me:true,text:'네'}],[1]),[1]);console.log('tasks ok')}

// ---- normal replies, judged the way the app does it: [place question, reply → what they say back or the next question] ----
{const L0=require('./logic.js'),{SCENES,whyNot}=require('./scenes.js'),FIX=require('./fix.js'),TW=require('./twists.js');
const models=k=>{const T=SCENES[k].talk;return[...Object.values(T.HINTS).flat().map(h=>h[0]),...(T.xhints||[]).map(h=>h[0]),...TW.GOALS[k].flatMap(g=>Object.values(g[2]).map(h=>h[0])),...SCENES[k].phrases.map(p=>p[0])]};
const base={cafe:{drink:{},temp:{drink:'am'},size:{drink:'am',temp:'hot'},place:{drink:'am',temp:'hot',size:'S'},ice:{twist:'ice',drink:'am',temp:'ice',size:'S',place:'go'},small:{twist:'small',drink:'am',temp:'hot',size:'S',place:'go'},wait:{twist:'wait',drink:'am',temp:'hot',size:'S',place:'go'},pay:{twist:'wait',twistDone:true,drink:'am',temp:'hot',size:'S',place:'go'},receipt:{twist:'wait',twistDone:true,paid:true,drink:'am',temp:'hot',size:'S',place:'go'}}};
const FO={people:1,n:2,twist:'mixup',dishes:[]},bul=[['불고기',1]],TA={twist:'detour',talk:'first'},ST={twist:'offer',items:[]},SR={twist:'closed',way:0},RI={name:true,from:true,twist:'age',asked:0};
base.food={people:{twist:'mixup',dishes:[]},wait:{people:true,n:2,twist:'wait',dishes:[]},order:FO,more:{...FO,dishes:bul},min:{...FO,twist:'two',dishes:bul},spicy:{...FO,dishes:[['김치찌개',1]]},mixup:{...FO,dishes:bul,enough:true},banchan:{...FO,dishes:bul,enough:true,twistDone:true},enjoy:{...FO,dishes:bul,enough:true,twistDone:true,banchan:true},pay:{...FO,dishes:bul,enough:true,twistDone:true,banchan:true,enjoyed:true}};
base.taxi={dest:TA,exit:{...TA,dest:'홍대'},from:{...TA,talk:'from',dest:'홍대',exit:'any'},first:{...TA,dest:'홍대',exit:'any'},detour:{...TA,dest:'홍대',exit:'any',talked:true},uturn:{...TA,twist:'uturn',dest:'홍대',exit:'any',talked:true},stop:{...TA,dest:'홍대',exit:'any',talked:true,twistDone:true},cash:{...TA,twist:'cash',dest:'홍대',exit:'any',talked:true,stop:true,card:true},receipt:{...TA,twistDone:true,dest:'홍대',exit:'any',talked:true,stop:true,paid:true}};base.taxi.pay={...base.taxi.stop,stop:true};base.taxi.atm={...base.taxi.cash,nocash:true};
base.store={ask:ST,more:{...ST,items:['물']},soldout:{...ST,twist:'soldout',items:['삼각김밥']},heat:{...ST,items:['김밥','물']},offer:{...ST,items:['물','우유']},bag:{...ST,items:['물','우유'],twistDone:true},pay:{...ST,items:['물','우유'],twistDone:true,bag:true},nocard:{...ST,twist:'card',items:['물','우유'],bag:true,card:true},receipt:{...ST,items:['물','우유'],twistDone:true,bag:true,paid:true}};
const P={...SR,place:true,closes:true};base.street={place:SR,way:P,check:{...P,told:true},closed:{...P,told:true,checked:true},far:{...P,twist:'far',far:true,told:true,checked:true},together:{...P,twist:'together',told:true,checked:true},praise:{...P,told:true,checked:true,twistDone:true},more:{...P,told:true,checked:true,twistDone:true,praised:true},bye:{...P,told:true,checked:true,twistDone:true,praised:true,more:true}};
base.river={name:{twist:'age',asked:0},from:{name:true,twist:'age',asked:0},speak:{...RI,twist:'casual'},did:RI,food:{...RI,did:true},hard:{...RI,did:true,food:true},why:{...RI,did:true,food:true,hard:true},ask:{...RI,did:true,food:true,hard:true,why:true},age:{...RI,did:true,food:true,hard:true,why:true,asked:2},invite:{...RI,twist:'invite',did:true,food:true,hard:true,why:true,asked:2},bye:{...RI,did:true,food:true,hard:true,why:true,asked:2,twistDone:true}};
const go=(k,st,t)=>{const T=SCENES[k].talk,o={hi:true,...base[k][st]};a.equal(T.nextState(o),st);const r=FIX.judge(T,o,st,t,models(k));if(r.reply)a(said.has(r.reply[0]),'not recorded: '+r.reply[0]);return[r,T.nextState(r.o)]};
const L=`cafe drink|잠시만요=천천히 보세요;음, 아메리카노 주세요=temp
cafe temp|차갑게 해 주세요=size;뜨겁게 해 주세요=size;시원하게 주세요=size;얼음 넣어 주세요=size;찬 거요=size;너무 뜨겁지 않게 해 주세요=size
cafe size|아이스 아메리카노 주세요=size;aiseu americano juseyo=size;네=no
cafe place|싸 주세요=wait;갖고 갈게요=wait;안에서 마실게요=wait;아뇨=wait;아닙니다=wait;비싸요=no
cafe ice|얼음 없이 주세요=그렇게 해;아뇨=ice;뜨겁게 해 주세요=pay
cafe wait|그럼요=pay;얼마나 걸려요?=십 분;얼마나 기다려야 돼요?=십 분;아, 네=pay;아뇨=left;못 기다려요=left;시간이 없어요=left;기다리겠습니다=pay
cafe pay|얼마예요?=pay;잠깐만요=천천히 하세요;카드로 하겠습니다=receipt
food people|두 명입니다=order;친구하고 저요=order
food wait|얼마나 기다려야 돼요?=십 분;아뇨=left;못 기다려요=left
food order|뭐가 제일 맛있어요?=불고기가 제일;제일 맛있는 게 뭐예요?=불고기가 제일;잠깐만요=천천히 보세요;아직 안 정했어요=천천히 보세요;불고기로 하겠습니다=more
food more|없습니다=mixup;아뇨=mixup;이거면 돼요=mixup;됐습니다=mixup
food min|일 인분만 주세요=min;아뇨=order
food enjoy|맛없었어요=미안해요;맛있었습니다=고마워요
taxi dest|여기 가 주세요=dest;광화문이요=dest;홍대로 갑시다=exit;바나나=no
taxi from|체코요=여행;벨기에에서 왔습니다=여행;그리스 사람이에요=여행;한국에 살아요=반가워요
taxi first|작년에 왔어요=또 오셨;두 번 왔어요=또 오셨;처음 아니에요=또 오셨;아뇨=또 오셨;네, 처음 왔어요=여행;한 번도 안 와 봤어요=여행
taxi detour|아뇨=그냥 갈게요;안 돼요=그냥 갈게요;그럼요=stop
taxi cash|없습니다=atm;있습니다=receipt
store ask|그냥 구경할게요=천천히 보세요;그냥 보고 있어요=천천히 보세요;잠깐만요=천천히 보세요;물 있습니까?=저기 있어요
store more|이거면 돼요=offer;이게 전부예요=offer;없습니다=offer;아뇨=offer
store nocard|잠깐만요=천천히 하세요;없습니다=현금으로
street closed|몇 시에 열어요?=아홉 시
street far|교통카드는 어디에서 사요?=편의점에서;없습니다=편의점에서
street more|없습니다=bye;아뇨=bye
river name|잠깐만요=천천히 해요;수지입니다=이름이 예뻐요
river speak|안 좋아요=존댓말;그럼요=친구야
river did|길을 잃었어요=힘들었겠;지갑을 잃어버렸어요=힘들었겠;지갑을 잃어버렸는데 찾았어요=좋았겠;아무 데도 못 갔어요=아직;음식이 맛없었어요=아쉬웠겠;사흘 동안 먹었어요=맛있었겠;비빔밥을 먹었습니다=맛있었겠
river food|문제없어요=대단해요;못 먹는 거 없어요=대단해요;없어서 못 먹어요=대단해요;그럼요=대단해요;안 좋아해요=잘 못 먹;좋아하지 않아요=잘 못 먹;아뇨=잘 못 먹;먹을 수 없어요=잘 못 먹
river hard|쉽지 않아요=정말 잘해;안 쉬워요=정말 잘해;재미없어요=그 마음;안 어려워요=다행;어렵지 않아요=다행;재미있습니다=다행
river why|남편이 한국 사람이에요=멋있;그냥요=그렇군요;한국에 살아요=멋있
river invite|안 바빠요=좋아요;바빠요=다음에;토요일은 안 돼요=다음에`;
for(const l of L.split('\n')){const[h,b]=l.split('|'),[k,st]=h.split(' ');for(const c of b.split(';')){const[t,want]=c.split('='),[r,n]=go(k,st,t),got=!r.ok?'no':r.o.left?'left':/^[a-z]+$/.test(want)?n:r.reply?.[0]||n;a(got===want||/[가-힣]/.test(want)&&got.includes(want),`${h}: ${t} gave ${got}, not ${want}`)}}
// Whatever the app itself suggests must be understood at that question.
for(const k in base)for(const st in base[k]){const T=SCENES[k].talk;for(const t of[T.TIPS[st][0],...T.hints(base[k][st],st).map(h=>h[0])]){const[r]=go(k,st,t);a(r.ok&&!r.rescue,k+' '+st+': '+t)}}
for(const[x,y]of[['없습니다','없어요'],['음, 네','네'],['가겠습니다','갈게요'],['갑니다','가요'],['매웠습니다','매웠어요'],['맵습니다','매워요'],['잘 먹겠습니다','잘 먹겠어요'],['저는 학생입니다','저는 학생이에요'],['물 있어요?','물 있어요?']])a.equal(L0.everyday(x),y);
a(/wrong order/.test(whyNot(['컵','작은'],['작은','컵'],'작다','x'))&&!/x$/.test(whyNot(['컵','작은'],['작은','컵'],'작다','x')));a(/작다.*belong/.test(whyNot(['작다','컵'],['작은','컵'],'작다','x')));
const LO=require('./longer.js'),bus=LO.all.find(x=>x.d[0]==='지하철로');for(const x of LO.all)a(LO.said(LO.at(x,2),x)!==undefined);if(bus)a(LO.said(LO.at(bus,3).replace('지하철로','지하철 타고'),bus).ok);
const GU=require('./guess.js'),hear=(r,ko,t)=>GU.hear(r,GU.rounds[r].items.findIndex(x=>x.ko===ko),t).kind;
for(const[r,ko,t]of[[0,'떡볶이','쌀로 만들어요'],[0,'냉면','여름에 먹어요'],[0,'냉면','얼음이 있어요'],[0,'비빔밥','비벼 먹어요'],[0,'비빔밥','고추장을 넣어요'],[1,'딸기 주스','빨간색이에요'],[2,'휴지','코를 닦아요'],[2,'휴지','얼굴을 닦을 때 써요'],[2,'휴지','코 풀 때 써요'],[2,'칫솔','이를 닦아요'],[3,'은행','돈이 없어요'],[3,'약국','감기에 걸렸어요']])a(['got','more','same'].includes(hear(r,ko,t)),ko+': '+t+' '+hear(r,ko,t));
console.log('normal replies ok')}

// ---- speaking at the end of First steps ----
{const Y=require('./stepsay.js'),K=require('./course.js'),rm=require('./roman.js'),ro=typeof rm==='function'?rm:rm.roman;
K.steps.forEach((s,i)=>s.try.forEach(t=>{const good=t[1];a(Y.ALSO[good],good);for(const x of[good,ro(good),...Y.ALSO[good].split('|')])a(Y.check(i,good,x).ok,good+': '+x);
  for(const d of s.d)if(d[0]!==good&&!Y.ALSO[good].split('|').includes(d[0]))for(const x of[d[0],ro(d[0])]){const r=Y.check(i,good,x);a(!r.ok&&r.other===d,`${good} took ${x}`)}}));
for(const[i,g,t]of[[0,'안녕하세요','네, 안녕하세요!'],[5,'물 주세요','물 좀 주세요'],[1,'감사합니다','kamsahamnida'],[1,'죄송합니다','죄송함니다'],[8,'비싸요','너무 비싸요'],[9,'먹어요','점심 먹고 있어요'],[9,'봐요','영화를 봅니다'],[7,'없어요','아니요, 없어요'],[4,'얼마예요?','이거 얼마에요'],[6,'저는 학생이에요','저는 학생입니다'],[3,'다시 한번요','다시 한 번 말해 주세요']])a(Y.check(i,g,t).ok,g+': '+t);
for(const[i,g,t]of[[8,'맛있어요','안 맛있어요'],[8,'맛있어요','맛없어요'],[9,'가요','안 가요'],[8,'매워요','안 매워요'],[0,'안녕하세요','바나나'],[9,'봐요','와요']])a(!Y.check(i,g,t).ok,g+' took '+t);
a.equal(Y.check(5,'물 주세요','물').miss,'주세요');console.log('first steps speaking ok')}

// ---- numbers and dates ----
{const N=require('./numbers.js'),R=require('./roman.js'),L=require('./lines.js');a.equal(N.lessons.length,10);
N.lessons.forEach((l,i)=>{a(l.d.length>=10);a.equal(new Set(l.d.map(x=>x[1])).size,l.d.length,l.name);for(const t of l.try){a.equal(new Set(t.slice(1,4)).size,3);for(const x of t.slice(1,4))a(l.d.some(y=>y[0]===x),x)}
  for(const p of l.d){a(L.some(x=>x[1].replace(/[.!]$/,'')===p[0]),'not recorded: '+p[0]);
    for(const t of[p[0],R(p[0]),p[0].replace(/ /g,'')])a(N.check(i,p[0],t).ok,`${p[0]} refused ${t}`);
    for(const q of l.d)if(q!==p)for(const t of[q[0],R(q[0])]){const r=N.check(i,p[0],t);a(!r.ok&&r.other===q,`${p[0]} took ${t}`)}}});
for(const[i,g,...t]of[[0,'삼 층','3층이요','3층'],[1,'삼십오 번','35번 버스요'],[2,'만 이천 원','12,000원이에요','만2천원','1만 2천 원'],[3,'두 잔','2잔 주세요','커피 두 잔이요'],[4,'스물다섯 살','25살이에요'],[4,'두 명','둘이요','2명'],[5,'세 시 반','3시 반','3시 30분에 만나요','3:30'],[7,'시월','10월이에요'],[8,'십이월 이십오 일','12월 25일이에요'],[9,'내일 저녁 일곱 시요','내일 저녁 7시'],[9,'토요일 여섯 시에 네 명이요','토요일 6시 4명이요'],[9,'공일공 일이삼사 오육칠팔이에요','010-1234-5678']])for(const x of t)a(N.check(i,g,x).ok,g+': '+x);
for(const[i,g,x,re]of[[0,'삼 층','세 층',/wrong set/],[0,'일 층','셋 층',/3rd floor.*삼 층/],[5,'세 시 반','삼 시 반',/wrong set/],[4,'스물다섯 살','이십오 살',/wrong set/],[3,'두 잔','둘 잔',/shorter/],[7,'유월','육월',/유월/],[7,'시월','십월',/시월/],[8,'팔월 삼십일 일','8월 30일',/30.*31/],[4,'두 명','두 분',/polite/]]){const r=N.check(i,g,x);a(!r.ok&&re.test(r.why),`${g} < ${x}: ${JSON.stringify(r)}`)}
a.equal(N.check(0,'삼 층','삼').miss,'층');a.equal(N.check(5,'오후 네 시','네 시').miss,'오후');a(!N.check(4,'두 명','두 명 아니에요').ok);a(N.dates.length>=18);
console.log('numbers and dates ok')}

// ---- verb changes ----
{const V=require('./verbs.js'),RO=require('./roman.js'),D=require('./dict.js'),RV=require('./review.js'),L=require('./lines.js'),said=new Set(L.map(l=>l[1].replace(/[.!]$/,'')));
a.equal(V.rounds.length,9);a(V.all.length>=59);a.equal(new Set(V.all.map(v=>v.d)).size,V.all.length-2);
for(const v of V.all){a(v.f.includes(V.key(v)),v.d);a.equal(v.no.length,2,v.d);a(D.find(v.d).some(e=>e.word===v.d),'not in the dictionary: '+v.d);
 for(const t of [v.f[0],v.f[1],V.full(v).replace(/[.!]$/,'')])a(said.has(t),'not recorded: '+t);
 for(const i of [0,1]){for(const t of [v.f[i],RO(v.f[i]),V.full(v).replace(/\S+$/,'')+v.f[i]+'.'])a(V.check(v,i,t).ok,v.d+' '+t);for(const t of [v.f[1-i],RO(v.f[1-i]),v.d,...v.no.map(x=>x[0])]){const r=V.check(v,i,t);a(!r.ok&&r.why,v.d+' '+i+' '+t)}}
 for(const [w] of v.no){a(!v.f.includes(w));a(V.why(v,w)&&!/undefined/.test(V.why(v,w)),v.d+' '+w)}}
const v=d=>V.all.find(x=>x.d===d);a(V.check(v('낫다'),0,'낳아요').ok);a(V.check(v('맵다'),1,'매웠습니다').ok);a(V.check(v('예쁘다'),0,'이뻐요').ok);a(/turns into/.test(V.check(v('맵다'),1,'맵었어요').why));a(/everyday/.test(V.check(v('살다'),0,'살아요').why));a(!V.check(v('춥다'),0,'더워요').ok);
const P={at:Object.fromEntries(Object.keys(require('./scenes.js').SCENES).map(k=>[k,{g:0,done:[]}])),rev:{'verb3-v0':{b:0,d:0}}};a.deepEqual(RV.learned(P,require('./scenes.js').SCENES).map(c=>[c.id,c.ans.join(' ')]),[['verb3-v0','이 김치는 너무 매워요']]);
console.log('verbs ok')}

// ---- off script chats ----
{const C=require('./chats.js'),RO=require('./roman.js'),L=require('./lines.js'),{SCENES}=require('./scenes.js'),said=new Set(L.map(l=>l[0]+l[1])),Q=(r,i)=>C.rounds[r].qs[i],h=(r,i,t)=>C.hear(Q(r,i),t);
a.equal(C.rounds.length,6);a.equal(new Set(C.rounds.map(r=>r.host)).size,6);
for(const r of C.rounds){a.equal(r.qs.length,5);for(const x of r.qs){const y=C.hear(x,x.long[0]);a.equal(y.kind,'yes',x.long[0]);a(C.more(x,x.long[0]),x.long[0]);a.equal(C.slip(x,x.long[0]),null,x.long[0]);const z=C.hear(x,RO(x.long[0]));a(z.kind==='yes'&&z.got===y.got,'romanised: '+x.long[0]);
 a.equal(C.hear(x,r.ask).kind,'back');a(C.hear(x,x.long[0]+' '+r.ask).ask);a.equal(C.hear(x,'다시 한번 말해 주세요').kind,'again');a.equal(C.hear(x,'천천히 말해 주세요').kind,'slow');a.equal(C.hear(x,'무슨 뜻이에요?').kind,'mean');a.equal(C.hear(x,'hello').kind,'lost');
 for(const l of [x.q,x.easy,x.me,...x.kinds.map(k=>k.slice(1,3))])a(said.has(SCENES[r.host].who+l[0]),l[0]+' '+l[1])}}
for(const [r,i,t,g] of [[0,0,'말레이시아 사람이에요','the country you come from'],[0,1,'안 좋아해요',"coffee isn't your thing"],[0,3,'첫 번째예요',"it's your first visit"],[0,3,'아니요',"you've been before"],[2,0,'진짜 맛있어요','you like it'],[2,0,'안 매워요',"it isn't spicy"],[2,1,'아니요, 못 먹어요',"you can't eat spicy food"],[4,1,'안 어려워요','you manage fine'],[4,3,'집에서 쉬어요. 가끔 자요','you stay in'],[5,3,'못 지내요',"it's been hard"],[5,1,'5월 3일이에요','the date']])a.equal(h(r,i,t).got,g,t);
a.equal(h(1,1,'피자').kind,'any');a.equal(h(0,2,'모르겠어요').kind,'pass');a.equal(h(5,4,'사장님은 친절해요').ask,false);a(h(0,0,'미국에서 왔어요. 사장님은요?').ask);
const s=(r,i,t)=>C.slip(Q(r,i),t)?.[0];a.equal(s(0,0,'싱가포르에 왔어요'),'싱가포르에서 왔어요');a.equal(s(0,1,'커피를 맛있어요'),'커피가 맛있어요');a.equal(s(0,2,'홍대에 갔어요'),'갈 거예요');a.equal(s(3,3,'집에 쉬었어요'),'집에서 쉬었어요');a.equal(s(3,3,'아침에 먹었어요'),undefined);a.equal(s(5,2,'펭귄를 좋아해요'),'펭귄을');a.equal(s(1,2,'재미있어'),'재미있어요');
a(!C.more(Q(0,1),'네 맛있어요'));a.equal(C.deal(0,[1,2]).length,4);a.equal(C.deal(0,[1,2])[0],0);a(C.deal(0,[1,2]).includes(3)&&C.deal(0,[1,2]).includes(4));
a.equal(C.score([{ok:1},{ok:1,more:1},{ok:1,ask:1},{ok:1}]),100);a.equal(C.score([{ok:1},{},{ok:1},{ok:1}]),60);console.log('chats ok')}
