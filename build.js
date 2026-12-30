// Builds docs/ (the installable web app that gets deployed) and artifact/ (single-page version) from src/.
const fs=require('fs'),p=f=>__dirname+'/'+f,rd=f=>fs.readFileSync(p(f),'utf8');
const plain=f=>rd(f).replace(/^if \(typeof (module|require).*\n/gm,'');
const base=rd('src/page.html').replace('/*LOGIC*/',()=>['src/logic.js','src/taxi.js','src/store.js','src/restaurant.js','src/street.js','src/river.js','src/describe.js','src/twists.js','src/scenes.js','src/roman.js','src/fix.js','src/path2.js','src/path.js','src/roles.js','src/nabi.js','src/words.js','src/course.js','src/stepsay.js','src/numbers.js','src/mock.js','src/dict-words.js','src/dict.js','src/particles.js','src/verbs.js','src/longer.js','src/guess.js','src/chats.js','src/guess-art.js','src/review.js','src/extras-data.js'].map(plain).join('\n')).replace('/*LESSONS*/',()=>rd('src/lessons.js')+rd('src/guess-view.js')+rd('src/chats-view.js')+rd('src/path-view.js')).replace('/*NABI*/',()=>rd('src/nabi-view.js')).replace('/*DICTVIEW*/',()=>rd('src/dict-view.js')+rd('src/mock-view.js')).replace('/*EXTRAS*/',()=>rd('src/extras.js')).replace('/*CLIPS*/[]',()=>JSON.stringify(require('./src/lines.js')));
const head='<link rel="manifest" href="manifest.webmanifest"><link rel="apple-touch-icon" href="icon-192.png"><link rel="icon" href="icon-192.png"><meta name="theme-color" content="#ffc4cc"><meta name="apple-mobile-web-app-title" content="Dongne">';
const pwa=`let ask1;const ib=$('install');
if('serviceWorker'in navigator&&location.protocol!=='file:')navigator.serviceWorker.register('sw.js').catch(()=>{});
addEventListener('beforeinstallprompt',e=>{e.preventDefault();ask1=e;ib.hidden=false});
addEventListener('appinstalled',()=>ib.hidden=true);
ib.addEventListener('click',()=>{ask1?.prompt();ib.hidden=true});
`;
fs.mkdirSync(p('artifact'),{recursive:true});
// The artifact carries all clips in a few files, 300 lines in each: {name: base64 mp3}.
const FET="fetch(f).then(r=>{if(!r.ok)throw Error(r.status);return r.arrayBuffer()})";
if(!base.includes(FET))throw Error('clip loader changed');
const PER=300,packs=[];for(const f of fs.readdirSync(p('docs/audio')))(packs[+f.slice(1,-4)/PER|0]??={})['audio/'+f]=fs.readFileSync(p('docs/audio/'+f)).toString('base64');
packs.forEach((x,i)=>fs.writeFileSync(p(`artifact/audio${i}.json`),JSON.stringify(x).replace(/","/g,'",\n"')));
const PACK="(cache['pack'+(i/300|0)]??=fetch('audio'+(i/300|0)+'.json').then(r=>{if(!r.ok)throw Error(r.status);return r.json()}).catch(e=>{delete cache['pack'+(i/300|0)];throw e})).then(p=>Uint8Array.from(atob(p[f]),c=>c.charCodeAt(0)).buffer)";
fs.writeFileSync(p('artifact/index.html'),base.replace(FET,()=>PACK).replace('<!--HEAD-->','').replaceAll('<!--SHEET-->','https://your-friendly-neighbourhood-korean.vercel.app/grammar.html').replace('<!--CHECK-->','').replace('/*PWA*/',''));
fs.writeFileSync(p('docs/index.html'),base.replace('<!--HEAD-->',head).replaceAll('<!--SHEET-->','grammar.html').replace('<!--CHECK-->','<p>Do you speak Korean well? <a href="check.html">Help check our Korean</a>.</p>').replace('/*PWA*/',()=>pwa));
fs.writeFileSync(p('docs/manifest.webmanifest'),JSON.stringify({id:'./',name:'Dongne: speak Korean',short_name:'Dongne',description:'Learn Korean by using it in real situations.',start_url:'./',scope:'./',display:'standalone',background_color:'#fff6f3',theme_color:'#ffc4cc',icons:[192,512].flatMap(n=>['any','maskable'].map(purpose=>({src:`icon-${n}.png`,sizes:`${n}x${n}`,type:'image/png',purpose})))},null,1));
// check.html: every spoken line with its meaning, for a native speaker to go through.
const {SCENES,joinTiles}=require('./src/scenes.js'),{won}=require('./src/logic.js'),X=require('./src/extras-data.js'),K=require('./src/course.js'),en=new Map(),put=(k,v)=>en.has(k)||en.set(k,v);
for(const c of Object.values(SCENES)){c.dialog.forEach(d=>put(d[1],d[2]));c.phrases.forEach(x=>put(x[0],x[2]));c.questions.forEach(q=>put(q[0],q[1]));c.grammar.forEach(g=>g.d.forEach(d=>put(joinTiles(d[1]),d[0])))}
require('./src/river.js').PAIRS.forEach(x=>put(...x));X.read.forEach(l=>l.d.forEach(x=>put(x[2],x[3])));[...X.counting,...X.times,...X.urgent].forEach(x=>put(...x));
for(let n=500;n<=100000;n+=500)put(`네, ${won(n)}입니다.`,n.toLocaleString('en')+' won');
for(const f of['logic','taxi','store','restaurant','street','river'])for(const m of rd(`src/${f}.js`).matchAll(/'([^'\n]*[가-힣][^'\n]*)',\s*(['"])((?:(?!\2).)*[a-zA-Z](?:(?!\2).)*)\2/g))put(m[1],m[3]);
put('안녕하세요. 주문하시겠어요?','Hello. Are you ready to order?');
for(const [k,e] of Object.entries({삼각김밥:'triangle gimbap',김밥:'gimbap',물:'water',우유:'milk',커피:'coffee',과자:'snacks',라면:'ramyeon',충전기:'charger'}))for(const j of['은','는'])put(`네, ${k}${j} 저기 있어요.`,`Yes, the ${e} is over there.`);
for(const [k,e] of Object.entries({냉면:'naengmyeon',떡볶이:'tteokbokki',된장찌개:'soybean paste stew'}))put(`${k} 나왔습니다. 맛있게 드세요!`,`Here's your ${e}. Enjoy!`);
for(const s of[...K.steps,...require('./src/numbers.js').lessons,...K.packs.map(x=>({d:x[1]}))])s.d.forEach(x=>{put(x[0],x[1]);if(x[3])put(x[2].replace(/[[\]]/g,''),x[3])});K.scenes.forEach(s=>s.d.forEach(x=>put(x[1],x[2])));require('./src/roles.js').forEach(r=>put(r[1],r[2]));{const M=require('./src/mock.js');[...M.lines,...M.lines2].forEach(l=>put(l[1],l[2]))};require('./src/verbs.js').lines.forEach(l=>put(l[1],l[2]));for(const f of['twists','describe','guess','chats'])require('./src/'+f+'.js').lines.forEach(l=>put(l[1],l[2]));{const B=require('./src/logic.js'),F=require('./src/restaurant.js');[B.TEN,B.BROWSE,B.HOLD,F.SORRY,require('./src/taxi.js').HERE,...require('./src/guess.js').lines2.map(l=>l.slice(1)),['네, 천천히 해요.','Sure, take your time.'],['응, 천천히 해.','Sure, take your time.'],['못 가요. 왜냐하면 일이 많아요.','(old wording, no longer used)'],['입을 크게 여세요.','(old wording, no longer used)']].forEach(l=>put(...l))}require('./src/path.js').lines.forEach(l=>put(l[1],l[2]));require('./src/particles.js').rounds[5].q.forEach(q=>put(q.ko,q.en));{const G=require('./src/longer.js');for(const x of G.all){put(...x.q);put(G.at(x,2),x.e[0]);put(G.at(x,3),x.e[1]);put(G.at(x,5),x.e.slice(1).map(t=>/[?]$/.test(t)?t:t+'.').join(' '))}}
const LN=require('./src/lines.js'),host=Object.fromEntries(Object.values(SCENES).map(c=>[c.who,`${c.host}, ${c.name}`]));let sec='';const firstK=LN.findIndex(l=>l[0]==='r'&&l[1]==='안녕하세요');const firstX=LN.findIndex(l=>l[1]===X.lines[0]&&l[0]==='r');
const OLD=new Set(LN.REWORDED.map(x=>x[0])); // Kept for saved clips only, so there is nothing to check.
const rows=LN.map(([w,t],i)=>{if(OLD.has(t))return '';const s=i>=firstK?'First steps, words and short scenes':i>=firstX+X.lines.length?'Answers learners give':i>=firstX?'Reading, numbers and urgent phrases':w==='o'?sec:host[w];const h=s!==sec?`<h2>${sec=s}</h2>`:'';return `${h}<div class="l" data-i="${i}"><button class="p" aria-label="Play">▶</button><p><span lang="ko">${t}</span><small>${(en.get(t)||'').replace(/</g,'&lt;')}</small></p><button class="f" aria-pressed="false">Fix</button></div>`}).join('');
fs.writeFileSync(p('docs/grammar.html'),require('./src/sheet.js')());
fs.writeFileSync(p('docs/check.html'),rd('src/check.html').replace('<!--ROWS-->',()=>rows).replace('<!--COUNT-->',LN.filter(l=>!OLD.has(l[1])).length));
console.log('lines without a meaning on check.html:',LN.filter(l=>!en.has(l[1])&&!OLD.has(l[1])).map(l=>l[1]).join(' | ')||'none');
const files=['./','manifest.webmanifest','icon-192.png','icon-512.png','grammar.html','grammar.pdf'],audio=fs.readdirSync(p('docs/audio')).map(f=>'audio/'+f);
const h=require('crypto').createHash('sha1');for(const f of files)h.update(fs.readFileSync(p('docs/'+(f==='./'?'index.html':f))));
fs.writeFileSync(p('docs/sw.js'),`// Saves the whole app on first visit so it opens offline. Built by build.js.
// Audio has its own cache, so an update only downloads new clips. If existing clips ever change, raise the number in AUDIO.
const V='dongne-${h.digest('hex').slice(0,10)}',AUDIO='dongne-audio-1',FILES=${JSON.stringify(files)},CLIPS=${JSON.stringify(audio)};
async function saveClips(){
  const c=await caches.open(AUDIO),have=new Set((await c.keys()).map(r=>r.url)),todo=CLIPS.filter(f=>!have.has(new URL(f,self.registration.scope).href));
  const next=async()=>{for(let f;f=todo.pop();){const r=await caches.match(f)||await fetch(f);if(!r.ok)throw Error(f);await c.put(f,r)}};
  await Promise.all([1,2,3,4,5,6].map(next));
}
self.addEventListener('install',e=>e.waitUntil(Promise.all([caches.open(V).then(c=>c.addAll(FILES)),saveClips()]).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('dongne-')&&![V,AUDIO,'dongne-fonts'].includes(x)).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.pathname.includes('/api/'))return;
  if(/fonts\\.(googleapis|gstatic)\\.com$/.test(u.hostname))e.respondWith(caches.open('dongne-fonts').then(async c=>(await c.match(e.request))||fetch(e.request).then(r=>{c.put(e.request,r.clone());return r})));
  else if(u.origin===location.origin)e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request)))});
`);
