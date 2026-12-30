// ---------- home, practice corner and pocket ---------- (inserted into page.html's script)
let Q=null,shown=null,find='',lesson=-1,recd=null,recorder=null,echo=0,where='all';
const mix=a=>a.map(x=>[Math.random(),x]).sort((x,y)=>x[0]-y[0]).map(x=>x[1]);
const day=()=>REVIEW.today();
const GOALS=[['learn',4,'Build sentences or catch questions'],['talk',3,'Say 3 things in a conversation'],['review',5,'Get 5 right in Review or a game']];
function tick(k){const d=day();if(P.day?.d!==d)P.day={d};P.day[k]=(P.day[k]||0)+1;if(!P.days.includes(d))P.days=[...P.days.slice(-400),d]}
function streak(){let d=day(),n=0;if(!P.days.includes(d))d--;while(P.days.includes(d)){n++;d--}return n}
const head=(k,on)=>`<svg class="face ${on?'happy':'idle off'}" viewBox="165 85 270 285" aria-hidden="true">${$('art-'+k).querySelector('.head').outerHTML}</svg>`;
const meter=(v,t)=>`<span class="meter"><i style="width:${v/t*100}%"></i></span>`;
// One row of a list: picture, what you do there, how far you are.
const item=(a,v,pic,t,s,o={})=>`<button data-a="${a}" data-v="${v}" class="${o.now?'now':''}${o.gold?' gold':''}" ${o.now?'aria-current="step"':''}>${pic.length<4?`<span class="tile" aria-hidden="true">${pic}</span>`:pic}<span><b>${t}</b><small>${s}</small>${o.of?meter(o.n,o.of):''}</span><span class="chev" aria-hidden="true"></span></button>`;
const tool=(m,pic,t,s,o)=>item('mode',m,pic,t,s,o);
const TASK={cafe:'Order at the café',taxi:'Take a taxi',store:'Shop at a convenience store',food:'Eat at a restaurant',street:'Ask the way',river:'Make a friend'};
function nextUp(){for(const k in SCENES){const at=P.at[k],i=ORDER.find(i=>!at.done.includes(i));if(i!==undefined)return[k,i]}return null}
const talked=()=>Object.keys(SCENES).filter(k=>P.at[k].done.includes(3));

function tripLine(){if(!P.trip)return '';const n=Math.round((new Date(P.trip+'T12:00')-new Date(new Date().toDateString()+' 12:00'))/864e5),left=Object.keys(SCENES).filter(k=>!P.at[k].done.includes(3)).length;if(n<0)return '';
  return `<div class="goal"><b>${n?`${n} day${n>1?'s':''} until your trip.`:'Your trip starts today!'}</b> ${!left?'You\'ve met everyone. Keep your reviews going and try real life mode.':!n?'Keep the phrasebook handy.':`${left} place${left>1?'s':''} left: ${n>=left?`about one every ${Math.floor(n/left)} day${Math.floor(n/left)>1?'s':''}`:'start with Café, Restaurant and Street'}.`}</div>`}
