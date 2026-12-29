// ---------- free chat with Nabi ---------- (inserted into page.html's script)
let N=null,claudeAsk=null; // N: the chat on screen {topic,turns,next,busy,err,en,hint,done,ctl}. It is never saved.
Promise.resolve(window.claude?.use?.('sample')).then(f=>{claudeAsk=f||null;if(f&&P.mode==='practice')render()}).catch(()=>{});
const nabiFix=t=>t.fix?`<div class="fb"><b>${FIX.hangul(t.text)?'A better way to say it':'In Korean'}</b><p>${marked(t.fix,t.text)}</p>${t.why?`<p>${esc(t.why)}</p>`:''}<button data-a="nabihear" data-v="${esc(t.fix)}">Hear it</button></div>`:'';
function nabiView(){
  if(!claudeAsk)return `<h2>Chat with Nabi</h2><p>Free chat needs Claude, and it isn't available here. You can still make friends with Nabi on the Learn path.</p>`;
  if(!N)return `<h2>Chat with Nabi</h2><p>Say anything. Nabi answers what you really said, and shows you a better way when something is off.</p><div class="path">${NABI.TOPICS.map((t,i)=>item('nabistart',i,['안','길','밥','토','말'][i],t[0],t[1])).join('')}</div><div class="goal"><b>This is a trial with AI</b><p>Nabi is played by Claude. What you say is sent to Claude and uses your own Claude allowance, up to ${NABI.MAX} answers a chat. Corrections are usually good but can be wrong. Leave out private details.</p></div>`;
  const mine=N.turns.filter(t=>t.me),fixes=mine.filter(t=>t.fix);
  if(N.done)return `<h2>${mine.length?`You said ${mine.length} thing${mine.length>1?'s':''} in Korean`:'See you next time'}</h2>${mine.length?`<p>${fixes.length?`${mine.length-fixes.length} needed no correction. Here is the rest, one last time:`:'Nabi had nothing to correct. Try a harder topic next.'}</p>`:''}${fixes.map(t=>`<p>You said: <span lang="ko">${esc(t.text)}</span></p>${nabiFix(t)}`).join('')}<div class="row"><button class="go" data-a="nabiagain">Pick another topic</button></div>`;
  const mic=SR&&!micOff,last=N.turns.length-1,over=mine.length>=NABI.MAX&&!N.busy&&!N.err;
  return `<h2>${NABI.TOPICS[N.topic][0]}</h2><p>${mine.length} of ${NABI.MAX} answers</p><div class="chat">${N.turns.map((t,i)=>t.me?`<p class="me"><span class="ko" lang="ko">${esc(t.text)}</span></p>${nabiFix(t)}`:`<p><span class="ko" lang="ko">${esc(t.ko)}</span>${N.en?`<small>${esc(t.en)}</small>`:''}</p>`).join('')}${N.busy?`<p>${N.live?`<span class="ko" lang="ko">${esc(N.live)}</span>`:'Nabi is thinking\u2026'}</p>`:''}</div>
${N.err?`<div class="fb no" role="alert"><b>${esc(N.err)}</b>${N.gone?'':'<button data-a="nabiretry">Try again</button>'}</div>`:''}
${over||N.gone?'':`<div class="talk">${mic&&!N.busy?micBtn():''}<p id="live">${listening?'Listening\u2026':N.busy?'':mic?'Tap the mic and say anything':'Type anything. The sounds in English letters work too.'}</p></div><form id="f"><input id="say" lang="ko" maxlength="300" autocomplete="off" aria-label="Type your answer in Korean" placeholder="Or type in Korean"><button ${N.busy?'disabled':''}>Send</button></form>`}
<div class="row"><button data-a="nabihear">Hear again</button><button data-a="nabien" class="${N.en?'on':''}" aria-pressed="${!!N.en}">English</button>${N.next?.length&&!over?`<button data-a="nabihint" class="${N.hint?'on':''}" aria-pressed="${!!N.hint}">Need a hand?</button>`:''}${mine.length?`<button data-a="nabidone" class="${over?'go':''}">Finish</button>`:''}</div>
${N.hint&&N.next?.length&&!over?`<p>You could say:</p><div class="book">${N.next.map(x=>`<button data-a="nabihear" data-v="${esc(x[0])}" class="ex">${play}<span><span class="ko" lang="ko">${esc(x[0])}</span><small>${esc(x[1])}</small></span></button>`).join('')}</div>`:''}`;
}
const nabiLast=()=>N.turns.filter(t=>!t.me).at(-1);
async function nabiAsk(){
  const n=N,me=n.turns.at(-1),ctl=n.ctl=new AbortController();let spoken='';n.busy=true;n.err='';n.live='';n.hint=false;face('idle');note();render();scrollEnd();
  const speak=ko=>{spoken=ko;hush();say(ko,C.who)};
  try{
    const d=await claudeAsk.json(NABI.messages(n.topic,P.level,n.turns),{cache:false,effort:'low',signal:ctl.signal,onText:({text})=>{if(N!==n||n.live)return;const ko=NABI.early(text);if(ko){n.live=ko;render();scrollEnd();speak(ko)}}});
    if(N!==n)return;const r=NABI.read(d,me.text);if(!r)throw{code:'invalid_json'};
    Object.assign(me,{fix:r.fix,why:r.why});n.turns.push({ko:r.ko,en:r.en});n.next=r.next;n.busy=false;n.live='';if(r.ok)tick('talk');face(r.ok?'happy':'confused');render();scrollEnd();if(spoken!==r.ko)speak(r.ko);
  }catch(e){if(N!==n)return;hush();n.busy=false;n.live='';n.gone=['not_granted','sampling_disabled','not_declared','capability_disabled','capability_removed'].includes(e?.code);n.err=NABI.trouble(e?.code);face('confused');render();scrollEnd()}
}
const scrollEnd=()=>{const a=$('body').querySelectorAll('.chat>*');a[a.length-1]?.scrollIntoView({block:'center'})};
function nabiSay(text){text=text.trim().slice(0,300);if(!N||N.busy||N.done||N.gone||!text)return;
  if(N.err){N.turns.pop();N.err=''} // they chose to say something else instead
  hush();N.turns.push({me:true,text});nabiAsk()}
const NABIACT={
  nabistart:v=>{go('river');const t=NABI.TOPICS[v];N={topic:+v,turns:[{ko:t[2],en:t[3]}],next:[],en:P.level==='new'};face('happy');note();render();scrollTo(0,0);hush();say(t[2],C.who)},
  nabihear:v=>{hush();say(v||nabiLast().ko,C.who)},nabien:()=>{N.en=!N.en;render()},nabihint:()=>{N.hint=!N.hint;render()},
  nabiretry:()=>{if(!N.busy)nabiAsk()},nabidone:()=>{hush();if(listening)rec?.abort();N.ctl?.abort();N.busy=false;if(N.err)N.turns.pop();N.done=true;face('happy');render();scrollTo(0,0)},
  nabiagain:()=>{hush();if(listening)rec?.abort();N?.ctl?.abort();N=null;face('happy');note();render();scrollTo(0,0)},
};
