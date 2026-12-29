// ---------- the TOPIK path ---------- (inserted into page.html's script)
let leaf='',unitAt=-1; // leaf: the open step of a unit. unitAt: the unit to go back to while its words, scene or Nabi part is open.
const UNITKEYS=i=>['pack'+(PATH.PACK0+i),'unit'+i,'talk'+(PATH.SCENE0+i),'say'+i,'exam'+i];
const unitDid=i=>UNITKEYS(i).filter(k=>P.best[k]>=80).length;
const unitNext=()=>PATH.UNITS.findIndex((_,i)=>unitDid(i)<5);
const knows=w=>{const u=w.match(/^u(\d+)\.(\d)$/),s=u||w.match(/^([a-z]+)(\d)$/);return u?P.best['unit'+u[1]]>=80:P.at[s[1]].g>=(+s[2]+1)*4};
const mapDone=l=>l.points.filter(x=>knows(x[2])).length;
const unitsOf=l=>PATH.UNITS.map((u,i)=>[u,i]).slice(l.first,l.first+l.n);
// A level on the home page. Only the one you are on is open, so the page stays short.
const levelPart=(l,no,now)=>`<section class="part"><h3>${no}. ${l.name}</h3><p>${mapDone(l)} of ${l.points.length} grammar points learned.</p><details class="acts" ${Math.max(0,PATH.LEVELS.findIndex(x=>unitsOf(x).some(([,i])=>unitDid(i)<5)))===PATH.LEVELS.indexOf(l)?'open':''}><summary>${l.n} units<small>${unitsOf(l).filter(([,i])=>unitDid(i)===5).length} finished</small></summary><div class="path">${unitsOf(l).map(([,i])=>unitTool(i,now&&i===unitNext())).join('')}</div></details></section>`;
const unitTool=(i,now)=>item('unit',i,String(i+1),PATH.UNITS[i].name,unitDid(i)?`${unitDid(i)} of 5 steps`:PATH.UNITS[i].goal,{n:unitDid(i),of:5,now,gold:unitDid(i)===5});
function unitMap(L){
  const row=x=>`<li class="${knows(x[2])?'done':''}">${bean(knows(x[2]))}<span><span class="ko" lang="ko">${x[0]}</span> <small>${x[1]}</small>${knows(x[2])?'<span class="sr"> (learned)</span>':''}</span></li>`;
  const box=(name,l,a,v)=>`<details class="acts"><summary>${name}<small>${l.filter(x=>knows(x[2])).length} of ${l.length} learned</small></summary><ul class="goals pts">${l.map(row).join('')}</ul><button data-a="${a}" data-v="${v}">${a==='unit'?'Open the unit':'Go to the six places'}</button></details>`;
  return box('In the six places',L.points.filter(x=>x[2][0]!=='u'),'mode','home')+unitsOf(L).map(([u,i])=>box(`Unit ${i+1}. ${u.name}`,L.points.filter(x=>x[2].startsWith(`u${i}.`)),'unit',i)).join('');
}
const patternCard=(g,dot='')=>`<details><summary><span class="dot ${dot}"></span><span class="ko" lang="ko">${g.form}</span><small>${g.name}</small></summary><p>${g.why}</p>${g.d.map(d=>{const ko=PATH.dot(PATH.plain(d[1]));return `<button data-a="speak" data-v="${esc(ko)}" class="ex">${play}<span><span class="ko" lang="ko">${PATH.dot(d[1]).replace(/\[(.+?)\]/g,'<u>$1</u>')}</span><small>${d[0]}. ${d[4]}</small></span></button>`}).join('')}</details>`;
const UNITVIEW={unit:()=>{
  if(Q)return quizView();const u=PATH.UNITS[lesson],n=unitNext();
  if(!u)return `<h2>Your syllabus map</h2><p>The grammar for TOPIK I, which covers Levels 1 and 2. Each unit puts four patterns to work in a real situation.</p>${PATH.LEVELS.map(l=>`<h3>${l.name}</h3><p>${mapDone(l)} of ${l.points.length} grammar points learned.</p>${meter(mapDone(l),l.points.length)}${unitMap(l)}`).join('')}<p>Each point is ticked once you finish its Build step or grammar drill. TOPIK is also a reading and listening test, so you will need more words than these units teach.</p><div class="path">${tool('mock','시','Mini TOPIK I tests','Find out where you stand')}</div>`;
  if(leaf==='grammar')return `<h2>Grammar</h2><p>Four patterns. Open each one, tap the examples and say them out loud. Then play the drill.</p><div class="guide">${u.grammar.map(g=>patternCard(g)).join('')}</div><button class="go" data-a="quizgo" data-v="unit">Play the drill</button>`;
  if(leaf==='say')return sayView();
  const done=k=>P.best[k]>=80,K=UNITKEYS(lesson),st=[['words','단','New words','Twelve words you will use here',K[0]],['grammar','법','Grammar',u.grammar.map(g=>g.name).join(', '),K[1]],['scene','극',u.scene.name,'Listen, then play a part',K[2]],['say','말','Say it','Five sentences from memory',K[3]],...(brain?[['nabi','나','Act it out with Nabi','A free chat that needs the new grammar. Optional','']]:[]),['exam','시','TOPIK check','Six questions like the real test',K[4]]],now=st.find(s=>s[4]&&!done(s[4]))?.[0];
  return `<h2>${lesson+1}. ${u.name}</h2><p>${u.goal}</p><div class="path">${st.map(s=>item('unitgo',s[0],s[1],s[2],s[4]&&P.best[s[4]]!==undefined?(done(s[4])?'\u2713 Done. ':'Try again. ')+`Best ${P.best[s[4]]}%`:s[0]==='nabi'&&P.best['act'+(PATH.SCENE0+lesson)]>=100?'\u2713 All three tasks done':s[3],{now:s[0]===now})).join('')}</div>${now?'':`<div class="goal"><b>Unit finished</b><p>Its sentences and words now come back in Review.</p></div>${PATH.UNITS[lesson+1]?`${PATH.LEVELS.some(l=>l.first===lesson+1)?'<p><b>That was the last unit of this level.</b></p>':''}<button class="go" data-a="unit" data-v="${lesson+1}">Next unit</button>`:''}`}`;
}};
function sayView(){
  const q=T?.list?.[T.turn],mic=SR&&!micOff,row=x=>`<button data-a="speak" data-v="${esc(PATH.plain(x[1]))}" class="ex">${play}<span><span class="ko" lang="ko">${PATH.plain(x[1])}</span><small>${x[0]}</small></span></button>`;
  if(!T)return '';
  if(!q)return `<h2>${T.ok} of ${T.list.length} without looking</h2><p>${T.ok===T.list.length?'You built every one yourself.':'Tap any sentence to hear it, then try again.'}</p><div class="book">${T.list.map(row).join('')}</div><div class="row"><button class="go" data-a="unit" data-v="${lesson}">Back to the unit</button><button data-a="unitgo" data-v="say">Say them again</button></div>`;
  const open=T.done||T.show;
  return `<h2>Say it in Korean</h2><p>${T.turn+1} of ${T.list.length}</p><div class="goal"><b>${q[0]}</b></div>${T.done?"<p><b>Yes, that's it.</b></p>":`<div class="talk">${mic?micBtn():''}<p id="live">${listening?'Listening\u2026':T.said?`Heard: <span class="ko" lang="ko">${esc(T.said)}</span>. ${T.got==='point'?'Nearly. Check the ending or the small word after the noun.':'Not quite the same. Try again?'}`:mic?'Tap the mic and say it':"Voice input isn't available here, so type it."}</p></div><form id="f"><input id="say" lang="ko" autocomplete="off" aria-label="Type it in Korean" placeholder="Or type in Korean"><button>Check</button></form>`}${open?`<div class="book">${row(q)}</div><button class="go" data-a="saynext">${T.done?'Next':'I said it'}</button>`:'<button data-a="sayshow" style="justify-self:start">Show me</button>'}`;
}
function sayCheck(alts){const q=T?.list?.[T.turn];if(!q||T.done)return;
  const all=alts.flatMap(a=>[a,...FIX.readings(a,[PATH.plain(q[1])]).slice(FIX.hangul(a)?9:0)]),r=all.map(a=>PATH.said(REVIEW.spell(a),q[1],near));
  if(r.includes('yes')){tick('talk');T.done=true;if(!T.show)T.ok++;T.said='';face('happy');render();EXTRAACT.speak(PATH.plain(q[1]));return}
  const j=Math.max(0,r.indexOf('point'));T.got=r[j];T.said=alts[Math.min(j,alts.length-1)].replace(/[.]$/,'');face('confused');render()}
