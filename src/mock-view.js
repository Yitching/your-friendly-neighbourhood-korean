// ---------- mini TOPIK I mock test ----------
// P.mock keeps the answers, so a test can be stopped and carried on. MT is only what is on screen now.
let mset=null;
let MT={part:'',i:0,look:null,playing:false,sure:false},mtick=0;
const MPARTS=Object.entries(MOCK.PARTS);
const mnew=(go,timed,set=0)=>({go,timed,set,...Object.fromEntries(MPARTS.map(([k,p])=>[k,{p:p.items.map(()=>null),h:p.items.map(()=>0),i:0,left:p.min*60,done:false}]))});
const mclock=s=>`${s/60|0}:${String(s%60).padStart(2,'0')}`;
const mscore=k=>MOCK.score(k,P.mock[k].p,P.mock.go);
const mok=(k,i)=>MOCK.isRight(k,i,P.mock[k].p[i],P.mock.go);
// The best total for one test. Test 1 kept its score under mock1 only after Test 2 arrived.
const mbest=n=>n?P.best.mock2:P.best.mock1??(P.best.mock2===undefined?P.best.mock:undefined);
// The test to offer: the one picked, or the first one not taken yet.
const mpick=()=>mset??(mbest(0)!==undefined&&mbest(1)===undefined?1:0);
const testing=()=>P.mode==='mock'&&!!MT.part;
function mockOff(){clearInterval(mtick);mtick=0;if(MT.part){hush();MT.part='';MT.playing=false}}
// What to practise for each kind of question.
const MHELP=[[['reply','next'],'ears','귀','Fast ears','Short questions at real speed'],[['place','about','topic'],'words','말','Word packs','These questions turn on one or two key words'],[['same','idea','purpose'],'talks','방','Short scenes','Follow a whole conversation by ear'],[['gap'],'parts','는','Particles','Small words, the most common gap'],[['match','main','why','not','order','insert'],'unit','표','TOPIK units','Longer texts and the grammar in them']];
const mrow=(k,i,cls,label)=>`<button data-a="${cls==='pick'?'mockgo':'mocklook'}" data-v="${cls==='pick'?i:k+i}" class="${cls==='pick'?(P.mock[k].p[i]===null?'':'on'):mok(k,i)?'on':''}" aria-label="Question ${i+1}, ${label}">${i+1}${cls==='pick'?'':`<small aria-hidden="true">${mok(k,i)?'\u2713':'\u2717'}</small>`}</button>`;
const mgrid=(k,cls)=>`<div class="mgrid">${MOCK.PARTS[k].items.map((_,i)=>mrow(k,i,cls,cls==='pick'?(P.mock[k].p[i]===null?'not answered':'answered'):mok(k,i)?'right':'wrong')).join('')}</div>`;
function mockView(){
  MOCK.use(P.mock?.set||0);if(MT.part)return mockTest();if(MT.look)return mockLook();
  const m=P.mock,did=m?MPARTS.filter(([k])=>m[k].done).map(([k])=>k):[],begun=m&&MPARTS.some(([k])=>m[k].done||m[k].i||m[k].p.some(x=>x!==null));
  const intro=m?`<h2>Mini TOPIK I, Test ${m.set+1}</h2>`:'<h2>Mini TOPIK I tests</h2>';
  if(!m){const pick=mpick();return `${intro}<p>Find out where you stand. Each test is half the length of the paper one: 15 listening questions in 20 minutes, then 20 reading questions in 30 minutes. You can do the two parts on different days.</p><div class="opts list" role="group" aria-label="Which test">${MOCK.SETS.map((_,n)=>`<button data-a="mockset" data-v="${n}" class="${pick===n?'on':''}" aria-pressed="${pick===n}">Test ${n+1}<small>${mbest(n)===undefined?'Not taken yet':`Best ${mbest(n)} of 200`}</small></button>`).join('')}</div><ul class="mrules"><li>You hear each listening question twice at most.</li><li>The dictionary and the English letters are off until you finish.</li><li>You can stop and carry on later. The clock waits for you.</li><li>Afterwards, every question is explained.</li></ul><div class="row"><button class="go" data-a="mockstart" data-v="1">Start Test ${pick+1} with the clock</button><button data-a="mockstart" data-v="">Start with no time limit</button></div>`}
  const parts=`<div class="path">${MPARTS.filter(([k])=>!m[k].done).map(([k,p],n)=>{const a=m[k].p.filter(x=>x!==null).length;return item('mockpart',k,k==='listen'?'듣':'읽',p.name,`${a||m[k].i?`Carry on. ${a} of ${p.items.length} answered`:`${p.items.length} questions`}${m.timed?`, ${a||m[k].i?mclock(m[k].left)+' left':p.min+' minutes'}`:''}`,{now:!n})}).join('')}</div>`;
  if(!did.length)return `${intro}<p>${m.timed?'The clock runs only while a part is open.':'No time limit this time.'} Start with either part.</p>${parts}${begun?mockAgain():''}`;
  const total=did.length===2?mscore('listen')+mscore('read'):null,lv=MOCK.level(total||0),wrong=did.flatMap(k=>MOCK.PARTS[k].items.map((_,i)=>[k,i]).filter(([,i])=>!mok(k,i)));
  const lost=MHELP.map(h=>[wrong.filter(([k,i])=>h[0].includes(MOCK.PARTS[k].items[i].k)).length,h]).filter(x=>x[0]).sort((a,b)=>b[0]-a[0]).slice(0,2);
  return `${total===null?`<h2>${MOCK.PARTS[did[0]].name}: ${mscore(did[0])} of 100</h2><p>Do the other part to see your total and your level.</p>${parts}`
  :`<h2>Test ${m.set+1}: ${total} of 200</h2>${mbest(1-m.set)===undefined?'':`<p>Your best on Test ${2-m.set}: ${mbest(1-m.set)} of 200</p>`}<div class="goal"><b>${['Not at Level 1 yet','About Level 1','About Level 2'][lv]}</b><p>${lv===2?'The paper test needs 140 for Level 2, the top level of TOPIK I.':`You need ${lv?140-total:80-total} more points for Level ${lv+1}.`} On the paper test, Level 1 starts at 80 and Level 2 at 140.</p></div><p>Take this as a rough guide. It is shorter than the real test, and the questions were written for this app.</p>`}
  ${did.map(k=>`<section class="part"><h3>${MOCK.PARTS[k].name}: ${mscore(k)} of 100</h3>${meter(mscore(k),100)}<p>${MOCK.PARTS[k].items.filter((_,i)=>mok(k,i)).length} of ${MOCK.PARTS[k].items.length} right. Tap a number to see the question and why.</p>${mgrid(k,'look')}</section>`).join('')}
  ${wrong.length?`<button class="go" data-a="mocklook" data-v="${wrong[0].join('')}">Go over my mistakes</button>`:'<p><b>Every answer was right.</b></p>'}
  ${lost.length?`<section class="part"><h3>What to work on next</h3><div class="path">${lost.map(([n,h])=>tool(h[1],h[2],h[3],`${h[4]}. ${n} missed`)).join('')}</div></section>`:''}${mockAgain()}`;
}
const mockAgain=()=>`<button data-a="mockreset" style="justify-self:start">Start a new test</button>`;
const mask=x=>`<p class="mq" lang="ko">${x.q||MOCK.KIND[x.k][1]}</p>`;
const mtext=x=>x.text?`<div class="goal"><p class="ko mtext" lang="ko">${x.text.replace(/\( \)/g,'<u>\u2003\u2003</u>').replace(/\( (.) \)/g,'(\u00a0$1\u00a0)')}</p></div>`:'';
function mockTest(){
  const k=MT.part,p=MOCK.PARTS[k],s=P.mock[k],i=s.i,x=p.items[i],top=`<div class="mtop"><span>${x?`${i+1} of ${p.items.length}`:'Check your answers'}</span>${P.mock.timed?`<b id="mtime" role="timer">${mclock(s.left)}</b>`:''}</div>`;
  if(!x){const no=s.p.filter(v=>v===null).length;return `${top}<h2>${no?`${no} question${no>1?'s':''} not answered`:'All answered'}</h2><p>${no?'There is no penalty for a wrong answer, so guess rather than leave a gap. ':''}Tap a number to go back to it.</p>${mgrid(k,'pick')}<button class="go" data-a="mockdone">${MT.sure?'Yes, finish now':`Finish ${p.name.toLowerCase()}`}</button>`}
  const o=MOCK.options(k,i,P.mock.go),left=2-s.h[i];
  return `${top}<h2>${MOCK.KIND[x.k][0]}</h2>${mask(x)}${x.say?`<div class="talk"><button class="go" data-a="mockplay" ${MT.playing||left<1?'disabled':''}>${MT.playing?'Listening\u2026':left<1?'Played twice':left===1?'Play once more':'Play'}</button><b id="mwho" lang="ko"></b></div>${MT.mute?`<div class="goal">${x.say.map(l=>`<p lang="ko">${mwho(l[0])}: ${l[1]}</p>`).join('')}</div>`:''}`:mtext(x)}
  <div class="opts list" role="group" aria-label="Answers">${o.map((t,j)=>`<button class="ko ${s.p[i]===j?'on':''}" lang="ko" data-a="mockpick" data-v="${j}" aria-pressed="${s.p[i]===j}">${t}</button>`).join('')}</div>
  <div class="row"><button class="go" data-a="mockgo" data-v="${i+1}">${s.p[i]===null?'Skip':'Next'}</button>${i?`<button data-a="mockgo" data-v="${i-1}">Back</button>`:''}</div>`;
}
const mwho=w=>MOCK.WOMEN.includes(w)?'여자':'남자';
function mockLook(){
  const [k,i]=MT.look,x=MOCK.PARTS[k].items[i],go=P.mock.go,pick=P.mock[k].p[i],o=MOCK.options(k,i,go),r=MOCK.right(k,i),all=MPARTS.filter(([q])=>P.mock[q].done).flatMap(([q,p])=>p.items.map((_,j)=>[q,j])).filter(([q,j])=>!mok(q,j)),next=all.find(([q,j])=>q===k?j>i:k==='listen');
  return `<h2>${MOCK.PARTS[k].name} ${i+1}</h2><p><b>${pick===null?'You left this one out.':mok(k,i)?'You got this one right.':'Not this time.'}</b> ${MOCK.KIND[x.k][0]}.</p>${x.say?`<div class="book">${x.say.map(l=>`<button data-a="mocksay" data-v="${l[0]+esc(l[1])}" class="ex">${play}<span><span class="ko" lang="ko">${l[1]}</span><small>${mwho(l[0])==='여자'?'Woman':'Man'}: ${l[2]}</small></span></button>`).join('')}</div>`:`${mtext(x)}<details class="acts"><summary>In English</summary><p>${x.en}</p></details>`}
  <ul class="manswers">${o.map((t,j)=>`<li class="${t===r?'good':j===pick?'bad':''}"><span class="ko" lang="ko">${t}</span>${t===r?'<small>Right answer</small>':j===pick?'<small>Your answer</small>':''}</li>`).join('')}</ul>
  <div class="fb why"><b>Why</b><p>${x.why}</p></div><p>Tap any Korean word to look it up.</p><div class="row">${next?`<button class="go" data-a="mocklook" data-v="${next.join('')}">Next mistake</button>`:''}<button data-a="mockback">All results</button></div>`;
}
async function mockPlay(){
  const k=MT.part,s=P.mock[k],i=s.i,x=MOCK.PARTS[k].items[i];if(!x?.say||s.h[i]>1||MT.playing)return;
  hush();const me=run;MT.playing=true;MT.mute=false;s.h[i]++;render();
  for(const l of x.say){const e=$('mwho');if(e)e.textContent=mwho(l[0]);await say(l[1],l[0],'normal');if(me!==run)return;if(noVoice)MT.mute=true;await wait(350);if(me!==run)return}
  // If the sound can't play here, show the words instead and don't use up a turn.
  MT.playing=false;if(MT.mute)s.h[i]--;render();
}
function mockTime(){
  if(!testing()||!P.mock.timed)return;const s=P.mock[MT.part];s.left--;const e=$('mtime');if(e)e.textContent=mclock(Math.max(0,s.left));
  if(s.left===300||s.left===60)note(s.left===300?'Five minutes left.':'One minute left.');if(s.left%5===0)save();
  if(s.left<=0){mockFinish();note('Time is up, so this part is finished.')}}