const MODES={...LESSONS,...GUESSVIEW,...UNITVIEW,
nabi:()=>nabiView(),dict:()=>DICTPAGE(),mock:()=>mockView(),
manners:()=>`<h2>Local manners</h2><p>Small things that make people warm to you.</p><div class="rev">${EXTRA.manners.map(m=>`<div><p class="ko">${m[0]}</p><p>${m[1]}</p></div>`).join('')}</div>`,
home:()=>{const n=nextUp(),s=streak(),d=P.day?.d===day()?P.day:{},names=['S','M','T','W','T','F','S'],wd=new Date().getDay(),first=!P.level&&!P.days.length,beg=P.level==='new'&&stepUp()>=0;
const cnt=(k,a)=>a.filter((_,i)=>P.best[k+i]>=80).length,st=cnt('step',COURSE.steps),rd=cnt('read',EXTRA.read),pk=cnt('pack',COURSE.packs),tk=cnt('talk',COURSE.scenes);
const next=(t,sub,btn)=>`<div class="next"><small>${P.days.length?'Up next':'Start here'}</small><span class="ko">${t}</span><p>${sub}</p><div class="row">${btn}</div></div>`;
return `${s?`<h2>${s} day${s>1?'s':''} in a row</h2>`:P.days.length?'<h2>Welcome back</h2>':'<h2>Welcome to the neighbourhood</h2>'}
${first?next('Have you learned any Korean before?','This picks your first lesson. You can open anything else on the path whenever you like.','<button class="go" data-a="level" data-v="new">I\'m new to Korean</button><button data-a="level" data-v="some">I know some already</button>')
:beg?next(`${stepUp()+1}. ${COURSE.steps[stepUp()].name}`,`First steps, lesson ${stepUp()+1} of 10`,`<button class="go" data-a="stepgo" data-v="${stepUp()}">${st?'Carry on':'Start'}</button>`)
:n?next(TASK[n[0]],`Step ${ORDER.indexOf(n[1])+1} of 6: ${STEPS[n[1]]}`,`<button class="go" data-a="carry">${P.at[n[0]].done.length?'Carry on':'Start'}</button>`)
:unitNext()>=0?next(`${unitNext()+1}. ${PATH.UNITS[unitNext()].name}`,`${PATH.LEVELS.findLast(l=>l.first<=unitNext()).name}, ${unitDid(unitNext())} of 5 steps done`,`<button class="go" data-a="unit" data-v="${unitNext()}">${unitDid(unitNext())?'Carry on':'Start'}</button>`)
:next('You\'ve finished the path','Now see how you do when a local surprises you.','<button class="go" data-a="surprise">Surprise me</button>')}
${P.looked?'':'<div class="goal"><b>New: tap any Korean word to see what it means.</b> On a button, press and hold the word.</div>'}${tripLine()}<section class="part"><h3>1. The basics</h3><p>New to Korean? Do these first.</p><div class="path">${tool('steps','안','First steps',`${st} of 10 lessons`,{n:st,of:10,now:beg})}${tool('nums','십','Numbers and dates',`${cnt('num',NUMBERS.lessons)} of 10 lessons`,{n:cnt('num',NUMBERS.lessons),of:10})}${tool('read','가','Read Hangul',`${rd} of 6 lessons`,{n:rd,of:6})}</div></section>
<section class="part"><h3>2. Talk to the locals</h3><p>Six places, in order. Each one ends with a real conversation.</p><div class="path">${Object.entries(SCENES).map(([k,c])=>{const at=P.at[k];return item('stop',k,head(k,true),TASK[k],at.gold?`${c.host}: done with no help`:`With ${c.host}, ${at.done.length} of 6 steps`,{n:at.done.length,of:6,gold:at.gold,now:!first&&!beg&&n?.[0]===k})}).join('')}</div></section>
${PATH.LEVELS.map((l,i)=>levelPart(l,3+i,!first&&!beg&&!n)).join('')}
<section class="part"><div class="path">${tool('unit','표','Syllabus map','What you know and what is left')}</div></section>
<section class="part"><h3>5. More words and places</h3><p>Dip in any time.</p><div class="path">${tool('words','말','Word packs',`${COURSE.packs.length*12} words. ${pk} of ${COURSE.packs.length} packs done`,{n:pk,of:COURSE.packs.length})}${tool('talks','방','Short scenes',`${tk} of ${COURSE.scenes.length}: hotel, doctor, shopping and more`,{n:tk,of:COURSE.scenes.length})}</div></section>
<section class="part"><h3>Today</h3>${P.days.length?`<div class="week" role="img" aria-label="Active on ${[...Array(7)].filter((_,i)=>P.days.includes(day()-6+i)).length} of the last 7 days">${[...Array(7)].map((_,i)=>`<span class="${P.days.includes(day()-6+i)?'got':''}">${names[(wd+1+i)%7]}</span>`).join('')}</div>`:''}<ul class="goals">${GOALS.map(([k,t,l])=>{const v=Math.min(d[k]||0,t);return `<li class="${v>=t?'done':''}">${bean(v>=t)}<span>${l}</span><b>${v}/${t}</b></li>`}).join('')}</ul></section>`},
practice:()=>{const gs=GUESS.rounds.filter((_,i)=>P.best['guess'+i]>=80).length,due=REVIEW.due(P,SCENES,day()).length,b=[0,1,2,3,4,5].filter(i=>P.best['part'+i]>=80).length,lg=LONGER.rounds.filter((_,i)=>P.best['longer'+i]>=80).length;
return `<h2>Practice</h2><div class="next"><span class="ko">Review</span><p>${due?`${due} sentence${due>1?'s are':' is'} ready to come back before you forget ${due>1?'them':'it'}.`:'Nothing is due right now. Sentences you learn come back here over the next days.'}</p><button class="${due?'go':''}" data-a="review">${due?`Review ${Math.min(due,10)} now`:'Open review'}</button></div>
<section class="part"><h3>Speaking</h3><div class="path">${brain?tool('nabi',head('river',true),'Chat with Nabi','Talk freely or act out a scene. AI trial'):''}${tool('echo','따','Echo','Record yourself and compare')}${talked().length?item('surprise','','!','Surprise me','A real chat with no help'):''}</div></section>
<section class="part"><h3>Test yourself</h3><div class="path">${tool('mock','시','Mini TOPIK I tests',P.mock&&!(P.mock.listen.done&&P.mock.read.done)?'Carry on with your test':P.best.mock!==undefined?`Best: ${P.best.mock} of 200`:'Two tests, each with 15 listening and 20 reading questions')}</div></section>
<section class="part"><h3>Games</h3><div class="path">${tool('guess','묘','Describe it',`Get it across without the word. ${gs} of 5 rounds`,{n:gs,of:5})}${tool('longer','더','Longer answers',`Turn one word into a real reply. ${lg} of 5 rounds`,{n:lg,of:5})}${tool('parts','는','Particles',`은/는, 이/가, 을/를 and more. ${b} of 6 rounds`,{n:b,of:6})}${tool('ears','귀','Fast ears','Understand locals at real speed')}${tool('numbers','천','Catch numbers','Prices, times and dates by ear')}</div></section>`},
pocket:()=>`<h2>Look up</h2><p>For when you need something fast.</p><div class="path">${tool('dict','뜻','Dictionary','Tap any Korean word to see its meaning, or search here')}${tool('book','책','Phrasebook','Search, play, or show a phrase to someone')}${tool('guide','법','Grammar guide','Every pattern with examples')}<a href="<!--SHEET-->" target="_blank" rel="noopener"><span class="tile" aria-hidden="true">글</span><span><b>Grammar sheet to print</b><small>Particles and common mistakes on paper</small></span><span class="chev" aria-hidden="true"></span></a>${tool('manners','절','Local manners','What to do, not only what to say')}</div><!--CHECK-->`,

read:()=>{const l=EXTRA.read[lesson];if(Q)return quizView();if(!l)return `<h2>Read Hangul</h2><p>Six short lessons. You learn each letter inside a real word, then find that word by ear.</p><div class="list">${EXTRA.read.map((x,i)=>`<button data-a="lesson" data-v="${i}">${bean(P.best['read'+i]>=80)}<span><span class="ko">${x.name}</span><small lang="ko">${x.d.map(y=>x.signs?y[3]:y[0][0]).slice(0,x.signs?4:9).join(x.signs?', ':' ')}</small></span></button>`).join('')}</div>`;
return `<h2>${l.name}</h2><p>${l.tip}</p><div class="letters">${l.d.map((x,i)=>`<button data-a="word" data-v="${i}"><span class="ko big" lang="ko">${l.signs?x[2]:x[0][0]}</span>${l.signs?'':`<small>${x[0].length>1?'At the end: ':''}${x[1]}</small><span class="ko" lang="ko">${x[2]}</span>`}<small>${x[3]}</small></button>`).join('')}</div><button class="go" data-a="quizgo" data-v="read">Test myself</button>`},

numbers:()=>{if(Q)return quizView();return `<h2>Catch numbers</h2><p>Korean has two sets. Tap to hear them, then try to catch them at speed.</p>${list(EXTRA.counting,'count')}<div class="row"><button class="go" data-a="quizgo" data-v="price">Catch the price</button><button class="go" data-a="quizgo" data-v="time">Catch the time</button><button class="go" data-a="quizgo" data-v="date">Catch the date</button></div>${bestLine('price','prices')}${bestLine('time','times')}${bestLine('date','dates')}<button data-a="mode" data-v="nums">Learn them step by step</button>`},

ears:()=>{if(Q)return quizView();const n=earPool().length;return `<h2>Fast ears</h2><p>Ten lines from the locals at real speed. No text until you've answered.</p>${n<4?'<p>Finish the Listen step at one place first, so you know some of the lines.</p>':`<button class="go" data-a="quizgo" data-v="ears">Start listening</button>`}${bestLine('ears','this')}`},

echo:()=>{const a=echoPool(),x=a[echo%a.length];return `<h2>Echo</h2><p>Listen, record yourself, then hear both one after the other. Copy the rhythm first. The recording stays on this device and disappears when you move on.</p>
<div class="tray" lang="ko">${x[0]}</div><p>${x[1]}</p><div class="row"><button data-a="echohear">1. Listen</button>${window.MediaRecorder&&navigator.mediaDevices?.getUserMedia?`<button data-a="echorec" class="${recorder?'on':''}">${recorder?'Stop recording':'2. Record me'}</button><button data-a="echoboth" ${recd?'':'disabled'}>3. Hear both</button>`:'<span>Recording isn\'t available here, so say it along with the voice.</span>'}</div><button class="go" data-a="echonext">Next phrase</button>`},

book:()=>`<h2>Phrasebook</h2><input id="find" type="search" value="${esc(find)}" aria-label="Search in English or Korean" placeholder="Search in English or Korean"><div class="row" role="group" aria-label="Filter">${[['all','All'],['urgent','Urgent'],['star','Saved'],['steps','First steps'],['talks','Short scenes'],['words','Words'],['units','TOPIK units'],...Object.entries(SCENES).map(([k,c])=>[k,c.name])].map(([k,n])=>`<button class="chip ${where===k?'on':''}" data-a="where" data-v="${k}" aria-pressed="${where===k}">${n}</button>`).join('')}</div><div id="hits">${hits()}</div>`,

guide:()=>`<h2>Grammar guide</h2><p>Every pattern so far. Red means you've used it yourself in a conversation, yellow means you've built it.</p><p><a href="<!--SHEET-->" target="_blank" rel="noopener">Printable grammar sheet</a>: 은/는, 이/가, 을/를 and other common mix-ups, with examples.</p><button data-a="mode" data-v="parts" style="justify-self:start">Practise particles</button>${Object.entries(SCENES).map(([k,c])=>`<h3>${c.name}</h3><div class="guide">${c.grammar.map((g,i)=>`<details><summary><span class="dot ${P.used.includes(c.pantry[i])?'used':P.at[k].g>=(i+1)*4?'got':''}"></span><span class="ko" lang="ko">${g.form}</span><small>${g.name}</small></summary><p>${g.why}</p>${g.d.map(d=>`<button data-a="speak" data-v="${esc(join(d[1]))}" class="ex">${play}<span><span class="ko" lang="ko">${join(d[1])}</span><small>${d[0]}. ${d[3]}</small></span></button>`).join('')}</details>`).join('')}</div>`).join('')}${PATH.UNITS.map((u,i)=>`<h3>Unit ${i+1}. ${u.name}</h3><div class="guide">${u.grammar.map(g=>patternCard(g,P.best['unit'+i]>=80?'got':'')).join('')}</div>`).join('')}`,

backup:()=>`<h2>Backup</h2><p>Your progress lives only on this device. Copy this code to your notes, or paste it into Dongne on another device.</p><textarea id="code" readonly rows="4" aria-label="Your backup code">${pack()}</textarea><button class="go" data-a="copy">Copy my code</button><h3>Restore</h3><p>This replaces the progress on this device.</p><textarea id="paste" rows="4" aria-label="Paste a backup code" placeholder="Paste a backup code"></textarea><button data-a="restore" style="justify-self:start">Restore</button>`,
};
const bestLine=(k,n)=>P.best[k]!==undefined?`<p>Your best for ${n}: ${P.best[k]}%</p>`:'';

