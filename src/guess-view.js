// ---------- Describe it ---------- (inserted into page.html's script)
// T: list = the five pictures to get across, out = ruled out so far, clues = what was understood, help = the suggestions are open.
const guessX=()=>T?.list?.[T.turn];
function guessDeal(){Object.assign(T,{out:[],clues:[],help:false,helped:false,done:false,said:'',msg:null})}
function guessList(){const got=i=>P.best['guess'+i];return `<h2>Describe it</h2><p>You don't know the word, so describe it. The listener sees six pictures and has to work out which one you mean.</p><div class="list">${GUESS.rounds.map((x,i)=>`<button data-a="lesson" data-v="${i}">${bean(got(i)>=80)}<span><span class="ko">${x.name}</span><small>${x.sub}${got(i)===undefined?'':`</small><small>Best ${got(i)}%`}</small></span></button>`).join('')}</div>`}
const guessRow=(ko,en)=>`<button data-a="speak" data-v="${esc(ko)}" class="ex">${play}<span><span class="ko" lang="ko">${ko}</span><small>${en}</small></span></button>`;
const guessBoard=(R,at)=>`<ul class="board">${R.items.map((x,i)=>{const me=i===at,off=T.out.includes(i);return `<li class="${me?'me':off?'off':''}">${GUESSART(x.pic)}<small>${x.en}</small>${me?'<b>Yours</b>':off?'<span class="sr">Ruled out</span>':''}</li>`}).join('')}</ul>`;
function guessView(){
  const R=GUESS.rounds[lesson];if(!R)return guessList();const host=SCENES[R.host].host;
  if(!T)return `<h2>${R.name}</h2><div class="goal"><p>${R.tip}</p></div><p>One picture is yours. ${host} can't see which. Say anything true about it in Korean, and the pictures that don't fit drop out. Naming it doesn't count.</p><button class="go" data-a="guessgo">Play</button><details class="acts"><summary>Clues you could use<small>Tap one to hear it</small></summary><div class="book">${Object.keys(R.clues).map(id=>guessRow(...GUESS.line(lesson,id,true))).join('')}</div></details>`;
  const n=T.list.length,i=guessX();
  if(i===undefined)return `<h2>${T.right} of ${n} without help</h2><p>${T.right/n>=.8?'You can get by without knowing the word.':'Play it again. The same clues work for lots of things.'} Here is one full way to describe each:</p><div class="book">${T.list.map(j=>guessRow(R.items[j].m,`<span lang="ko">${R.items[j].ko}</span>, ${R.items[j].en}. ${R.items[j].men}`)).join('')}</div><div class="row">${GUESS.rounds[lesson+1]?`<button class="go" data-a="lesson" data-v="${lesson+1}">Next round</button>`:''}<button data-a="guessgo">Play again</button></div>`;
  const x=R.items[i],mic=SR&&!micOff,m=T.msg,left=5-T.out.length;
  if(T.done){const say=GUESS.got(x);return `<p>${T.turn+1} of ${n}</p><h2>${host} got it${T.tries===1?' in one go':''}</h2>${guessBoard(R,i)}<div class="chat"><p><span class="ko" lang="ko">${say[0]}</span><small>${say[1]}</small></p></div><p>${R.host==='river'?'This one is called':'The word you were missing is'} <span class="ko" lang="ko">${x.ko}</span>. All in one sentence:</p><div class="book">${guessRow(x.m,x.men)}</div><button class="go" data-a="guessnext">${T.turn+1<n?'Next picture':'Finish'}</button>`}
  const talk=GUESS.SAY[m?m.kind==='named'?'ask':m.kind:'ask'];
  return `<p>${T.turn+1} of ${n}</p><h2>${R.ask}</h2>${x.why?`<p>${x.why}</p>`:''}${guessBoard(R,i)}
  <div class="chat"><p><span class="ko" lang="ko">${talk[0]}</span><small>${talk[1]}</small></p></div>${m?`<div class="goal" role="status">${guessNote(m,R,x,host,left)}</div>`:''}
  <div class="talk">${mic?micBtn():''}<p id="live">${listening?'Listening\u2026':T.said?`Heard: <span class="ko" lang="ko">${esc(T.said)}</span>`:mic?'Tap the mic and describe it':'Voice input isn\'t available here, so type it.'}</p></div>
  <form id="f"><input id="say" lang="ko" autocomplete="off" aria-label="Describe it in Korean" placeholder="Or type in Korean"><button>Send</button></form>
  ${T.help?`<p>Any of these would help. Tap one to use it.</p><div class="book">${GUESS.help(lesson,i,T.out).map(([ko,en])=>`<button data-a="guessuse" data-v="${esc(ko)}" class="ex">${play}<span><span class="ko" lang="ko">${ko}</span><small>${en}</small></span></button>`).join('')}</div>`:'<button data-a="guesshelp" style="justify-self:start;align-self:start">Need a hand?</button>'}`;
}
function guessNote(m,R,x,host,left){
  const fix=m.fixed?` The clean version: <span class="ko" lang="ko">${esc(m.fixed)}</span>`:'',got=m.said?.map(s=>s[1][0].toUpperCase()+s[1].slice(1)).join('. ');
  if(m.kind==='more')return `<b>${got}.</b> ${left} other${left>1?'s':''} still fit${left>1?'':'s'}, so add something else.${fix}`;
  if(m.kind==='same')return `<b>${got}.</b> That's true, but it fits the others too. Look for something different about yours.${fix}`;
  if(m.kind==='untrue')return `${m.wrong>=0?`${host} is pointing at the ${R.items[m.wrong].en}. `:''}That doesn't fit your picture. Yours: <span class="ko" lang="ko">${m.truth[0]}</span><small>${m.truth[1]}</small>`;
  if(m.kind==='named')return `<b>That's the word itself.</b> Pretend you've forgotten it, and describe it instead.`;
  return `${host} didn't catch a clue in that. Try something short about how it looks or what it's for.`;
}
const guessSay=l=>say(l[0],SCENES[GUESS.rounds[lesson].host].who);
function guessCheck(alts,used){
  const i=guessX();if(i===undefined||T.done)return;hush();
  // Of everything the microphone thought it heard, keep the reading that helps most.
  const rank=['got','more','same','untrue','named','lost'],r=alts.map(a=>GUESS.hear(lesson,i,a,T.out)),b=r.reduce((m,x,j)=>rank.indexOf(x.kind)<rank.indexOf(r[m].kind)?j:m,0),x=r[b];
  T.said=alts[b];T.msg=x;T.tries=(T.tries||0)+1;if(used)T.helped=true;
  if(x.out){T.out=x.out;T.clues.push(...x.said);tick('talk')}
  if(x.kind==='got'){T.done=true;if(!T.helped)T.right++;T.said='';face('happy')}else{face(x.kind==='more'?'happy':'confused');if(x.kind==='more')T.help=false}
  render();if(x.kind==='got')$('body').querySelector('.board')?.scrollIntoView({block:'nearest'});
  guessSay(x.kind==='got'?GUESS.got(GUESS.rounds[lesson].items[i]):GUESS.SAY[x.kind==='named'?'ask':x.kind]);
}
const GUESSVIEW={guess:()=>guessView()};
const GUESSACT={
  guessgo:()=>{hush();note();go(GUESS.rounds[lesson].host);T={turn:0,right:0,tries:0,list:mix([0,1,2,3,4,5]).slice(0,5)};guessDeal();face('idle');render();scrollTo(0,0);guessSay(GUESS.SAY.ask)},
  guesshelp:()=>{T.help=T.helped=true;render()},
  guessuse:v=>{if(listening)rec?.abort();guessCheck([v],true)},
  guessnext:()=>{hush();if(listening)rec?.abort();T.turn++;T.tries=0;guessDeal();note();if(guessX()===undefined){const k='guess'+lesson;P.best[k]=Math.max(P.best[k]||0,Math.round(T.right/T.list.length*100));face('happy');render()}else{face('idle');render();guessSay(GUESS.SAY.ask)}scrollTo(0,0)},
};
