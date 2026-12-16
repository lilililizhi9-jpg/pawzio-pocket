'use strict';
function satinFilm(){
 return `<div class="satin sequence">
 <div class="silk"><img src="assets/collection/satin.webp" loading="lazy" alt="${t('Matte black twin-dog clasp on a pink satin bow','粉缎蝴蝶结上的哑黑双犬心扣')}"><i></i><i></i><i></i></div>
 <div class="portrait"><img src="assets/collection/muse.webp" loading="lazy" alt="${t('Bichon Frise in the ballet dress','比熊穿着蝴蝶结芭蕾裙回眸')}">${wordmark()}</div>
 </div>`;
}
let clearBook;
function mountLookbook(){
 clearBook?.();
 const strip=document.querySelector('.strip');
 const windows=[...strip.querySelectorAll('.look-window')];
 const modes=[...document.querySelectorAll('.look-modes button')];
 const [prev,next]=document.querySelectorAll('.look-nav button');
 const counter=document.querySelector('.look-nav span');
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const stopEntrances=mountEntrances(reduced);
 const limit=()=>strip.scrollWidth-strip.clientWidth;
 const step=()=>strip.children[1].offsetLeft-strip.children[0].offsetLeft;
 function update(){
  const left=strip.scrollLeft;
  prev.disabled=left<=1;
  next.disabled=left>=limit()-1;
  const first=Math.max(0,Math.round(left/step()));
  const last=Math.min(windows.length,Math.round((left+strip.clientWidth-strip.children[0].offsetLeft)/step()));
  counter.textContent='0'+(first+1)+(last>first+1?'–0'+last:'')+' / 05';
 }
 function move(direction){
  strip.scrollBy({left:step()*direction,behavior:reduced.matches?'instant':'smooth'});
 }
 prev.onclick=()=>move(-1);next.onclick=()=>move(1);
 strip.addEventListener('scroll',update,{passive:true});
 const size=new ResizeObserver(update);size.observe(strip);
 function show(flat,one){
  windows.forEach((b,i)=>{
   if(one&&one!==b)return;
   b.style.setProperty('--delay',one?'0ms':Math.max(0,Math.round((b.parentElement.offsetLeft-strip.scrollLeft)/step()))*65+'ms');
   b.setAttribute('aria-pressed',flat);
  });
  modes.forEach((b,i)=>b.setAttribute('aria-pressed',windows.every(w=>w.ariaPressed===String(!!i))));
 }
 modes.forEach((b,i)=>b.onclick=()=>show(!!i));
 windows.forEach(b=>b.onclick=()=>show(b.ariaPressed!=='true',b));
 // Only horizontal mouse drags move this rail. Touch, wheels and the page stay native.
 let drag=null,ignore=false;
 strip.onpointerdown=e=>{
  ignore=false;
  if(e.pointerType==='mouse'&&e.button===0)drag={start:e.clientX,left:strip.scrollLeft};
 };
 strip.onpointermove=e=>{
  if(!drag||!e.buttons)return;
  const dx=e.clientX-drag.start;
  if(!ignore&&Math.abs(dx)<6)return;
  if(!ignore){strip.setPointerCapture(e.pointerId);strip.classList.add('dragging');ignore=true}
  strip.scrollLeft=drag.left-dx;
 };
 strip.onpointerup=strip.onpointercancel=strip.onlostpointercapture=()=>{drag=null;strip.classList.remove('dragging')};
 strip.addEventListener('click',e=>{if(ignore&&e.detail)e.stopPropagation()},true);
 const loops=document.querySelectorAll('.sequence');
 const io=new IntersectionObserver(entries=>{
  for(const entry of entries)entry.target.classList.toggle('onstage',entry.isIntersecting);
 });
 loops.forEach(panel=>io.observe(panel));
 document.querySelectorAll('.extras-grid img').forEach(img=>{
  const crop=document.createElement('div');crop.className='macro';img.before(crop);crop.append(img);
 });
 const shots=[...document.querySelectorAll('.home-shot>div:first-child')];
 let frame=0;
 function fadeShots(){
  frame=0;
  for(const shot of shots){
   const {top,height}=shot.getBoundingClientRect();
   const fraction=Math.min(1,Math.max(0,-top/Math.min(height,innerHeight)));
   shot.style.opacity=reduced.matches?1:1-fraction*fraction*(3-2*fraction);
  }
 }
 function scheduleFade(){if(!frame)frame=requestAnimationFrame(fadeShots)}
 window.addEventListener('scroll',scheduleFade,{passive:true});
 window.addEventListener('resize',scheduleFade);
 reduced.addEventListener('change',scheduleFade);
 fadeShots();
 clearBook=()=>{
  stopEntrances();size.disconnect();io.disconnect();
  window.removeEventListener('scroll',scheduleFade);
  window.removeEventListener('resize',scheduleFade);
  reduced.removeEventListener('change',scheduleFade);
  cancelAnimationFrame(frame);
 };
}