// ---------- one quiz engine for reading, numbers and listening ----------
const PRICES=(()=>{const m=new Map();for(let n=500;n<=100000;n+=500)m.set(`네, ${won(n)}입니다.`,n);return CLIPS.filter(c=>m.has(c[1])).map(c=>[c[1],m.get(c[1]),c[0]])})();
const cash=n=>'₩'+n.toLocaleString('en');
const earPool=()=>{const m=new Map();for(const k in SCENES)if(P.at[k].done.includes(0))for(const d of[...SCENES[k].dialog.filter(d=>d[0]!=='o'),...(P.at[k].done.includes(2)?SCENES[k].questions.map(q=>[SCENES[k].who,q[0],q[1]]):[])])m.set(d[2],[d[1],d[2],d[0],k]);return[...m.values()]};
const KINDS={...LESSONKINDS,...UNITKINDS,
  read:()=>{const l=EXTRA.read[lesson];return mix(l.d).slice(0,8).map(x=>({say:x[2],who:'r',ans:l.signs?x[3]:x[2],opts:mix(l.d.filter(y=>y!==x)).slice(0,3).map(y=>l.signs?y[3]:y[2]),after:`${x[2]}: ${x[3]}`,see:l.signs?x[2]:''}))},
  price:()=>mix([...new Map(PRICES.map(x=>[x[1],x])).values()]).slice(0,8).map(([t,n,w])=>({say:t,who:w,ans:cash(n),opts:mix([...new Set([n+1000,n-1000,n+10000,n*10,n/10,n+500,n>10000?n-10000:n+5000])].filter(x=>x>=100&&x!==n&&x%100===0)).slice(0,3).map(cash),after:t})),
  time:()=>mix(EXTRA.times).slice(0,8).map(x=>({say:x[0],who:'r',ans:x[1],opts:mix(EXTRA.times.filter(y=>y!==x)).slice(0,3).map(y=>y[1]),after:x[0]})),
  date:()=>mix(NUMBERS.dates).slice(0,8).map(x=>({say:x[0],who:'r',ans:x[1],opts:mix(NUMBERS.dates.filter(y=>y!==x&&/\d/.test(y[1])===/\d/.test(x[1]))).slice(0,3).map(y=>y[1]),after:x[0]})),
  ears:()=>{const a=earPool();return mix(a).slice(0,10).map(x=>({say:x[0],who:x[2],scene:x[3],speed:'cafe',ans:x[1],opts:mix(a.filter(y=>y!==x)).slice(0,3).map(y=>y[1]),after:x[0]}))},
};
function quizView(){
  if(Q.i>=Q.q.length){const p=Math.round(Q.right/Q.n*100),bad=Q.q.filter((x,i)=>x.mine&&!x.redo&&(!x.after||Q.q.findIndex(y=>y.mine&&!y.redo&&y.after===x.after)===i));return `<h2>${Q.right} of ${Q.n}</h2><p>${Q.only?p===100?'You have them now. Play the whole thing again to finish.':'Go over them once more, or play the whole thing again.':p===100?Q.k==='exam'?'Perfect score.':['step','num'].includes(Q.k)?'Perfect. Now use your voice.':'Perfect. Try it at real speed next.':p>=80?Q.k==='exam'?'You are ready for questions like these.':'That would work on the street.':['step','num','pack'].includes(Q.k)?`Get ${Math.ceil(Q.n*.8)} or more right to finish this ${Q.k!=='pack'?'lesson':'pack'}. Practise the ones you missed, then try again.`:'The ones you missed are worth another round.'}</p>${bad.length?`<h3>${bad[0].again?'What to remember':'The ones you missed'}</h3><div class="book">${bad.map(x=>`<button data-a="speak" data-v="${esc(x.after||x.say||'')}" class="ex">${x.after||x.say?play:'<span></span>'}<span>${x.after?`<span class="ko" lang="ko">${x.after}</span>`:''}<small>${!x.after?`${x.ask} ${x.ans}`:x.again?x.why:x.ko?x.en||(x.ask?.includes('<')?x.why:x.ask)||x.why||'':x.ans}</small></span></button>`).join('')}</div>`:''}<div class="row">${bad.length&&p<100&&['step','num','pack','read','price','time','date'].includes(Q.k)?'<button class="go" data-a="quizonly">Practise just those</button>':''}${['step','num'].includes(Q.k)&&p>=80&&!Q.only?'<button class="go" data-a="stepsay">Now say two out loud</button>'+(set().l[lesson+1]?'<button data-a="stepgo" data-v="'+(lesson+1)+'">Next lesson</button>':'')+'<button data-a="quizgo" data-v="'+Q.k+'">Play again</button>':`<button ${bad.length&&['step','num','pack','read','price','time','date'].includes(Q.k)?'':'class="go" '}data-a="quizgo" data-v="${Q.k}">Play again</button>`}${Q.k==='talk'?'<button data-a="role">Now play Otter\'s part</button>':Q.k==='part'?'<button data-a="partsay">Now say them</button>':Q.k==='pack'&&unitAt<0&&p>=80&&!Q.only&&nextPack(lesson)!==undefined?`<button data-a="lesson" data-v="${nextPack(lesson)}">Next pack: ${COURSE.packs[nextPack(lesson)][0]}</button>`:''}${Q.k==='unit'||Q.k==='exam'||unitAt>=0?`<button data-a="unit" data-v="${unitAt>=0?unitAt:lesson}">Back to the unit</button>`:'<button data-a="quizoff">Done</button>'}</div>`}
  const x=Q.q[Q.i];return `<h2>${x.title||{read:x.see?'What does this sign say?':'Which word is it?',price:'How much?',time:'What time?',date:'Which date?',ears:'What did they say?'}[Q.k]}</h2><p>${x.redo?'You missed this one. Try it again.':`${Q.i+1} of ${Q.n}`}</p>${x.see?`<div class="sign" lang="ko">${x.see}</div>`:x.ask?`<div class="goal"><p style="font-size:19px">${x.ask}</p></div>`:'<button class="go" data-a="quizhear">Play it again</button>'}<div class="opts list">${x.all.map((t,i)=>`<button data-a="quizpick" data-v="${i}" ${Q.got!==null?'disabled':''} class="${Q.got!==null?(t===x.ans?'good':i===Q.got?'bad':''):''} ${x.ko||Q.k==='read'&&!x.see?'ko':''}" ${x.ko?'lang="ko"':''}>${t}</button>`).join('')}</div>${Q.got!==null?`<p>${told(x,x.all[Q.got])}${x.why&&!(x.no&&x.all[Q.got]!==x.ans)?` ${x.why}`:''}</p>${picked(x,x.all[Q.got])}${x.no&&x.all[Q.got]!==x.ans?whyBad(x):''}<button class="go" data-a="quiznext">Next</button>`:''}`}
