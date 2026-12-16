'use strict';
// The order matches the five LCD frames in assets/pocket/looks.webp.
const breeds={maltese:['Maltese','马尔济斯'],pom:['Pomeranian','博美'],bichon:['Bichon Frise','比熊'],westie:['Westie','西高地'],schnauzer:['Schnauzer','雪纳瑞']};
const outfits={
 maltese:['Sweetheart cable knit','爱心绞花毛衣'],pom:['Dove windbreaker','雾灰拼色风衣'],
 bichon:['Ballet tutu','蝴蝶结芭蕾裙'],westie:['Burgundy tartan cape','酒红格纹斗篷'],
 schnauzer:['Pearl lace bridal gown','珍珠蕾丝高定婚纱']
};
const shells={pink:['Blush pink','樱花粉'],ivory:['Ivory','象牙白'],sky:['Sky blue','天空蓝']};
const dogs=Object.keys(breeds), colours=Object.keys(shells);
const pocketChoice={shell:'pink',dog:'maltese'};
const offsetDog=(dog,by)=>dogs[(dogs.indexOf(dog)+by+dogs.length)%dogs.length];
const petLabel=dog=>t(...breeds[dog])+' · '+t(...outfits[dog]);
const petArt=dog=>'<span aria-hidden="true" class="pet-frame pet-'+dogs.indexOf(dog)+'"></span>';
const petStrip=()=>[-1,0,1].map(i=>petArt(offsetDog(pocketChoice.dog,i))).join('');


function pocketImage(){
 const {shell,dog}=pocketChoice;
 // A single decoded sheet keeps all three colourways available on first display.
 const art='<span class="shell-photo" data-shell="'+shell+'" aria-hidden="true"><img alt="" draggable="false" src="assets/pocket/shells.webp"></span>';
 return '<div class="pocket-photo">'+art+
   '<button type="button" class="lcd" aria-label="'+t('Next dog','下一只')+'"><span class="lcd-strip">'+petStrip()+'</span></button></div>';
}
function backSheet(cutout=false){
 const source=cutout?'assets/collection/pocket-trio.png':MEDIA.back;
 const label=t('Pocket backs in blush pink, ivory and sky blue with the twin-dog heart','樱花粉、象牙白、天空蓝机身背面的双犬爱心印花');
 return '<span class="back-sheet"><img src="'+source+'" alt="'+label+'" width="2172" height="724" draggable="false"><img class="clear-rim" src="'+source+'" alt="" aria-hidden="true" draggable="false"><span class="heart-print"></span><span class="heart-print"></span><span class="heart-print"></span></span>';
}
function flipPocket(){
 const stage=$('.pocket-focus');
 const on=stage.classList.toggle('show-back');
 stage.querySelector('.pocket-photo').inert=on;
 stage.querySelector('.reverse').setAttribute('aria-hidden',String(!on));
 stage.querySelector('.flip-label').textContent=on?t('View front','查看正面'):t('View back','查看背面');
}

