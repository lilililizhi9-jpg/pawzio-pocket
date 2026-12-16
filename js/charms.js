'use strict';

// Distances are in hundredths of the hero panel's width. The pair of sparkles
// follows its planet, while nearby objects travel farther than distant ones.
const ornaments = [
  // class, artwork, horizontal travel, vertical travel, curvature, lag (s), scroll, spin (deg)
  ['sweet',  'heart.webp',  1.15, .55,   .66, .115,  1.2,  9],
  ['shine',  'flash.webp',  1.55, .81,  -.56, .139,  1.4, -7],
  ['stellar','star.webp',   2.45, .93,  1.12, .164, -4.0, 15],
  ['pocket', 'keyring.svg', 1.75, .43,  -.94, .128, -3.1,  7],
  ['ring',   'saturn.webp', 1.82, .56,   .83, .154,  4.1, -8],
  ['spark',  'flash.webp',  2.18, .77,   .78, .174,  4.3, 10],
  ['tiny',   'flash.webp',  1.96, .72,   .71, .192,  4.2,  8],
  ['spot',   'spot.svg',    2.56, .88, -1.06, .105, -2.7,-14]
];
function charmScene(){
 const parts=ornaments.map(([name,file],i)=>
  '<span class="charm '+name+'" style="--delay:-'+(i*.83).toFixed(2)+'s"><img src="assets/charms/'+file+'" alt="" draggable="false"></span>');
 return '<div class="charms" aria-hidden="true">'+parts.join('')+'</div>';
}

let unmountCharms;
function mountCharms(){
 unmountCharms?.();
 const scene=document.querySelector('.charms');
 if(!scene)return;
 const hero=scene.parentElement;
 const heading=hero.querySelector('h1');
 const motion=matchMedia('(prefers-reduced-motion: reduce)');
 const parts=ornaments.map(([name,file,dx,dy,bend,lag,scroll,spin])=>({
  node:scene.querySelector('.'+name),dx,dy,bend,lag,scroll,spin,x:0,y:0
 }));
 const clamp=n=>Math.min(1,Math.max(-1,n));
 let bounds,frame=0,last=0,mouseX=0,mouseY=0,scroll=0,compact=false;

 // Attach the heart to a short line of type. Leave the line breaks untouched.
 function placeHeart(){
  const range=document.createRange();
  range.selectNodeContents(heading);
  const rows=[];
  for(const rect of range.getClientRects()){
   if(!rect.width)continue;
   const middle=(rect.top+rect.bottom)/2;
   let line=rows.find(item=>Math.abs(item.mid-middle)<rect.height*.5);
   if(!line)rows.push(line={mid:middle,right:0});
   line.right=Math.max(line.right,rect.right);
  }
  const limits=compact? .20:.15;
  const line=rows.find((item,i)=>i>0 && item.right<bounds.right-bounds.width*limits)
    ||rows.find(item=>item.right<bounds.right-bounds.width*limits);
  if(!line){scene.classList.remove('inset-heart');return}
  const x=(line.right-bounds.left)/bounds.width;
  scene.style.setProperty('--heart-x',100*Math.min(compact?.884:.94,x+(1-x)*.59)+'%');
  scene.style.setProperty('--heart-y',(line.mid-bounds.top)+'px');
  scene.classList.add('inset-heart');
 }
 function draw(now){
  frame=0;
  const dt=last?Math.min(.064,(now-last)/1000):1/60;
  let moving=false;
  for(const p of parts){
   // Time-based easing gives the same response on 60 and 120 Hz screens.
   const fraction=motion.matches?1:1-Math.exp(-dt/p.lag);
   p.x+=(mouseX-p.x)*fraction;
   p.y+=(mouseY-p.y)*fraction;
   const settled=Math.abs(mouseX-p.x)+Math.abs(mouseY-p.y)<.001;
   if(settled){p.x=mouseX;p.y=mouseY}else moving=true;
   // Bow the path in both axes. Use smoothed coordinates to avoid jumps on abrupt turns.
   const x=p.dx*p.x+p.bend*(p.y*p.y*.65);
   const y=p.dy*p.y+p.bend*(p.x*p.x*.69);
   const travel=compact?.65:1;
   const tilt=(.78*p.x-.24*p.y+scroll)*p.spin;
   p.node.style.transform='translate3d(calc(-50% + '+((x+p.scroll*scroll)*travel).toFixed(3)+'vw),calc(-50% + '+((y+p.bend*scroll*.44)*travel).toFixed(3)+'vw),0) rotate(calc(var(--tilt,0deg) + '+tilt.toFixed(2)+'deg))';
  }
  last=moving?now:0;
  if(moving)frame=requestAnimationFrame(draw);
 }
 function queue(){if(!frame)frame=requestAnimationFrame(draw)}
 function measure(){
  bounds=hero.getBoundingClientRect();
  // The header and hero reflow independently as the language or viewport changes.
  document.body.style.setProperty('--pearl-height',Math.round(bounds.bottom+scrollY)+'px');
  compact=bounds.width<=680;
  placeHeart();
  updateScroll();
 }
 function release(){mouseX=mouseY=0;queue()}
 function follow(event){
  if(motion.matches||event.pointerType==='touch')return;
  const h=bounds.bottom;
  if(event.clientY>h||h<=0){
   if(mouseX||mouseY)release();
   return;
  }
  mouseX=clamp(2*(event.clientX-bounds.left)/bounds.width-1);
  mouseY=clamp(2*(event.clientY-bounds.top)/bounds.height-1);
  queue();
 }
 const panel=document.querySelector('.brandFilm'), film=panel.querySelector('video');
 film.muted=true;
 const visible=new IntersectionObserver(([entry])=>{
  if(entry.isIntersecting)film.play().catch(()=>{});
  else film.pause();
 },{rootMargin:"320px 0px"});
 visible.observe(panel);
 function updateScroll(){
  const fade=Math.min(1,Math.max(0,scrollY/150));
  document.body.style.setProperty('--wash',1-(1-fade)**2);
  panel.style.setProperty('--spread',motion.matches?1:1-.06*(1-Math.min(1,Math.max(0,scrollY/Math.min(430,innerHeight*.55))))**2);
  bounds=hero.getBoundingClientRect();
  const amount=motion.matches?0:Math.min(1,scrollY/Math.max(1,scrollY+bounds.bottom));
  if(amount!==scroll){scroll=amount;queue()}
  if(bounds.bottom<=0 && (mouseX||mouseY))release();
 }
 function preference(){release();updateScroll()}
 const observer=new ResizeObserver(measure);
 observer.observe(document.getElementById('top'));
 observer.observe(hero);
 observer.observe(heading);
 document.fonts?.addEventListener('loadingdone',measure);
 window.addEventListener('pointermove',follow,{passive:true});
 document.documentElement.addEventListener('pointerleave',release);
 window.addEventListener('blur',release);
 window.addEventListener('scroll',updateScroll,{passive:true});
 motion.addEventListener('change',preference);
 measure();
 queue();
 unmountCharms=()=>{
  visible.disconnect();film.pause();document.body.style.removeProperty('--wash');
  observer.disconnect();
  document.body.style.removeProperty('--pearl-height');
  document.fonts?.removeEventListener('loadingdone',measure);
  window.removeEventListener('pointermove',follow);
  document.documentElement.removeEventListener('pointerleave',release);
  window.removeEventListener('blur',release);
  window.removeEventListener('scroll',updateScroll);
  motion.removeEventListener('change',preference);
  cancelAnimationFrame(frame);
 };
}