// "Not quite" has to say which one was right, what it means, and what they picked instead.
const big=t=>`<span class="ko" lang="ko" style="font-size:20px">${t}</span>`;
const told=(x,got)=>{
  const right=got===x.ans,the=right?'':'The answer is ',end=x.again||/[.!?]$/.test(x.after)?'':'.';
  return `<b>${right?'Yes.':'Not quite.'}</b> ${!x.after?`${the}<b>${x.ans}</b>.`:x.ko||Q.k==='read'||x.again?`${the}${big(x.after)}${x.en&&!x.why?`: ${x.en}`:''}${end}`:`${big(x.after)} means <b>${x.ans}</b>.`}`};
const picked=(x,got)=>{const f=got!==x.ans&&x.from?.find(y=>y[x.ko?0:1]===got);return !f?'':x.ko?`<p>You picked ${big(f[0])}. That means <b>${f[1]}</b>.</p>`:`<p>You picked <b>${f[1]}</b>. That is ${big(f[0])}.</p>`};
const whyBad=x=>{const e=x.no(x.all[Q.got]);return `<div class="fb why">${e.no?`<b>Why not <span lang="ko">${x.all[Q.got]}</span>?</b><p>${e.no}</p>`:''}<b>Why <span lang="ko">${x.ans}</span>?</b><p>${x.why}</p>${e.tell?`<b>How to tell next time</b><p>${e.tell}</p>`:''}</div>`};
function quizHear(){const x=Q?.q[Q.i];if(!x||!x.say||(x.see||x.ask)&&Q.got===null)return;hush();say(x.say,x.who,x.speed)}

