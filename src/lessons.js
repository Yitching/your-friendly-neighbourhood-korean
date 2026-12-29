// ---------- first steps, word packs and short scenes ---------- (inserted into page.html's script)
let T=null; // the short scene being played: {turn,said,tries}
const chatOf=(d,n)=>`<div class="chat">${d.slice(0,n).map(x=>`<p class="${x[0]==='o'?'me':''}"><span class="ko" lang="ko">${x[1]}</span><small>${x[2]}</small></p>`).join('')}</div>`;
const LESSONS={
steps:()=>{if(Q)return quizView();const l=COURSE.steps[lesson];
if(!l)return `<h2>First steps</h2><p>Ten short lessons for complete beginners. No reading needed: the sounds are written in English letters.</p><div class="list">${COURSE.steps.map((x,i)=>`<button data-a="lesson" data-v="${i}">${bean(P.best['step'+i]>=80)}<span><span class="ko">${i+1}. ${x.name}</span><small>${x.d.slice(0,2).map(y=>y[1].replace(/ \(.*/,'')).join(', ')}</small></span></button>`).join('')}</div>`;
return `<h2>${lesson+1}. ${l.name}</h2><div class="goal"><p>${l.tip}</p></div><p>Tap each one, listen, then say it out loud twice.</p><div class="book">${l.d.map(x=>`<button data-a="speak" data-v="${x[0]}" class="ex">${play}<span><span class="ko" lang="ko">${x[0]}</span><small>${x[1]}${x[2]?`. ${x[2]}`:''}</small></span></button>`).join('')}</div><button class="go" data-a="quizgo" data-v="step">Try it out</button>`},
words:()=>{if(Q)return quizView();const l=COURSE.packs[lesson];
if(!l)return `<h2>Word packs</h2><p>Twelve words at a time. Once you've played a pack, its words join your Review.</p><div class="tools">${COURSE.packs.map((x,i)=>{const n=x[1].filter((_,j)=>P.rev[`pack${i}-w${j}`]?.b>=2).length;return `<button data-a="lesson" data-v="${i}"><b>${x[0]}</b><small>${P.best['pack'+i]===undefined?'New':`${n} of ${x[1].length} sticking`}</small></button>`}).join('')}</div>`;
return `<h2>${l[0]}</h2><div class="letters">${l[1].map(x=>`<button data-a="speak" data-v="${x[0]}"><span class="ko mid" lang="ko">${x[0]}</span><small>${x[1]}</small></button>`).join('')}</div><button class="go" data-a="quizgo" data-v="pack">Play this pack</button>`},
talks:()=>{if(Q)return quizView();const l=COURSE.scenes[lesson];
if(!l)return `<h2>Short scenes</h2><p>Everyday moments beyond the six places. Listen first, then play Otter's part yourself.</p>${COURSE.GROUPS.map(g=>`<h3>${g}</h3><div class="list">${COURSE.scenes.map((x,i)=>x.in!==g?'':`<button data-a="lesson" data-v="${i}">${bean(P.best['talk'+i]>=100)}<span><span class="ko">${x.name}</span><small>${x.easy?'Easier. ':''}${x.about}</small></span></button>`).join('')}</div>`).join('')}`;
const d=l.d;
if(T?.turn>=d.length)return `<h2>You played the whole scene</h2><p>${T.miss?'You needed a little help. Play it again and see how far you get from memory.':'And you did it from memory.'}</p>${chatOf(d,d.length)}${makeYours(l)}<div class="row"><button class="go" data-a="role">Play it again</button>${brain?`<button data-a="nabirole" data-v="${lesson}">Act it out with Nabi</button>`:''}${unitAt>=0?`<button data-a="unit" data-v="${unitAt}">Back to the unit</button>`:'<button data-a="lesson" data-v="-1">Pick another scene</button>'}</div>`;
if(T){const x=d[T.turn],mic=SR&&!micOff,me=x[0]==='o';return `<h2>You are Otter</h2>${chatOf(d,T.turn)}${me?`<div class="goal">Your turn. Say: <b>${x[2]}</b></div><div class="talk">${mic?micBtn():''}<p id="live">${listening?'Listening\u2026':T.said?`Heard: <span class="ko" lang="ko">${esc(T.said)}</span>. Not quite the same. Try again?`:mic?'Tap the mic and say it':'Voice input isn\'t available here, so type it.'}</p></div><form id="f"><input id="say" lang="ko" autocomplete="off" aria-label="Type it in Korean" placeholder="Or type in Korean"><button>Check</button></form>${T.show?`<div class="tray" lang="ko">${x[1]}</div><div class="row"><button data-a="speak" data-v="${esc(x[1])}">Hear it</button><button class="go" data-a="rolenext">I said it</button></div>`:'<button data-a="roleshow" style="justify-self:start">Show me</button>'}`:'<p>Listen\u2026</p>'}`}
return `<h2>${l.name}</h2><p>${l.about}</p><button class="go" data-a="talkplay">${shownTalk?'Play it again':'Play the scene'}</button>${chatOf(d,shownTalk)}${shownTalk>=d.length?makeYours(l)+'<div class="row"><button class="go" data-a="quizgo" data-v="talk">Did you get it?</button><button data-a="role">Play Otter\'s part</button></div>':''}`},
longer:()=>LONGER.rounds[lesson]?longView():`<h2>Longer answers</h2><p>One word is correct, but it ends the chat. Grow it into an answer that keeps people talking.</p><div class="list">${LONGER.rounds.map((x,i)=>{const b=P.best['longer'+i];return `<button data-a="lesson" data-v="${i}">${bean(b>=80)}<span><span class="ko">${x.name}</span><small>${x.sub}${b===undefined?'':`</small><small>Best ${b}%`}</small></span></button>`}).join('')}</div>`,
parts:()=>{if(Q)return quizView();const l=PARTICLES.rounds[lesson];
if(!l)return `<h2>Particles</h2><p>The small words that say who does what. Six rounds, from choosing the shape to spotting mistakes.</p><div class="list">${PARTICLES.rounds.map((x,i)=>{const b=P.best['part'+i];return `<button data-a="lesson" data-v="${i}">${bean(b>=80)}<span><span class="ko">${x.name}</span><small>${x.sub}${b===undefined?'':`</small><small>Best ${b}%`}</small></span></button>`}).join('')}</div>`;
if(!T)return `<h2>${l.name}</h2><div class="goal"><p>${l.tip}</p></div><div class="row"><button class="go" data-a="quizgo" data-v="part">Play</button><button data-a="partsay">Say them out loud</button></div>`;
const q=T.list[T.turn],mic=SR&&!micOff;
if(!q)return `<h2>${T.ok} of ${T.list.length} without help</h2><p>${T.ok===T.list.length?'Every particle in the right place, out loud.':'Tap any sentence to hear it, then try the round again.'}</p><div class="book">${T.list.map(x=>`<button data-a="speak" data-v="${esc(x.ko)}" class="ex">${play}<span><span class="ko" lang="ko">${x.ko}</span><small>${x.en}</small></span></button>`).join('')}</div><div class="row"><button class="go" data-a="partsay">Say five more</button><button data-a="quizgo" data-v="part">Play the round</button></div>`;
return `<h2>Say it in Korean</h2><p>${T.turn+1} of ${T.list.length}</p><div class="goal"><b>${q.en}</b>${q.when?`<p>${q.when}</p>`:''}</div>${T.done?`<p><b>Yes, that's it.</b></p>`:`<div class="talk">${mic?micBtn():''}<p id="live">${listening?'Listening\u2026':T.said?`Heard: <span class="ko" lang="ko">${esc(T.said)}</span>. ${T.got==='particle'?'Nearly. Only the particle is off.':'Not quite the same. Try again?'}`:mic?'Tap the mic and say it, particle and all':'Voice input isn\'t available here, so type it.'}</p></div><form id="f"><input id="say" lang="ko" autocomplete="off" aria-label="Type it in Korean" placeholder="Or type in Korean"><button>Check</button></form>`}${!T.done&&!T.show&&T.got==='particle'&&T.said?whyCard(q,'',''):''}${T.done||T.show?`<div class="tray" lang="ko">${q.ko}</div>${T.show&&!T.done?whyCard(q,'',''):`<p>${q.why}</p>`}<div class="row"><button data-a="speak" data-v="${esc(q.ko)}">Hear it</button><button class="go" data-a="partnext">${T.done?'Next':'I said it'}</button></div>`:'<button data-a="partshow" style="justify-self:start">Show me</button>'}`},
};
let shownTalk=0;
// Why it was wrong: what their choice would mean, why the right one fits, and how to tell next time.
const whyCard=(q,no,mine)=>{const tell=PARTICLES.explain(q,q.wrong?.[0]).tell;return `<div class="fb why">${no?`<b>Why not <span lang="ko">${mine}</span>?</b><p>${no}</p>`:''}<b>Why <span lang="ko">${q.ans}</span>?</b><p>${q.why}</p>${tell?`<b>How to tell next time</b><p>${tell}</p>`:''}</div>`};
const wrongs=(a,x,k,n=3)=>mix(a.filter(y=>y!==x&&y[k]!==x[k])).slice(0,n).map(y=>y[k]);
const LESSONKINDS={
  step:()=>{const l=COURSE.steps[lesson];return[...mix(l.d.map((x,i)=>({id:`step${lesson}-w${i}`,say:x[0],who:'r',title:'What does it mean?',ans:x[1],opts:wrongs(l.d,x,1),after:x[0]}))),...l.try.map(t=>({say:t[1],who:'r',title:'What do you say?',ask:t[0],ans:t[1],opts:[t[2],t[3]],ko:1,after:t[1],why:t[4]}))]},
  pack:()=>{const l=COURSE.packs[lesson][1];return mix(l.map((x,i)=>i%2?{id:`pack${lesson}-w${i}`,say:x[0],who:'r',title:'What does it mean?',ans:x[1],opts:wrongs(l,x,1),after:`${x[0]}`}:{id:`pack${lesson}-w${i}`,say:x[0],who:'r',title:'Which one is it?',ask:x[1],ans:x[0],opts:wrongs(l,x,0),ko:1,after:x[0]}))},
  part:()=>PARTICLES.pick(P,lesson).map(q=>{const line=w=>q.s.replace(/\[.+?\]/,w);return{id:q.id,say:q.ko,who:'r',ko:1,why:q.why,after:q.ko,again:1,no:o=>PARTICLES.explain(q,o),...(q.fix?{title:'Which one is right?',ask:q.en,ans:q.ko,opts:q.wrong.map(line)}:{title:'What goes in the gap?',ask:`${q.when?`<small>${q.when}</small>`:''}<span class="ko" lang="ko" style="font-size:24px">${line('<u>\u2003\u2003</u>')}</span><small>${q.en}</small>`,ans:q.ans,opts:q.wrong})}}),
  talk:()=>COURSE.scenes[lesson].ask.map(a=>({title:'Did you catch it?',ask:a[0],ans:a[1],opts:a.slice(2),after:''})),
};
// Close enough to count: speech recognition and small slips shouldn't fail a line you really said.
function near(a,b){const p=s=>s.replace(/[^가-힣a-z0-9]/gi,'');a=p(a);b=p(b);if(!a)return false;const d=[...Array(b.length+1).keys()];for(let i=1;i<=a.length;i++){let q=d[0];d[0]=i;for(let j=1;j<=b.length;j++){const t=d[j];d[j]=Math.min(d[j]+1,d[j-1]+1,q+(a[i-1]===b[j-1]?0:1));q=t}}return 1-d[b.length]/Math.max(a.length,b.length)>=.72}
const makeYours=l=>l.tip?`<div class="goal"><b>Make it yours</b><p>${l.tip}</p></div>`:'';
async function roleGo(){const d=COURSE.scenes[lesson].d,t=T;if(!t)return;hush();const me=run;render();
  if(t.turn>=d.length){P.best['talk'+lesson]=Math.max(P.best['talk'+lesson]||0,t.miss?80:100);face('happy');render();return}
  const x=d[t.turn];if(x[0]==='o'){face('idle');return}
  await say(x[1],x[0]);if(me!==run||T!==t)return;t.turn++;roleGo()}
