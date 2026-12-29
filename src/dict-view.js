// ---------- pop-up dictionary ----------
// Tap a Korean word to see it. On a button a tap already does something, so press and hold there. Selecting words works too.
const HAN=/[가-힣ㄱ-ㅎㅏ-ㅣ]/;let asking='',dq='',selT=0,heldAt=0;
const dsay=e=>e.yo||(e.ending?'':e.word);
const canSay=t=>t&&(CLIPS.some(c=>bare(c[1])===t)||koVoices().length||tts);
const dparts=h=>h.parts.length?`<ul>${h.parts.map(p=>`<li><b lang="ko">${p[0]}</b> ${esc(p[1])}</li>`).join('')}</ul>`:'';
const dsave=e=>`<button data-a="dsave" data-v="${esc(e.word)}" class="${P.words.includes(e.word)?'on':''}" aria-pressed="${P.words.includes(e.word)}">${P.words.includes(e.word)?'Saved':'Save'}</button>`;
const dentry=(h,ex=true)=>`<div class="dw"><div class="dh"><b class="ko" lang="ko">${esc(h.word)}</b>${canSay(dsay(h))?`<button data-a="dplay" data-v="${esc(dsay(h))}" aria-label="Hear ${esc(dsay(h))}">${play}</button>`:''}${DICT.get(h.word)?dsave(h):''}</div><p>${esc(h.en)}</p>${dparts(h)}${ex&&h.ex?`<p class="de"><span lang="ko">${esc(h.ex)}</span><small>${esc(h.exEn)}</small></p>`:''}</div>`;
const naver=w=>`<a href="https://korean.dict.naver.com/koendict/#/search?query=${encodeURIComponent(w)}" target="_blank" rel="noopener">Look it up in Naver Dictionary</a>`;
function dshow(text,y=0,bub=false){
  const r=DICT.look(text);if(!r.words.length)return;if(testing()){note('The dictionary is closed until you finish this part.');return}asking=text;
  $('dictbody').innerHTML=(r.phrase?`<section><h3 lang="ko">${esc(r.phrase.word)}</h3>${dentry({...r.phrase,parts:[]},false)}</section>`:'')+r.words.map(({w,hits})=>`<section><h3 lang="ko">${esc(w)}</h3>${hits.length?`${hits.length>1?'<p>This could be:</p>':''}${hits.map(h=>dentry(h,hits.length<3)).join('')}`:`<p>This word isn't in the dictionary yet. ${naver(w)}</p>`}</section>`).join('');
  $('dict').hidden=false;$('dictbody').scrollTop=0;document.body.classList.add('looking');
  // On a wide screen it sits over the picture, away from the text. On a phone, move the page so the word stays in sight.
  if(y){$('dict').classList.toggle('right',bub);const top=$('dict').getBoundingClientRect().top;if(innerWidth<=800&&y>top-24)scrollBy({top:y-top+60,behavior:'smooth'})}
  if(!P.looked){P.looked=1;save()}
}
function dhide(){if($('dict').hidden)return;$('dict').hidden=true;asking='';document.body.classList.remove('looking')}
// The text around a spot, without the pronunciation in English letters, and where the spot is in it.
function around(node,off){
  const root=node.parentElement?.closest('[lang=ko]')||node.parentElement;if(!root)return null;
  const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);let s='',at=-1,n;
  while(n=w.nextNode()){if(n.parentElement.closest('.rm'))continue;if(n===node)at=s.length+off;s+=n.data}
  return at<0?null:{s,at}}
const grow=(s,a,b)=>{while(a>0&&HAN.test(s[a-1]))a--;while(b<s.length&&HAN.test(s[b]))b++;return s.slice(a,b)};
function wordAt(x,y){
  const c=document.caretPositionFromPoint?.(x,y),r=!c&&document.caretRangeFromPoint?.(x,y),node=c?c.offsetNode:r?.startContainer,off=c?c.offset:r?.startOffset;
  if(node?.nodeType!==3||!node.parentElement.closest('#body,#bub'))return '';
  // The nearest letter can be far from the finger, so check that a Korean letter is really under it.
  const near=i=>{if(i<0||i>=node.length||!HAN.test(node.data[i]))return false;const g=document.createRange();g.setStart(node,i);g.setEnd(node,i+1);return[...g.getClientRects()].some(q=>x>q.left-4&&x<q.right+4&&y>q.top-4&&y<q.bottom+4)};
  const i=near(off)?off:near(off-1)?off-1:-1;if(i<0)return '';
  const a=around(node,i);return a?grow(a.s,a.at,a.at+1):''}