// ---------- phrasebook ----------
const BOOK=(()=>{const m=new Map();const add=(ko,en,w)=>{ko=ko.replace(/\.$/,'');if(!m.has(ko))m.set(ko,[ko,en.replace(/ \((your rescue phrase|use your own [a-z]+)\)/,''),w])};
  EXTRA.urgent.forEach(x=>add(...x,'urgent'));for(const k in SCENES){const c=SCENES[k];c.phrases.forEach(p=>add(p[0],p[2],k));Object.values(c.talk.HINTS).flat().forEach(h=>add(h[0],h[1],k));c.grammar.forEach(g=>g.d.forEach(d=>add(join(d[1]),d[0],k)))}[...COURSE.steps,...NUMBERS.lessons].forEach(s=>s.d.forEach(x=>add(x[0],x[1],'steps')));COURSE.scenes.forEach(s=>s.d.forEach(x=>x[0]==='o'&&add(x[1],x[2],'talks')));COURSE.packs.forEach(p=>p[1].forEach(x=>add(x[0],x[1],'words')));PATH.lines.filter(l=>l[0]==='r').forEach(l=>add(l[1],l[2].replace(/\.$/,''),'units'));return[...m.values()]})();
function hits(){
  const q=find.trim().toLowerCase(),a=BOOK.map((x,i)=>[...x,i]).filter(x=>(where==='all'||(where==='star'?P.stars.includes(x[0]):x[2]===where))&&(!q||x[1].toLowerCase().includes(q)||x[0].replace(/\s/g,'').includes(q.replace(/\s/g,''))));
  if(!a.length)return `<p>${where==='star'&&!q?'Nothing saved yet. Tap Save on a phrase and it will wait for you here.':'No match. Try a shorter word.'}</p>`;
  return `<p>${a.length} phrase${a.length>1?'s':''}${a.length>200?'. Showing the first 200, so search to find the rest':''}</p><div class="book">${a.slice(0,200).map(x=>`<div><button data-a="speak" data-v="${esc(x[0])}" class="ex">${play}<span><span class="ko" lang="ko">${x[0]}</span><small>${x[1]}</small></span></button><button data-a="show" data-v="${x[3]}">Show</button><button data-a="star" data-v="${x[3]}" class="${P.stars.includes(x[0])?'on':''}" aria-pressed="${P.stars.includes(x[0])}">${P.stars.includes(x[0])?'Saved':'Save'}</button></div>`).join('')}</div>`}
