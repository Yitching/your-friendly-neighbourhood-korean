// Builds docs/ (the installable web app that gets deployed) and artifact/ (single-page version) from src/.
const fs=require('fs'),p=f=>__dirname+'/'+f,rd=f=>fs.readFileSync(p(f),'utf8');
const plain=f=>rd(f).replace(/^if \(typeof (module|require).*\n/gm,'');
const base=rd('src/page.html').replace('/*LOGIC*/',()=>['src/logic.js','src/taxi.js','src/store.js','src/restaurant.js','src/street.js','src/scenes.js','src/review.js'].map(plain).join('\n')).replace('/*CLIPS*/[]',()=>JSON.stringify(require('./src/lines.js')));
const head='<link rel="manifest" href="manifest.webmanifest"><link rel="apple-touch-icon" href="icon-192.png"><link rel="icon" href="icon-192.png"><meta name="theme-color" content="#ffc4cc"><meta name="apple-mobile-web-app-title" content="Dongne">';
const pwa=`let ask1;const ib=$('install');
if('serviceWorker'in navigator&&location.protocol!=='file:')navigator.serviceWorker.register('sw.js').catch(()=>{});
addEventListener('beforeinstallprompt',e=>{e.preventDefault();ask1=e;ib.hidden=false});
addEventListener('appinstalled',()=>ib.hidden=true);
ib.addEventListener('click',()=>{ask1?.prompt();ib.hidden=true});
`;
fs.mkdirSync(p('artifact'),{recursive:true});
// The artifact carries all clips in one file, audio.json: {name: base64 mp3}.
const FET="fetch(f).then(r=>{if(!r.ok)throw Error(r.status);return r.arrayBuffer()})";
if(!base.includes(FET))throw Error('clip loader changed');
fs.writeFileSync(p('artifact/audio.json'),JSON.stringify(Object.fromEntries(fs.readdirSync(p('docs/audio')).map(f=>['audio/'+f,fs.readFileSync(p('docs/audio/'+f)).toString('base64')])),null,0).replace(/","/g,'",\n"'));
const PACK="(cache.pack??=fetch('audio.json').then(r=>{if(!r.ok)throw Error(r.status);return r.json()}).catch(e=>{delete cache.pack;throw e})).then(p=>Uint8Array.from(atob(p[f]),c=>c.charCodeAt(0)).buffer)";
fs.writeFileSync(p('artifact/index.html'),base.replace(FET,()=>PACK).replace('<!--HEAD-->','').replace('/*PWA*/',''));
fs.writeFileSync(p('docs/index.html'),base.replace('<!--HEAD-->',head).replace('/*PWA*/',()=>pwa));
fs.writeFileSync(p('docs/manifest.webmanifest'),JSON.stringify({id:'./',name:'Dongne: speak Korean',short_name:'Dongne',description:'Learn Korean by using it in real situations.',start_url:'./',scope:'./',display:'standalone',background_color:'#fff6f3',theme_color:'#ffc4cc',icons:[192,512].flatMap(n=>['any','maskable'].map(purpose=>({src:`icon-${n}.png`,sizes:`${n}x${n}`,type:'image/png',purpose})))},null,1));
const files=['./','manifest.webmanifest','icon-192.png','icon-512.png'],audio=fs.readdirSync(p('docs/audio')).map(f=>'audio/'+f);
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
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET')return;
  if(/fonts\\.(googleapis|gstatic)\\.com$/.test(u.hostname))e.respondWith(caches.open('dongne-fonts').then(async c=>(await c.match(e.request))||fetch(e.request).then(r=>{c.put(e.request,r.clone());return r})));
  else if(u.origin===location.origin)e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request)))});
`);
