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