function poster(i){const x=BOOK[i],d=$('poster');shown=x;$('postertext').innerHTML=`<p class="ko" lang="ko">${x[0]}</p><p>${x[1]}</p>`;sounds();d.showModal()}

// ---------- echo ----------
const echoPool=()=>[...(P.level==='new'?COURSE.steps.flatMap(s=>s.d.map(x=>[x[0],x[1]])):[]),...Object.keys(SCENES).filter((k,i)=>!i||P.at[k].done.length).flatMap(k=>[...SCENES[k].phrases.map(p=>[p[0],p[2]]),...SCENES[k].grammar.flatMap(g=>g.d.map(d=>[join(d[1]),d[0]]))])];
function mute(){if(recorder){recorder.onstop=null;recorder.stop();recorder.stream.getTracks().forEach(t=>t.stop());recorder=null}player?.pause();if(recd)URL.revokeObjectURL(recd);recd=null}
let player=null;
async function record(){
  if(recorder){recorder.stop();return}
  hush();try{
    const s=await navigator.mediaDevices.getUserMedia({audio:true});if(P.mode!=='echo'){s.getTracks().forEach(t=>t.stop());return}
    const parts=[];recorder=new MediaRecorder(s);recorder.ondataavailable=e=>parts.push(e.data);
    recorder.onstop=()=>{s.getTracks().forEach(t=>t.stop());const type=recorder.mimeType;recorder=null;if(recd)URL.revokeObjectURL(recd);recd=URL.createObjectURL(new Blob(parts,{type}));tick('review');render()};
    const me=recorder;recorder.start();setTimeout(()=>recorder===me&&me.state==='recording'&&me.stop(),8000);note();render()
  }catch{recorder=null;note('The microphone is blocked or missing, so recording can\'t start here.')}}

