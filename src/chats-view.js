// ---------- Off script ---------- (inserted into page.html's script)
// T: list = the questions dealt, log = what happened with each, text = the words are showing, help = 0, 1 or 2 levels of help, msg = the last thing heard, res = the answer being reacted to.
const chatR=()=>CHATS.rounds[lesson],chatX=()=>chatR()?.qs[T?.list?.[T.turn]],chatWho=()=>SCENES[chatR().host].who;
const chatLine=(l,me)=>`<p${me?' class="me"':''}><span class="ko" lang="ko">${l[0]}</span>${l[1]?`<small>${l[1]}</small>`:''}</p>`;
const chatDeal=()=>Object.assign(T,{text:false,easy:false,help:0,said:'',msg:null,res:null});
const chatTally=()=>{const a=T.log,n=k=>a.filter(y=>y[k]).length;return [[n('ok'),'answered'],[n('more'),'said more than the minimum'],[n('ask'),'asked a question back']]};
function chatsView(){
  const R=chatR(),got=i=>P.best['chat'+i];
  if(!R)return `<h2>Off script</h2><p>A local asks you something out loud. There are no choices and no set answer. Say what's true for you, and they react to it.</p><div class="list">${CHATS.rounds.map((x,i)=>`<button data-a="lesson" data-v="${i}">${bean(got(i)>=80)}<span><span class="ko">${SCENES[x.host].host}: ${x.name}</span><small>${x.sub}${got(i)===undefined?'':`</small><small>Best ${got(i)} of 100`}</small></span></button>`).join('')}</div>`;
  const host=SCENES[R.host].host,ask=[R.ask,'And you?'];
  if(!T)return `<h2>${R.name}</h2><p>${R.about}</p><div class="goal"><p>You'll get four questions, and they change each time. Short answers are fine. For full marks, say a little more once, and ask back once with <span lang="ko">${R.ask}</span></p></div><button class="go" data-a="chatgo">Start talking</button><h3>If you get lost, say so</h3><p>These work here just as they do in Korea.</p><div class="book">${[['다시 한번 말해 주세요','Please say it again'],['천천히 말해 주세요','Please speak slowly'],['무슨 뜻이에요?','What does that mean?']].map(l=>guessRow(...l)).join('')}</div>`;
  const x=chatX(),n=T.list.length;
  if(!x){const s=CHATS.score(T.log),[a,m,b]=chatTally();return `<h2>${a[0]===n?'You kept the whole chat going':`${a[0]} of ${n} answered`}</h2><p>${s} of 100. ${!m[0]?'Next time, add one more sentence to an answer.':!b[0]?`Next time, ask back with <span lang="ko">${R.ask}</span>`:s===100?'You answered, said more and asked back. That is a real conversation.':'Try the ones you skipped again.'}</p><ul class="goals gt">${[a,m,b].map(([c,t],i)=>`<li>${bean(i?c>0:c===n)}<span>${t[0].toUpperCase()+t.slice(1)}<small> ${c?`${c} time${c>1?'s':''}`:'Not this time'}</small></span></li>`).join('')}</ul>
  <h3>What you talked about</h3>${T.log.map((y,i)=>{const q=R.qs[T.list[i]];return `<details class="acts"><summary><span lang="ko">${q.q[0]}</span><small>${y.said?`You said: <span lang="ko">${esc(y.said)}</span>`:'Skipped'}</small></summary><p>${q.q[1]}</p><p>A longer answer to borrow from:</p><div class="book">${guessRow(...q.long)}</div></details>`}).join('')}
  <div class="row">${CHATS.rounds[lesson+1]?`<button class="go" data-a="lesson" data-v="${lesson+1}">Next chat</button>`:''}<button ${CHATS.rounds[lesson+1]?'':'class="go" '}data-a="chatgo">Talk again</button></div>`}
  const top=`<p>${T.turn+1} of ${n}</p>`;
  if(T.res){const r=T.res,last=T.turn+1>=n;return `${top}<h2>${r.kind==='any'?`${host} nods along`:`${host} understood you`}</h2><div class="chat">${chatLine(x.q)}${chatLine([esc(T.said),''],true)}${chatLine(r.reply)}${r.ask?chatLine(x.me):''}</div><div class="fb why">${chatNotes(x,r,ask)}</div><div class="row"><button class="go" data-a="chatnext">${last?'Finish':'Next question'}</button><button data-a="chatredo">Answer again</button></div>`}
  const mic=SR&&!micOff,m=T.msg,show=T.text||noVoice,q=T.easy?x.easy:x.q;
  return `${top}<h2>${host} asks you</h2><div class="chat">${m?.kind==='back'?chatLine(x.me):''}${show?chatLine(q):'<p aria-label="The question was spoken"><span class="ko">♪ ♪ ♪</span></p>'}</div>
  <div class="row"><button data-a="chathear">Play again</button><button data-a="chathear" data-v="slow">Slower</button>${show?'':'<button data-a="chattext">See the words</button>'}</div>
  ${m?`<div class="goal" role="status">${chatMsg(m,host)}</div>`:''}
  <div class="talk">${mic?micBtn():''}<p id="live">${listening?'Listening\u2026':T.said?`Heard: <span class="ko" lang="ko">${esc(T.said)}</span>`:mic?'Tap the mic and answer in your own words':'Voice input isn\'t available here, so type it.'}</p></div>
  <form id="f"><input id="say" lang="ko" autocomplete="off" aria-label="Answer in Korean" placeholder="Or type in Korean"><button>Send</button></form>
  ${T.help?`<h3>${x.want}</h3><p>Words you could use. Tap one to hear it.</p><div class="book">${x.words.map(w=>guessRow(...w)).join('')}${T.help>1?guessRow(...x.long):''}</div>`:''}
  <div class="row">${T.help<2?`<button data-a="chathelp">${T.help?'Show me a full answer':'Need a hand?'}</button>`:''}<button data-a="chatskip">Skip this question</button></div>`;
}
function chatMsg(m,host){
  if(m.kind==='again')return '<b>Good. You asked to hear it again.</b> People are happy to repeat themselves.';
  if(m.kind==='slow')return '<b>Good. You asked them to slow down.</b>';
  if(m.kind==='mean')return `<b>Good. You said you didn't follow.</b> ${host} asked it in an easier way.`;
  if(m.kind==='back')return `<b>You asked back, and ${host} answered.</b> Now it's your turn to answer.`;
  return `<b>${host} didn't catch that.</b> ${m.words?.length?`One word was clear: <span lang="ko">${m.words[0][0]}</span>, ${m.words[0][1]}. Add a little more.`:'Say it another way, or keep it short. One word can be enough.'}`;
}
// What got across, then the one thing most worth changing.
function chatNotes(x,r,ask){
  const s=CHATS.slip(x,r.fixed||T.said),got=r.kind==='any'?`<b>These words were clear</b><p>${r.words.map(w=>`<span lang="ko">${w[0]}</span> (${w[1]})`).join(', ')}. The app couldn't tell how they answer the question, so compare with the full answer below.</p>`:`<b>What got across</b><p>${r.got[0].toUpperCase()+r.got.slice(1)}.${r.ask?' You also asked back.':''}</p>`;
  const fix=r.fixed&&FIX.plain(r.fixed)!==FIX.plain(T.said)?`<b>In Korean letters</b><p><span class="ko" lang="ko">${esc(r.fixed)}</span></p>`:'';
  const tip=s?`<b>One thing to fix</b><p><span class="ko" lang="ko">${esc(s[0])}</span>${s[1]}</p>`:r.kind==='any'||!r.more?`<b>To say more</b><p>Add where, when, why or what you think. For example:</p>${guessRow(...x.long)}`:!r.ask?`<b>To keep it going</b><p>Ask the same thing back.</p>${guessRow(...ask)}`:'<b>Nothing to add</b><p>You answered, said more and asked back.</p>';
  return got+fix+tip;
}
const chatAsk=speed=>{const x=chatX();if(x)return say((T.easy?x.easy:x.q)[0],chatWho(),speed)};
function chatCheck(alts){
  const x=chatX();if(!x||T.res)return;hush();
  const rank=['yes','back','mean','slow','again','pass','any','lost'],r=alts.map(a=>CHATS.hear(x,a)),b=r.reduce((m,y,j)=>rank.indexOf(y.kind)<rank.indexOf(r[m].kind)?j:m,0),h=r[b],L=T.log[T.turn]??={};T.said=alts[b];
  if(h.kind==='pass'){L.said=T.said;return chatMove(CHATS.SAY.skip)}
  if(h.ask)L.ask=true;
  if(h.kind==='yes'||h.kind==='any'){h.more=CHATS.more(x,h.fixed||T.said);L.ok=true;L.said=T.said;if(h.more)L.more=true;T.res=h;T.msg=null;tick('talk');face('happy');render();scrollTo(0,0);chatSay([h.reply[0],...(h.ask?[x.me[0]]:[])]);return}
  T.msg=h;if(h.kind==='mean')T.easy=true;face(h.kind==='lost'?'confused':'happy');render();
  if(h.kind==='lost')chatSay([CHATS.SAY.lost[0]]);else if(h.kind==='back')chatSay([x.me[0],(T.easy?x.easy:x.q)[0]]);else chatAsk(h.kind==='slow'?'slow':undefined);
}
// One line after another, unless something else starts.
async function chatSay(list){const t=T,n=T.turn;for(const l of list){if(T!==t||T.turn!==n)return;const r=run;await say(l,chatWho());if(run!==r)return}}
async function chatMove(first){
  hush();if(listening)rec?.abort();note();const t=T;T.turn++;chatDeal();const end=!chatX();
  if(end){const k='chat'+lesson,q='chatq'+lesson;P.best[k]=Math.max(P.best[k]||0,CHATS.score(T.log));P.best[q]=T.list.reduce((m,i)=>m|1<<i,P.best[q]||0);if((P.best[q]&30)===30)P.best[q]=0}
  face(end?'happy':'idle');render();scrollTo(0,0);const n=T.turn;
  if(first){await say(first[0],chatWho());if(T!==t||T.turn!==n)return}
  if(end)say(CHATS.SAY.bye[0],chatWho());else chatAsk();
}
const CHATSVIEW={chats:()=>chatsView()};
const CHATSACT={
  chatgo:()=>{hush();if(listening)rec?.abort();note();go(chatR().host);const m=P.best['chatq'+lesson]||0;T={turn:0,log:[],list:CHATS.deal(lesson,[1,2,3,4].filter(i=>m>>i&1))};chatDeal();face('idle');render();scrollTo(0,0);chatAsk()},
  chathear:v=>{hush();chatAsk(v||undefined)},chattext:()=>{T.text=true;render()},
  chathelp:()=>{T.help++;T.text=true;render()},
  chatskip:()=>{T.log[T.turn]??={};chatMove()},chatnext:()=>chatMove(),
  chatredo:()=>{hush();Object.assign(T,{res:null,msg:null,said:'',text:true});face('idle');render();scrollTo(0,0);chatAsk()},
};