function roleCheck(alts){const t=T,x=COURSE.scenes[lesson]?.d[t?.turn];if(!x||x[0]!=='o')return;const hit=alts.find(a=>near(a,x[1])||REVIEW.said(a,[x[1]]));
  if(hit){tick('talk');t.turn++;t.said='';t.show=false;face('happy');note('Understood.');return roleGo()}
  t.said=alts[0];face('confused');render()}
function partCheck(alts){const q=T?.list?.[T.turn];if(!q||T.done)return;const r=alts.map(a=>PARTICLES.said(a,q,near)),i=r.indexOf('yes');
  if(i>=0){tick('talk');T.done=true;if(!T.show&&!T.said)T.ok++;T.said='';face('happy');render();EXTRAACT.speak(q.ko);return}
  T.got=r.includes('particle')?'particle':'no';T.said=alts[Math.max(0,r.indexOf(T.got))];face('confused');render()}
// ---------- Longer answers: one word grows into a whole reply ----------
const longX=()=>LONGER.rounds[lesson]?.q[T?.turn];
function longDeal(){const s=LONGER.step(lesson,T.turn,T.n);T.opts=mix([s.ans,...s.wrong.map(w=>w[0])]);T.bad=[]}
function longView(){
  const l=LONGER.rounds[lesson],n=l.q.length,all=n*5;
  if(!T)return `<h2>${l.name}</h2><p>${l.sub}</p><div class="goal"><p>${l.tip}</p></div><p>Nabi asks. You start with one word and add a piece at a time: particle, verb, a detail, one more thing, then ask back.</p><button class="go" data-a="longgo">Play</button>`;
  const x=longX(),row=(ko,en)=>`<button data-a="speak" data-v="${esc(ko)}" class="ex">${play}<span><span class="ko" lang="ko">${ko}</span><small>${en}</small></span></button>`;
  if(!x)return `<h2>${T.right} of ${all} pieces first time</h2><p>${T.right/all>=.8?'You kept every conversation going.':'Play it once more and the pattern will start to stick.'} Your ${n} answers:</p><div class="book">${l.q.map(q=>row(LONGER.at(q,5),q.e[1]+'\u2026')).join('')}</div><p>In real life, swap in your own words and keep the same shape.</p><div class="row">${LONGER.rounds[lesson+1]?`<button class="go" data-a="lesson" data-v="${lesson+1}">Next round</button>`:''}<button data-a="longgo">Play again</button>${brain?'<button data-a="mode" data-v="nabi">Try it with Nabi</button>':''}</div>`;
  const chat=`<p>${T.turn+1} of ${n}</p><div class="chat"><p><span class="ko" lang="ko">${x.q[0]}</span><small>${x.q[1]}</small></p><p class="me"><span class="ko" lang="ko">${LONGER.at(x,T.n)}</span>${T.n?'':`<small>${x.w[1]}</small>`}</p></div><ol class="pips" aria-label="${T.n} of 5 pieces added">${LONGER.STEPS.map((s,i)=>`<li class="${i<T.n?'got':i===T.n?'now':''}"></li>`).join('')}</ol>`;
  if(T.n<5){const s=LONGER.step(lesson,T.turn,T.n),b=T.bad.at(-1);
    return `${chat}<h2>${s.title}</h2><p>You want to say: <b>${s.en}</b></p>${b?`<p role="alert"><b>Not <span lang="ko">${b}</span>.</b> ${s.wrong.find(w=>w[0]===b)[1]}</p>`:''}<div class="opts list">${T.opts.map((o,i)=>`<button data-a="longpick" data-v="${i}" class="ko${T.bad.includes(o)?' bad':''}" lang="ko" ${T.bad.includes(o)?'disabled':''}>${o}</button>`).join('')}</div>`}
  const mic=SR&&!micOff,long=LONGER.at(x,3),hide=!T.show&&!T.done;
  return `<p>${T.turn+1} of ${n}</p><h2>${T.done?"That's a real answer":'Now say it yourself'}</h2><div class="goal"><p><span class="ko" lang="ko">${x.q[0]}</span></p><b>${x.e[1]}</b>${hide?`<p>Start with <span lang="ko">${x.w[0]}</span>. Add the rest if you can.</p>`:''}</div>${hide?`<div class="talk">${mic?micBtn():''}<p id="live">${listening?'Listening\u2026':T.said?`Heard: <span class="ko" lang="ko">${esc(T.said)}</span>. ${T.miss?`Nearly. Add <span class="ko" lang="ko">${T.miss}</span>.`:'Not quite the same. Try again?'}`:mic?'Tap the mic and say it from memory':'Voice input isn\'t available here, so type it.'}</p></div><form id="f"><input id="say" lang="ko" autocomplete="off" aria-label="Type it in Korean" placeholder="Or type in Korean"><button>Check</button></form><button data-a="longshow" style="justify-self:start">Show me</button>`:`<div class="book">${row(long,x.e[1])}${row(LONGER.at(x,5),x.e.slice(1).map(t=>/[?]$/.test(t)?t:t+'.').join(' '))}</div><button class="go" data-a="longnext">${T.turn+1<n?'Next question':'Finish'}</button>`}`;
}
function longCheck(alts){const x=longX();if(!x||T.n<5||T.done||T.show)return;const r=alts.map(a=>LONGER.said(a,x)),i=r.findIndex(y=>y.ok);
  if(i>=0){tick('talk');T.done=true;T.said='';face('happy');render();EXTRAACT.speak(LONGER.at(x,5));return}
  const j=Math.max(0,r.findIndex(y=>y.missing));T.said=alts[j];T.miss=r[j].missing;face('confused');render()}
