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
a.equal(L.won(4500),'사천오백 원');a.equal(L.won(5000),'오천 원');a.equal(L.won(11000),'만천 원');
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

// ---- every line needs its three audio files, and every tile set needs unique tiles ----
const fs=require('fs'),lines=require('./lines.js'),{SCENES}=require('./scenes.js');
lines.forEach((l,i)=>{for(const k of'snf')a(fs.existsSync(`${__dirname}/../docs/audio/${k}${i}.mp3`),`no audio ${k}${i}: ${l[1]}`)});
for(const c of Object.values(SCENES))for(const g of c.grammar)for(const d of g.d)a.equal(new Set([...d[1],d[2]]).size,d[1].length+1,d[0]);
console.log('audio ok');