function homePortrait(plaid){
 const src='assets/collection/'+(plaid?'westie-home.png':'lounge.jpg');
 const alt=plaid?t('Westie in a tartan cape with a velvet bow','西高地穿着饰有丝绒蝴蝶结的格纹披肩'):t('Pomeranian resting in a colour-block jacket','穿着拼色夹克的博美趴在窝里');
 return `<div class="home-shot sequence ${plaid?'tartan':'lounge'}">
 <div><img src="${src}" width="1122" height="1402" loading="lazy" decoding="async" alt="${alt}"></div>
 ${plaid?`<div class="brand-lockup" role="img" aria-label="PAWZIO"><img src="assets/pocket/dogs-heart.png" alt="">${wordmark()}</div>`:''}
 </div>`;
}

let priceObserver;
function mountPrices(){
 priceObserver?.disconnect();
 const chart=document.querySelector('.prices');
 if(!chart || !window.IntersectionObserver || matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 const rows=Array.from(chart.children,row=>{
  const label=row.querySelector('[data-price]');
  const bar=row.querySelector('.track i');
  bar.style.transformOrigin='left';
  label.style.fontVariantNumeric='tabular-nums';
  label.setAttribute('aria-label',label.textContent);
  return {label,bar,value:Number(label.dataset.price)};
 });
 function paint(elapsed){
  rows.forEach(({label,bar,value},index)=>{
   const t=Math.max(0,Math.min(1,(elapsed-index*65)/760));
   const progress=1-(1-t)**3;
   bar.style.transform='scaleX('+progress+')';
   label.textContent=cash(Math.floor(value*progress));
  });
 }
 paint(0);
 priceObserver=new IntersectionObserver(entries=>{
  if(!entries.some(e=>e.intersectionRatio>=0.25))return;
  priceObserver.disconnect();
  const start=performance.now();
  function tick(now){
   if(!chart.isConnected)return;
   paint(now-start);
   if(now-start<760+65*(rows.length-1))requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
 },{threshold:0.25});
 priceObserver.observe(chart);
}

// Keep content visible without JS, during anchor jumps and in reduced-motion mode.
function mountEntrances(reduced){
 if(!Element.prototype.animate || !window.IntersectionObserver)return ()=>{};
 const active=new Set();
 const ease='cubic-bezier(.2,.72,.2,1)';
 function play(node,frames,duration,delay=0){
  const effect=node.animate(frames,{duration,delay,easing:ease,fill:'backwards'});
  active.add(effect);
  effect.oncancel=effect.onfinish=()=>active.delete(effect);
 }
 function lift(node,delay=0){
  play(node,[{opacity:0,translate:'0 14px'},{opacity:1,translate:'0 0'}],620,delay);
 }
 const observer=new IntersectionObserver(entries=>{
  for(const entry of entries){
   if(!entry.isIntersecting)continue;
   const node=entry.target;
   observer.unobserve(node);
   if(reduced.matches || entry.boundingClientRect.top<0)continue;
   if(node.matches('.opening,.prose,.facts')){
    [...node.children].forEach((part,i)=>lift(part,i*75));
   }else if(node.matches('.tabletop,.holiday-edition .back-sheet,.try-on,.brandFilm')){
    play(node,[{opacity:.28,clipPath:'inset(4% 1.5% 8%)'},{opacity:1,clipPath:'inset(0%)'}],900);
   }else lift(node);
  }
 },{rootMargin:'0px 0px -24px 0px'});
 document.querySelectorAll('.brandFilm,.statement,.opening,.prose,.facts,.comparison>div:first-child,.try-on,.holiday-edition .back-sheet,.tabletop,.extras-grid figcaption,.actionline').forEach(node=>observer.observe(node));
 function cancel(){for(const effect of active)effect.cancel();active.clear()}
 reduced.addEventListener('change',cancel);
 return ()=>{observer.disconnect();cancel();reduced.removeEventListener('change',cancel)};
}