const UNITKINDS={
  // Two examples for each pattern, new ones first.
  unit:()=>mix(PATH.UNITS[lesson].grammar.flatMap((_,g)=>mix([0,1,2,3]).map(j=>g*4+j).sort((a,b)=>(P.rev[`unit${lesson}-d${a}`]?.b??-1)-(P.rev[`unit${lesson}-d${b}`]?.b??-1)).slice(0,2))).map(i=>{const x=PATH.at(lesson,i),ko=PATH.dot(PATH.plain(x[1]));return{id:`unit${lesson}-d${i}`,again:1,no:()=>({no:'',tell:PATH.UNITS[lesson].grammar[i>>2].why}),say:ko,who:'r',ko:1,title:'What goes in the gap?',ask:`<span class="ko" lang="ko" style="font-size:24px">${PATH.swap(PATH.dot(x[1]),'<u>\u2003\u2003</u>')}</span><small>${x[0]}</small>`,ans:PATH.key(x[1]),opts:[x[2],x[3]],after:ko,why:x[4]}}),
  exam:()=>PATH.UNITS[lesson].exam.map(x=>{const t={hear:['Listen and choose the reply'],news:['Listen. Which one is true?'],topic:['What is this about?','무엇에 대한 이야기입니까?'],gap:['What goes in the gap?','빈칸에 알맞은 것을 고르십시오.'],sign:['What does this sign mean?','무슨 뜻입니까?'],not:['Which one is not true?','맞지 않는 것을 고르십시오.'],read:['Which one is true?','맞는 것을 고르십시오.']}[x.k];
    return{title:t[0],say:x.who?x.q:'',who:x.who,ko:1,ask:x.who?'':`<small lang="ko">${t[1]}</small><span class="ko" lang="ko" style="font-size:21px">${x.q.replace('( )','<u>\u2003\u2003</u>')}</span>`,ans:x.a[0],opts:x.a.slice(1),after:x.who?x.q:x.k==='gap'?x.q.replace('( )',x.a[0]):x.a[0],why:(x.en?`"${x.en}" `:'')+x.why}}),
};
const UNITACT={
  unit:v=>{EXTRAACT.mode('unit');lesson=+v;go(PATH.UNITS[lesson].scene.art);render()},
  unitgo:k=>{const i=lesson;
    if(k==='words'||k==='scene'){EXTRAACT.mode(k==='words'?'words':'talks');unitAt=i;EXTRAACT.lesson(k==='words'?PATH.PACK0+i:PATH.SCENE0+i)}
    else if(k==='nabi'){unitAt=i;NABIACT.nabirole(PATH.SCENE0+i)}
    else if(k==='exam')EXTRAACT.quizgo('exam');
    else{hush();note();leaf=k;T=k==='say'?{list:mix(PATH.UNITS[i].say),turn:0,ok:0,said:'',got:'',show:false,done:false}:null;face('idle');render();scrollTo(0,0)}},
  sayshow:()=>{T.show=true;if(listening)rec?.abort();render();EXTRAACT.speak(PATH.plain(T.list[T.turn][1]))},
  saynext:()=>{hush();if(listening)rec?.abort();Object.assign(T,{turn:T.turn+1,said:'',got:'',show:false,done:false});const end=T.turn>=T.list.length;if(end){const k='say'+lesson;P.best[k]=Math.max(P.best[k]||0,Math.round(T.ok/T.list.length*100))}face(end?'happy':'idle');render();scrollTo(0,0)},
};
