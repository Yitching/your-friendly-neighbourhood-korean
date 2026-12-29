// ---------- free chat with Nabi ---------- (inserted into page.html's script)
let N=null,brain=null,ncode=''; // N: the chat on screen {topic,turns,next,busy,err,en,hint,done,ctl}. It is never saved.
// Who plays Nabi: Claude inside the artifact, Gemini on the website. ask(chat, options) returns the reply as an object.
const seated=b=>{brain=b;if(['practice','nabi'].includes(P.mode)&&!N)render()};
if(window.claude?.use)Promise.resolve(window.claude.use('sample')).then(f=>{if(f)seated({ask:(x,o)=>f.json(NABI.messages(x.topic,x.level,x.turns),{cache:false,effort:'low',...o})})}).catch(()=>{});
else if(location.protocol==='https:'||location.hostname==='localhost'){
  try{ncode=localStorage.getItem('dongne-nabi')||''}catch{}
  const post=(b,signal)=>fetch('api/nabi',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({code:ncode,...b}),signal}).then(async r=>{const d=await r.json().catch(()=>({}));if(!r.ok)throw{code:d.code||'upstream_error'};return d});
  fetch('api/nabi',{cache:'no-store'}).then(r=>r.ok?r.json():null).then(d=>{if(d?.ready)seated({site:true,here:d.here,check:c=>post({code:c,check:true}),ask:(x,o)=>post({topic:x.topic,level:x.level,turns:x.turns.map(t=>t.me?{me:true,text:t.text}:{ko:t.ko,en:t.en})},o.signal).then(d=>d.reply)})}).catch(()=>{});
}
const nabiAbout=()=>brain.site?`<div class="goal"><b>This is a trial with AI</b><p>Nabi is played by Google Gemini's free service. What you say goes to Google, may be read by people there, and may be used to improve its products. Never share private details. For ages 18 and over.</p><p>Each chat is up to ${NABI.MAX} answers, and everyone here shares one free daily limit. Corrections can be wrong.</p></div>`:`<div class="goal"><b>This is a trial with AI</b><p>Nabi is played by Claude. What you say is sent to Claude and uses your own Claude allowance, up to ${NABI.MAX} answers a chat. Corrections are usually good but can be wrong. Leave out private details.</p></div>`;
async function nabiCode(v){
  v=v.trim();if(!v)return;note('Checking\u2026');
  try{await brain.check(v);ncode=v;try{localStorage.setItem('dongne-nabi',v)}catch{}if(P.mode!=='nabi')return;note();if(wish>=0)NABIACT.nabirole(wish);else{render();scrollTo(0,0)}}
  catch(e){if(P.mode==='nabi')note(NABI.trouble(e?.code))}
}
const nabiFix=t=>t.fix?`<div class="fb"><b>${FIX.hangul(t.text)?'A better way to say it':'In Korean'}</b><p>${marked(t.fix,t.text)}</p>${t.why?`<p>${esc(t.why)}</p>`:''}<button data-a="nabihear" data-v="${esc(t.fix)}">Hear it</button></div>`:'';
// Acting out a short scene: Nabi has a part and the learner has three things to do.
let wish=-1; // a scene chosen before the access code was typed
const isRole=()=>typeof N?.topic==='string',roleNo=()=>+N.topic.slice(1),nabiName=()=>isRole()?COURSE.scenes[roleNo()].name:NABI.TOPICS[N.topic][0];
const nabiTasks=()=>isRole()?`<ul class="goals tasks" aria-label="Things to do">${NABI.topic(N.topic).tasks.map((t,i)=>{const d=N.did.includes(i+1);return `<li class="${d?'done':''}">${bean(d)}<span>${t}${d?'<span class="sr"> (done)</span>':''}</span></li>`}).join('')}</ul>`:'';
const nabiScenes=()=>`<h3>Act out a scene</h3><p>Nabi plays the shopkeeper, the doctor or a friend. You get three things done, in your own words.</p>${COURSE.GROUPS.map(g=>{const l=COURSE.scenes.map((x,i)=>[x,i]).filter(x=>x[0].in===g),n=l.filter(x=>P.best['act'+x[1]]>=100).length;return `<details class="acts"><summary>${g}<small>${n} of ${l.length} done</small></summary><div class="list">${l.map(([x,i])=>`<button data-a="nabirole" data-v="${i}">${bean(P.best['act'+i]>=100)}<span><span class="ko">${x.name}</span><small>With ${NABI.ROLES[i][0].replace('yourself,','Nabi,')}</small></span></button>`).join('')}</div></details>`}).join('')}`;
// The learner's own answer, built up a step at a time.
const nabiGrow=(t,end)=>t.grow?.length?`<div class="fb grow"><b>${end?'Your answer, longer':'Say a bit more'}</b>${t.grow.map((g,i)=>`<button data-a="nabihear" data-v="${esc(g.ko)}" class="ex${g.did?' on':''}">${play}<span><small>${g.did?'\u2713 You said it':(end?'':i+1+'. ')+esc(g.add)}</small><span class="ko" lang="ko">${esc(g.ko)}</span><small>${esc(g.en)}</small></span></button>`).join('')}${end?'':'<p>Tap to hear one, then say it. Practising is free, or just answer Nabi below.</p>'}</div>`:'';
function nabiView(){
  const sorry=t=>`<h2>Chat with Nabi</h2><p>${t} You can still make friends with Nabi on the Learn path.</p>`;
  if(!brain)return sorry("Free chat isn't available right now.");
  if(brain.site&&!brain.here)return sorry(NABI.trouble('region'));
  if(brain.site&&!ncode)return `<h2>Chat with Nabi</h2><p>Say anything. Nabi answers what you really said, and shows you a better way when something is off.</p>${nabiAbout()}<p>Type the access code to start. This device will remember it.</p><form id="nform"><input id="ncode" autocomplete="off" autocapitalize="none" spellcheck="false" maxlength="80" aria-label="Access code" placeholder="Access code"><button>Start</button></form>`;
  if(!N)return `<h2>Chat with Nabi</h2><p>Say anything. Nabi answers what you really said, and shows you a better way when something is off.</p><h3>Just chat</h3><div class="path">${NABI.TOPICS.map((t,i)=>item('nabistart',i,['안','길','밥','토','말'][i],t[0],t[1])).join('')}</div>${nabiScenes()}${nabiAbout()}`;
  const mine=N.turns.filter(t=>t.me),fixes=mine.filter(t=>t.fix),longer=mine.filter(t=>t.grow?.length).slice(-4),newest=mine.at(-1);
  if(N.done)return `<h2>${isRole()&&N.did.length===3?'You got it all done':mine.length?`You said ${mine.length} thing${mine.length>1?'s':''} in Korean`:'See you next time'}</h2>${nabiTasks()}${mine.length?`<p>${fixes.length?`${mine.length-fixes.length} needed no correction. Here is the rest, one last time:`:'Nabi had nothing to correct. '+(isRole()?'Try another scene next.':'Try a harder topic next.')}</p>`:''}${fixes.map(t=>`<p>You said: <span lang="ko">${esc(t.text)}</span></p>${nabiFix(t)}`).join('')}${longer.length?`<h3>Say more next time</h3>${longer.map(t=>`<p>You said: <span lang="ko">${esc(t.text)}</span></p>${nabiGrow({grow:t.grow.slice(-1)},true)}`).join('')}`:''}<div class="row">${unitAt>=0?`<button class="go" data-a="unit" data-v="${unitAt}">Back to the unit</button>`:`<button class="go" data-a="nabiagain">${isRole()?'Pick another scene':'Pick another topic'}</button>`}${isRole()?`<button data-a="nabirole" data-v="${roleNo()}">Act it out again</button>`:''}${longer.length?'<button data-a="mode" data-v="longer">Practise longer answers</button>':''}</div>`;
  const mic=SR&&!micOff,last=N.turns.length-1,over=mine.length>=NABI.MAX&&!N.busy&&!N.err;
  const all=isRole()&&N.did.length===3;
  return `<h2>${nabiName()}</h2><p>${isRole()?`Nabi is ${NABI.ROLES[roleNo()][0].replace('yourself, ','')}. `:''}${mine.length} of ${NABI.MAX} answers</p><div class="chat">${N.turns.map((t,i)=>t.me?`<p class="me"><span class="ko" lang="ko">${esc(t.text)}</span></p>${nabiFix(t)}${t===newest&&!over?nabiGrow(t):''}`:`<p><span class="ko" lang="ko">${esc(t.ko)}</span>${N.en?`<small>${esc(t.en)}</small>`:''}</p>`).join('')}${N.busy?`<p>${N.live?`<span class="ko" lang="ko">${esc(N.live)}</span>`:'Nabi is thinking\u2026'}</p>`:''}</div>
${N.err?`<div class="fb no" role="alert"><b>${esc(N.err)}</b>${N.gone?'':'<button data-a="nabiretry">Try again</button>'}</div>`:''}
${nabiTasks()}${all&&!over?'<p><b>All three done!</b> Finish here, or keep talking.</p>':''}
${over||N.gone?'':`<div class="talk">${mic&&!N.busy?micBtn():''}<p id="live">${listening?'Listening\u2026':N.busy?'':mic?'Tap the mic and say anything':'Type anything. The sounds in English letters work too.'}</p></div><form id="f"><input id="say" lang="ko" maxlength="300" autocomplete="off" aria-label="Type your answer in Korean" placeholder="Or type in Korean"><button ${N.busy?'disabled':''}>Send</button></form>`}
<div class="row"><button data-a="nabihear">Hear again</button><button data-a="nabien" class="${N.en?'on':''}" aria-pressed="${!!N.en}">English</button>${N.next?.length&&!over?`<button data-a="nabihint" class="${N.hint?'on':''}" aria-pressed="${!!N.hint}">Need a hand?</button>`:''}${mine.length?`<button data-a="nabidone" class="${over||all?'go':''}">Finish</button>`:''}</div>
${N.hint&&N.next?.length&&!over?`<p>You could say:</p><div class="book">${N.next.map(x=>`<button data-a="nabihear" data-v="${esc(x[0])}" class="ex">${play}<span><span class="ko" lang="ko">${esc(x[0])}</span><small>${esc(x[1])}</small></span></button>`).join('')}</div>`:''}`;
}
const nabiLast=()=>N.turns.filter(t=>!t.me).at(-1);
async function nabiAsk(){
  const n=N,me=n.turns.at(-1),ctl=n.ctl=new AbortController();let spoken='';n.busy=true;n.err='';n.live='';n.hint=false;face('idle');note();render();scrollEnd();
  const speak=ko=>{spoken=ko;hush();say(ko,C.who)};
  try{
    const d=await brain.ask({topic:n.topic,level:P.level,turns:n.turns},{signal:ctl.signal,onText:({text})=>{if(N!==n||n.live)return;const ko=NABI.early(text);if(ko){n.live=ko;render();scrollEnd();speak(ko)}}});
    if(N!==n)return;const r=NABI.read(d,me.text);if(!r)throw{code:'invalid_json'};
    Object.assign(me,{fix:r.fix,why:r.fix?PARTICLES.compare(me.text,r.fix,true)||r.why||PARTICLES.compare(me.text,r.fix):'',grow:r.grow});n.turns.push({ko:r.ko,en:r.en});n.next=r.next;if(isRole()){n.did=[...new Set([...n.did,...NABI.did(n.topic,n.turns,r.done)])];const k='act'+roleNo();P.best[k]=Math.max(P.best[k]||0,Math.round(n.did.length/3*100))}n.busy=false;n.live='';if(r.ok)tick('talk');face(r.ok?'happy':'confused');render();scrollEnd();if(spoken!==r.ko)speak(r.ko);
  }catch(e){if(N!==n)return;hush();if(e?.code==='bad_code'){ncode='';try{localStorage.removeItem('dongne-nabi')}catch{}N=null;render();note('The access code has changed. Type the new one to go on.');return}n.busy=false;n.live='';n.gone=['not_granted','sampling_disabled','not_declared','capability_disabled','capability_removed','region'].includes(e?.code);n.err=NABI.trouble(e?.code);face('confused');render();scrollEnd()}
}
const scrollEnd=()=>{const a=$('body').querySelectorAll('.chat>*');a[a.length-1]?.scrollIntoView({block:'center'})};
function nabiSay(text){text=text.trim().slice(0,300);if(!N||N.busy||N.done||N.gone||!text)return;
  if(N.err){N.turns.pop();N.err=''} // they chose to say something else instead
  const mine=N.turns.filter(t=>t.me).at(-1),i=NABI.rung(mine?.grow,text);
  if(i>=0){mine.grow[i].did=true;tick('talk');face('happy');render();note(mine.grow.every(g=>g.did)?'You said them all. Now answer Nabi.':'That was the longer answer! Try another, or answer Nabi.');$('body').querySelector('.grow')?.scrollIntoView({block:'center'});return}
  hush();N.turns.push({me:true,text});nabiAsk()}