function wardrobeView(){
 const {shell,dog}=pocketChoice;
 const panel=`<div class="pocket-focus">${pocketImage()}
  <span class="reverse" aria-hidden="true" data-shell="${shell}">${backSheet()}</span>
  <button type="button" class="flip-view" data-do="flip"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M7 8c-3 1-5 2-5 4s4 4 10 4 10-2 10-4-2-3-5-4"/></svg><span class="flip-label">${t('View back','查看背面')}</span></button>
 </div>`;
 return `<div class="pocket-display try-on" role="group" aria-label="PAWZIO Pocket">
  ${panel}
  <div class="pet-chooser">
    <div aria-live="polite" aria-atomic="true"><strong class="pet-name">${t(...breeds[dog])}</strong><span class="pet-garment">${t(...outfits[dog])}</span></div>
    <div class="pet-thumbs" role="group" aria-label="${t('Digital companion','数字宠物角色')}">
    ${dogs.map(d=>'<button type="button" data-do="dog" value="'+d+'" title="'+petLabel(d)+'" aria-label="'+petLabel(d)+'" aria-pressed="'+(d===dog)+'">'+petArt(d)+'</button>').join('')}
    </div>
  </div>
  <div class="shell-chooser">
   <div class="shell-label">${t('Colour','机身颜色')} · <span aria-live="polite">${t(...shells[shell])}</span></div>
   <div class="shell-picks" role="group" aria-label="${t('Device colour','设备颜色')}">
   ${colours.map(s=>'<button type="button" data-do="shell" value="'+s+'" title="'+t(...shells[s])+'" aria-label="'+t(...shells[s])+'" aria-pressed="'+(s===shell)+'"></button>').join('')}
   </div>
  </div>
 </div>`;
}
function selectPocket(key,value,drag=0){
 const display=$('.pocket-display');
 if(!display)return;
 const old=pocketChoice[key];
 if(!Object.hasOwn(key==='dog'?breeds:shells,value))return;
 pocketChoice[key]=value;
 for(const el of document.querySelectorAll('[data-do="'+key+'"]'))el.setAttribute('aria-pressed',String(el.value===value));
 if(key==='shell'){
  display.querySelector('.shell-photo').dataset.shell=value;
  display.querySelector('.reverse').dataset.shell=value;
  const label=display.querySelector('.shell-label span');
  if(label)label.textContent=t(...shells[value]);
  return;
 }
 if(display.querySelector('.show-back'))flipPocket();
 const strip=display.querySelector('.lcd-strip');
 const delta=(dogs.indexOf(value)-dogs.indexOf(old)+dogs.length)%dogs.length;
 const step=delta===0?0:(delta>dogs.length/2?-1:1);
 strip.innerHTML=petStrip();
 // Keep the previous dog beside the new one, including non-adjacent thumbnail jumps.
 if(step)strip.children[1-step].className='pet-frame pet-'+dogs.indexOf(old);
 strip.style.transform='';
 strip.getAnimations().forEach(a=>a.cancel());
 const start=100*step+drag;
 if(start&&!matchMedia('(prefers-reduced-motion: reduce)').matches)
  strip.animate([{transform:'translateX('+start+'%)'},{transform:'translateX(0)'}],{duration:235,easing:'cubic-bezier(.2,.7,.25,1)'});
 const caption=display.querySelector('.pet-caption');
 if(caption)caption.textContent=petLabel(value);
 else{
  display.querySelector('.pet-name').textContent=t(...breeds[value]);
  display.querySelector('.pet-garment').textContent=t(...outfits[value]);
 }
}
function bindPocket(restoreBack=false){
 const lcd=$('button.lcd');
 if(!lcd)return;
 if(restoreBack)flipPocket();
 const strip=lcd.querySelector('.lcd-strip');
 let pointer=null, originX,originY,offset,moved;
 const change=step=>selectPocket('dog',offsetDog(pocketChoice.dog,step));
 lcd.addEventListener('pointerdown',e=>{
  if(pointer!==null||e.button!==0||!e.isPrimary)return;
  pointer=e.pointerId; originX=e.clientX;originY=e.clientY;offset=0;moved=false;
  strip.getAnimations().forEach(a=>a.cancel());
  strip.innerHTML=petStrip();
  lcd.setPointerCapture(pointer);
 });
 function drag(e){
  if(pointer!==e.pointerId)return;
  const dx=e.clientX-originX,dy=e.clientY-originY;
  if(Math.abs(dx)>4||Math.abs(dy)>4)moved=true;
  if(!moved)return;
  offset=Math.abs(dx)>=Math.abs(dy)?Math.max(-100,Math.min(100,100*dx/lcd.offsetWidth)):0;
  strip.style.transform='translateX('+offset+'%)';
 }
 lcd.addEventListener('pointermove',drag);
 function finish(e){
  if(e.pointerId!==pointer)return;
  const cancelled=e.type!=='pointerup';
  if(!cancelled)drag(e);
  pointer=null;
  const step=cancelled?0:!moved?1:Math.abs(offset)>=17?-Math.sign(offset):0;
  selectPocket('dog',offsetDog(pocketChoice.dog,step),offset);
 }
 for(const type of ['pointerup','pointercancel','lostpointercapture'])lcd.addEventListener(type,finish);
 lcd.addEventListener('click',e=>{if(e.detail===0)change(1)});
 lcd.addEventListener('keydown',e=>{
  if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();change(e.key==='ArrowRight'?1:-1)}
 });
}