// ---------- backup ----------
const KEEP={step:0,shown:0,quiz:null,right:0,plays:0,g:0};
function clean(p){ // only known fields and types, so a pasted code can't put anything else on the page
  const num=(v,d)=>Number.isFinite(v)?v:d,ints=a=>Array.isArray(a)?a.filter(Number.isInteger):[],names=PATTERNS.map(x=>x[0]);
  const out={roman:!!p.roman,level:p.level==='new'?'new':p.level?'some':'',scene:SCENES[p.scene]?p.scene:'cafe',speed:RATE[p.speed]?p.speed:'normal',used:names.filter(n=>p.used?.includes?.(n)),stars:BOOK.map(x=>x[0]).filter(k=>p.stars?.includes?.(k)),words:(Array.isArray(p.words)?p.words:[]).filter((w,i,a)=>typeof w==='string'&&DICT.get(w)&&a.indexOf(w)===i),looked:p.looked?1:0,mock:cleanMock(p.mock),days:ints(p.days),trip:/^\d{4}-\d\d-\d\d$/.test(p.trip)?p.trip:'',rev:{},best:{},at:{}};
  for(const k in SCENES){const a=p.at?.[k];if(!a)continue;const o=out.at[k]={done:ints(a.done),heard:ints(a.heard),gold:!!a.gold,q:ints(a.q).filter(i=>i>=0&&i<5)};for(const f in KEEP)o[f]=num(a[f],KEEP[f]);o.step=Math.min(5,Math.max(0,o.step|0));if(o.step===3)o.step=0}
  for(const id in p.rev||{})if(/^[a-z]+-[dq]\d+$|^(step|pack|num)\d+-w\d+$|^part\d+-q\d+$|^unit\d+-d\d+$/.test(id))out.rev[id]={b:Math.min(5,Math.max(0,num(p.rev[id]?.b,1)|0)),d:num(p.rev[id]?.d,0)};
  for(const k in p.best||{})if(/^[a-z]+\d*$/.test(k))out.best[k]=num(p.best[k],0);
  return out}
const pack=()=>'dongne1:'+btoa(unescape(encodeURIComponent(JSON.stringify(clean(P)))));
const unpack=s=>{const m=s.replace(/\s/g,'').match(/^dongne1:([A-Za-z0-9+/=]+)$/);if(!m)throw 0;const p=JSON.parse(decodeURIComponent(escape(atob(m[1]))));if(!p||typeof p.at!=='object')throw 0;return clean(p)};