document.addEventListener('click',e=>{
  if(e.target.closest('#dict'))return;
  if(getSelection().toString().trim())return;
  const w=e.target.closest('button,a,input,textarea,select,summary,label')?'':wordAt(e.clientX,e.clientY);w?dshow(w,e.clientY,!!e.target.closest('#bub')):dhide()});
// Press and hold on a button.
let hold=0,from=null;const drop=()=>{clearTimeout(hold);hold=0};
document.addEventListener('pointerdown',e=>{drop();heldAt=0;if(e.button||!e.target.closest('#body button'))return;from=[e.clientX,e.clientY];hold=setTimeout(()=>{const w=wordAt(...from);if(w){heldAt=Date.now();dshow(w,from[1])}},450)});
document.addEventListener('pointermove',e=>{if(hold&&Math.hypot(e.clientX-from[0],e.clientY-from[1])>10)drop()});
for(const t of['pointerup','pointercancel'])document.addEventListener(t,drop);
document.addEventListener('click',e=>{if(heldAt&&e.target.closest('#body button')){e.stopPropagation();e.preventDefault()}heldAt=0},true);
document.addEventListener('contextmenu',e=>{if(e.target.closest('#body button')&&e.target.closest('button').querySelector('[lang=ko]'))e.preventDefault()});
document.addEventListener('selectionchange',()=>{clearTimeout(selT);selT=setTimeout(()=>{
  const g=getSelection(),t=g.toString();if(!g.rangeCount||!HAN.test(t)||t.length>120)return;const r=g.getRangeAt(0),a=r.startContainer,b=r.endContainer;
  if(!(a.nodeType===3?a.parentElement:a).closest?.('#body,#bub'))return;
  const y=r.getBoundingClientRect().bottom,bub=!!(a.nodeType===3?a.parentElement:a).closest('#bub');
  // Someone who selects half a word wants the whole word.
  if(a.nodeType===3&&b.nodeType===3){const x=around(a,r.startOffset),z=around(b,r.endOffset);if(x&&z&&x.s===z.s&&z.at>x.at)return dshow(grow(x.s,x.at,z.at),y,bub)}
  dshow(t.split('\n').filter(l=>HAN.test(l)).join(' '),y,bub)},350)});
addEventListener('keydown',e=>{if(e.key==='Escape')dhide()});
function dfound(){
  if(!dq.trim())return P.words.length?`<h3>Words you saved</h3>${P.words.map(w=>DICT.get(w)).filter(Boolean).map(e=>dentry({...e,parts:[]})).join('')}`:'<p>Words you save will wait for you here.</p>';
  const a=DICT.search(dq);return a.length?a.map(e=>dentry({parts:[],...e})).join(''):`<p>No match for that. ${naver(dq.trim())}</p>`}
const DICTPAGE=()=>`<h2>Dictionary</h2><p>Tap any Korean word in the app to see what it means and what its ending does. If the word is on a button, press and hold it. To look up a few words together, highlight them.</p><input id="dfind" type="search" value="${esc(dq)}" aria-label="Search in English or Korean" placeholder="Search in English or Korean"><div id="dhits">${dfound()}</div>`;
document.addEventListener('input',e=>{if(e.target.id==='dfind'){dq=e.target.value;$('dhits').innerHTML=dfound();sounds()}});
const DICTACT={dclose:()=>{getSelection().removeAllRanges();dhide()},dplay:v=>{hush();EXTRAACT.speak(v)},
  dsave:v=>{const e=DICT.get(v),on=P.words.includes(v);if(!e)return;P.words=on?P.words.filter(x=>x!==v):[v,...P.words];
    // A word from the word packs also comes up in Review.
    if(!on&&e.id&&!P.rev[e.id])REVIEW.learn(P,e.id,true,REVIEW.today());
    save();if(asking)dshow(asking);if($('dhits')){$('dhits').innerHTML=dfound();sounds()}}};