function mockFinish(){
  const k=MT.part,s=P.mock[k];s.done=true;s.left=Math.max(0,s.left);mockOff();for(let i=0;i<s.p.length;i++)if(mok(k,i))tick('review');
  P.best['mock'+k]=Math.max(P.best['mock'+k]||0,mscore(k));if(MPARTS.every(([q])=>P.mock[q].done)){const t=mscore('listen')+mscore('read'),n=P.mock.set,one=mbest(0);if(one!==undefined)P.best.mock1=one;P.best['mock'+(n+1)]=Math.max(mbest(n)||0,t);P.best.mock=Math.max(P.best.mock||0,t)}
  MT.sure=false;face('happy');render();scrollTo(0,0)}
const MOCKACT={
  mockset:v=>{mset=+v;render();$('body').querySelectorAll('[data-a=mockset]')[v]?.focus()},
  mockstart:v=>{const n=mpick();mset=null;MOCK.use(n);P.mock=mnew(P.best.mockgo||0,!!v,n);render();scrollTo(0,0)},
  mockpart:k=>{if(P.mock[k].done)return;note();MT={part:k,i:0,look:null,playing:false,sure:false};clearInterval(mtick);mtick=setInterval(mockTime,1000);face('idle');render();scrollTo(0,0);const s=P.mock[k];if(k==='listen'&&s.h[s.i]===0)mockPlay()},
  mockplay:()=>mockPlay(),
  mockpick:v=>{const s=P.mock[MT.part];s.p[s.i]=+v;render();$('body').querySelectorAll('[data-a=mockpick]')[v]?.focus()},
  mockgo:v=>{hush();MT.playing=false;MT.mute=false;MT.sure=false;note();const s=P.mock[MT.part];s.i=+v;render();scrollTo(0,0);if(MT.part==='listen'&&s.h[s.i]===0)mockPlay()},
  mockdone:()=>{if(P.mock[MT.part].p.includes(null)&&!MT.sure){MT.sure=true;render();return}note();mockFinish()},
  mockpause:()=>{mockOff();MT.sure=false;note('Paused. Your answers are saved.');render();scrollTo(0,0)},
  mocklook:v=>{hush();const m=v.match(/^([a-z]+)(\d+)$/);MT.look=[m[1],+m[2]];note();render();scrollTo(0,0)},
  mocksay:v=>{hush();say(v.slice(1),v[0],'normal')},
  mockback:()=>{hush();MT.look=null;render();scrollTo(0,0)},
  mockreset:()=>{if(!sure){sure=true;note('This clears these answers. Your best score stays. Tap again to confirm.');setTimeout(()=>sure=false,6000);return}
    sure=false;P.best.mockgo=((P.best.mockgo||0)+1)%4;P.mock=null;MT.look=null;note();render();scrollTo(0,0)},
};
// Looking away stops the clock.
document.addEventListener('visibilitychange',()=>{if(document.hidden&&testing())MOCKACT.mockpause()});
// Only sensible values from a backup code or an older version.
function cleanMock(m){
  if(!m||typeof m!=='object')return null;const set=m.set===1?1:0;MOCK.use(set);const out=mnew([0,1,2,3].includes(m.go)?m.go:0,!!m.timed,set);
  for(const [k,p] of MPARTS){const s=m[k],o=out[k];if(!s||!Array.isArray(s.p)||s.p.length!==p.items.length)return null;
    o.p=s.p.map(v=>[0,1,2,3].includes(v)?v:null);o.h=p.items.map((_,i)=>[0,1,2].includes(s.h?.[i])?s.h[i]:0);o.i=Number.isInteger(s.i)&&s.i>=0&&s.i<=p.items.length?s.i:0;o.left=Number.isInteger(s.left)&&s.left>=0&&s.left<=p.min*60?s.left:p.min*60;o.done=!!s.done}
  return out}