const NABIACT={
  nabistart:v=>{go('river');const id=v[0]==='s'?v:+v,t=NABI.topic(id);N={topic:id,did:[],turns:[{ko:t.ko,en:t.en}],next:[],en:P.level==='new'};face('happy');note();render();scrollTo(0,0);hush();say(t.ko,C.who)},
  nabirole:v=>{const u=unitAt;if(P.mode!=='nabi')EXTRAACT.mode('nabi');unitAt=u;wish=-1;if(brain?.site&&(!brain.here||!ncode)){wish=+v;N=null;render();return}N?.ctl?.abort();NABIACT.nabistart('s'+v)},
  nabihear:v=>{hush();say(v||nabiLast().ko,C.who)},nabien:()=>{N.en=!N.en;render()},nabihint:()=>{N.hint=!N.hint;render()},
  nabiretry:()=>{if(!N.busy)nabiAsk()},nabidone:()=>{hush();if(listening)rec?.abort();N.ctl?.abort();N.busy=false;if(N.err)N.turns.pop();N.done=true;wish=-1;face('happy');render();scrollTo(0,0)},
  nabiagain:()=>{unitAt=-1;hush();if(listening)rec?.abort();N?.ctl?.abort();N=null;face('happy');note();render();scrollTo(0,0)},
};