const longAsk=()=>{hush();say(longX().q[0],SCENES.river.who)};
const playCheck=alts=>P.mode==='longer'?longCheck(alts):P.mode==='parts'?partCheck(alts):P.mode==='unit'?sayCheck(alts):roleCheck(alts);
const LESSONACT={
  longgo:()=>{go('river');note();T={turn:0,n:0,right:0,opts:[],bad:[],said:'',miss:'',show:false,done:false};longDeal();face('idle');render();scrollTo(0,0);longAsk()},
  longpick:v=>{const x=longX();if(!x||T.n>4)return;const o=T.opts[v];if(o!==LONGER.step(lesson,T.turn,T.n).ans){if(!T.bad.includes(o))T.bad.push(o);face('confused');render();return}
    if(!T.bad.length)T.right++;tick('learn');T.n++;if(T.n<5)longDeal();face('happy');render();if(T.n!==1&&T.n!==4)EXTRAACT.speak(LONGER.at(x,T.n))},
  longshow:()=>{T.show=true;if(listening)rec?.abort();render();EXTRAACT.speak(LONGER.at(longX(),3))},
  longnext:()=>{hush();if(listening)rec?.abort();Object.assign(T,{turn:T.turn+1,n:0,said:'',miss:'',show:false,done:false});note();if(longX()){longDeal();face('idle');render();longAsk()}else{const k='longer'+lesson;P.best[k]=Math.max(P.best[k]||0,Math.round(T.right/(LONGER.rounds[lesson].q.length*5)*100));face('happy');render()}scrollTo(0,0)},
  partsay:()=>{hush();note();Q=null;T={list:PARTICLES.pick(P,lesson,5),turn:0,ok:0,said:'',show:false,done:false};face('idle');render();scrollTo(0,0)},
  partshow:()=>{T.show=true;render();EXTRAACT.speak(T.list[T.turn].ko)},
  partnext:()=>{hush();if(listening)rec?.abort();Object.assign(T,{turn:T.turn+1,said:'',show:false,done:false});face(T.turn<T.list.length?'idle':'happy');render()},
  level:v=>{P.level=v;if(v==='new'){P.roman=true;EXTRAACT.mode('steps');ACT.lesson(0)}else ACT.stop('cafe')},
  stepgo:v=>{EXTRAACT.mode('steps');ACT.lesson(v)},
  roman:v=>{P.roman=!!v;render()},
  talkplay:async()=>{hush();T=null;const me=run,d=COURSE.scenes[lesson].d;shownTalk=0;for(const x of d){shownTalk++;render();await say(x[1],x[0]);if(me!==run)return;await wait(250);if(me!==run)return}render()},
  role:()=>{Q=null;note();T={turn:0,said:'',show:false,miss:0};scrollTo(0,0);roleGo()},
  roleshow:()=>{T.show=true;T.miss++;render();EXTRAACT.speak(COURSE.scenes[lesson].d[T.turn][1])},
  rolenext:()=>{T.turn++;T.show=false;T.said='';note();roleGo()},
};
// Pronunciation in English letters under any Korean on the page, when switched on.
function sounds(){if(!P.roman||P.mode==='read')return;for(const e of document.querySelectorAll('#body [lang=ko],#bub [lang=ko],#postertext [lang=ko]')){
  const t=e.textContent;if(!/[가-힣]/.test(t)||/[ㄱ-ㅎㅏ-ㅣ()\/+→]/.test(t)||e.querySelector('.rm')||e.matches('input,textarea,.dot')||e.closest('#live,.why,[data-a=phrase],.map,.parts,summary'))continue;
  const s=document.createElement('small');s.className='rm';s.lang='en';s.textContent=roman(t.replace(/~/g,'').trim());e.append(s)}}