const stepUp=()=>COURSE.steps.findIndex((_,i)=>!(P.best['step'+i]>=80));
const EXTRAACT={...LESSONACT,...GUESSACT,...UNITACT,
  prefs:()=>{hush();$('trip').value=P.trip||'';$('prefs').showModal()},
  mode:v=>{hush();$('prefs').close();if(listening)rec?.abort();mute();Q=null;T=null;shownTalk=0;lesson=-1;leaf='';unitAt=-1;sure=false;P.mode=v;face('happy');note();render();scrollTo(0,0)},
  carry:()=>{const[k,i]=nextUp();ACT.stop(k);if(S.step!==i)ACT.step(i)},
  surprise:()=>{const a=talked();ACT.stop(mix(a.length>1?a.filter(k=>k!==P.scene):a)[0]);ACT.real()},
  real:()=>start(true),
  lesson:v=>{hush();if(listening)rec?.abort();Q=null;T=null;shownTalk=0;lesson=+v;leaf='';if(+v<0)unitAt=-1;if(P.mode==='talks'&&lesson>=0)go(COURSE.scenes[lesson].art);note();render();scrollTo(0,0)},word:v=>{hush();say(EXTRA.read[lesson].d[v][2],'r')},count:v=>{hush();say(EXTRA.counting[v][0],'r')},
  speak:v=>{hush();const x=CLIPS.find(c=>c[1]===v)||CLIPS.find(c=>c[1].replace(/\.$/,'')===v);say(x?x[1]:v,x?x[0]:C.who)},
  quizgo:k=>{hush();const q=KINDS[k]();q.forEach(x=>x.all=mix([x.ans,...x.opts]));Q={k,q,n:q.length,i:0,right:0,got:null,miss:[]};quizShow()},
  quizonly:()=>{hush();const q=Q.q.filter(x=>x.mine&&!x.redo).map(({mine,...x})=>({...x,all:mix(x.all)}));Q={k:Q.k,q,n:q.length,i:0,right:0,got:null,miss:[],only:1};quizShow()},
  quizhear:quizHear,quizpick:v=>{const x=Q.q[Q.i],ok=x.all[v]===x.ans;Q.got=+v;if(x.redo){if(ok)tick('review')}else if(ok){Q.right++;tick(Q.k==='step'||Q.k==='num'||Q.k==='pack'||Q.k==='part'?'learn':'review')}else{Q.miss.push(x.id);x.mine=x.all[v];if(x.again)Q.q.push({...x,redo:1,all:mix(x.all)})}face(ok?'happy':'confused');render();if(!ok)$('body').querySelector('.why')?.scrollIntoView({block:'center'});if(x.see||x.ask)quizHear()},
  quiznext:()=>{Q.i++;Q.got=null;if(Q.i>=Q.q.length){const k=['read','step','num','pack','talk','part','unit','exam'].includes(Q.k)?Q.k+lesson:Q.k;for(const x of Q.q)if(x.id&&!x.redo){const bad=Q.miss.includes(x.id);if(Q.k==='part')P.rev[x.id]={b:bad?0:Math.min((P.rev[x.id]?.b||0)+1,5),d:day()};else REVIEW.learn(P,x.id,bad,day())}if(!Q.only)P.best[k]=Math.max(P.best[k]||0,Math.round(Q.right/Q.n*100));hush();face('happy');render()}else quizShow()},
  quizoff:()=>{hush();Q=null;face('happy');render()},
  where:v=>{where=v;render()},star:v=>{const k=BOOK[v][0];P.stars=P.stars.includes(k)?P.stars.filter(x=>x!==k):[...P.stars,k];$('hits').innerHTML=hits();sounds();save();$('hits').querySelector(`[data-a=star][data-v="${v}"]`)?.focus()},
  show:poster,posterplay:()=>EXTRAACT.speak(shown[0]),posteroff:()=>{hush();$('poster').close()},
  echohear:()=>{hush();player?.pause();say(echoPool()[echo%echoPool().length][0])},echorec:record,echonext:()=>{hush();mute();echo++;render()},
  echoboth:async()=>{hush();const me=run,x=echoPool()[echo%echoPool().length][0];await say(x);if(me!==run||!recd)return;player=new Audio(recd);player.play().catch(()=>note('Your recording could not play. Try again.'))},
  copy:()=>{const c=$('code');const ok=()=>note('Copied. Keep it somewhere safe.');const old=()=>{c.select();document.execCommand('copy')?ok():note('Select the code and copy it by hand.')};navigator.clipboard?.writeText?navigator.clipboard.writeText(c.value).then(ok,old):old()},
  restore:()=>{let p;try{p=unpack($('paste').value)}catch{note('That code isn\'t complete. Copy all of it, starting with dongne1:');return}
    if(!sure){sure=true;note('Tap Restore again to replace the progress on this device.');setTimeout(()=>sure=false,6000);return}
    sure=false;hush();load({...p,mode:'home'});render();note('Restored.');scrollTo(0,0)},
};
function quizShow(){const x=Q.q[Q.i];if(x.scene)go(x.scene);face('idle');note();render();scrollTo(0,0);quizHear()}
document.addEventListener('change',e=>{if(e.target.id==='trip'){P.trip=/^\d{4}-\d\d-\d\d$/.test(e.target.value)?e.target.value:'';render()}});
document.addEventListener('input',e=>{if(e.target.id==='find'){find=e.target.value;$('hits').innerHTML=hits();sounds()}});
