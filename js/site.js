'use strict';
const $=s=>document.querySelector(s);
let zh=read('language','en')==='zh';
const t=(en,cn)=>zh?cn:en;
const cash=x=>(x<0?'−':'')+t('CA$','')+Math.abs(x).toLocaleString('en-CA',{maximumFractionDigits:2})+t('',' 加元');
const route=()=>location.hash.slice(1).split('/')[0]||'case';
const link=(id,text,style='')=>'<a href="#'+id+'" class="'+style+'">'+text+'</a>';
// The wide PAWZIO wordmark is original vector lettering.
const wordmark=()=>`<svg class="masthead" viewBox="0 0 1137 100" preserveAspectRatio="none" aria-hidden="true" fill="currentColor" fill-rule="evenodd">
<path d="M0 3H111Q167 3 167 37Q167 71 111 71H48V97H0ZM48 25V49H102Q121 49 121 37Q121 25 102 25Z"/>
<path d="M141 97L218 3H285L365 97H311L297 79H207L193 97ZM225 57H279L252 22Z"/>
<path d="M315 3H366L404 73L444 3H500L541 73L579 3H628L569 97H511L472 30L433 97H374Z"/>
<path d="M635 3H833V23L716 74H836V97H631V76L750 25H635Z"/>
<path d="M852 3H902V97H852Z"/>
<path d="M917 50Q917 0 1027 0Q1137 0 1137 50Q1137 100 1027 100Q917 100 917 50ZM967 50Q967 77 1027 77Q1087 77 1087 50Q1087 23 1027 23Q967 23 967 50Z"/>
</svg>`;
const tags=()=>[['case',t('Home','首页')],['offer','Pocket'],['collection',t('Looks','成衣')],['market',t('Canada','加拿大')]];
const langBar=()=>`<div class="languages"><button data-lang="en" aria-pressed="${!zh}">EN</button><button data-lang="zh" aria-pressed="${zh}">中文</button></div>`;
function header(){
 document.body.className='caseView';
 document.documentElement.lang=zh?'zh-Hans':'en-CA';
 $('#skip').textContent=t('Skip to content','跳到正文');
 const items=tags();
 $('#top').innerHTML=`<a class="word" href="#case" aria-label="PAWZIO">${wordmark()}</a>
 <div class="bar"><nav id="nav" aria-label="${t('Main','主导航')}">${items.map(([id,text])=>link(id,text,route()===id?'active':'')).join('')}</nav>
 <div class="utilities">${link('author',t('Our story','品牌故事'),'authorLink')}${langBar()}</div></div>`;
 $('#end').innerHTML=`<div class="wrap"><div class="rail"><span class="logo">PAWZIO</span><div class="row">${items.map(([id,label])=>link(id,label)).join('')}</div></div>
 <div class="contactPair"><div>${t('Official email','官方邮箱')} <a href="mailto:PAWZIOPOCKET@163.com">PAWZIOPOCKET@163.com</a></div>
 <div>${t('Contact us','联系我们')} <a href="mailto:Sherryjing8888@163.com">Sherryjing8888@163.com</a></div></div>
 <p class="note">${t('This site showcases our collections. Please email us about Vancouver stock and custom orders.','本网站为品牌产品系列展示页，温哥华现货与定制咨询详情请邮件联系')}</p>
 <small class="copyright">© 2026 PAWZIO.</small></div>`;
}
function chapterToggle(){
 const panel=$('#toc');if(!panel)return;
 const so=!panel.hidden;panel.hidden=so;
 if(!so)panel.querySelector('a').focus({preventScroll:true});
 $('.chapBtn').setAttribute('aria-expanded',!so);
}
function liveNav(){
 const toc=$('#toc');if(!toc)return;
 $('.contents').classList.toggle('shown',window.scrollY>$('#top').offsetHeight);
 const preview=$('#offer .try-on');
 if(preview&&window.innerWidth<=610){
  const rect=preview.getBoundingClientRect();
  $('.contents').classList.toggle('over-pocket',rect.top<window.innerHeight&&rect.bottom>window.innerHeight-64);
 }
 const curr=[...document.querySelectorAll('main section[id]')].filter(s=>s.getBoundingClientRect().top<=150).pop()?.id||'case';
 for(const item of toc.querySelectorAll('a'))item.classList.toggle('selected',item.hash==='#'+curr);

 for(const item of document.querySelectorAll('#nav a'))item.classList.toggle('active',item.hash===(['offer','collection'].includes(curr)?'#'+curr:['case','overview'].includes(curr)?'#case':'#market'))
}

function refresh(jump=true){
  const expanded=jump?[]:[...document.querySelectorAll("main details")].map(d=>d.open);
  let k=route();
  if(k!=='case'&&!Object.hasOwn(chapterNames(),k)){k='case';history.replaceState(null,'','#case')}
  header();
  let screen=casePage();
  const restoreBack=!jump&&!!$('.pocket-focus.show-back');
  $('#content').innerHTML=screen;mountCharms();bindPocket(restoreBack);requestAnimationFrame(liveNav);
  mountLookbook();
  mountPrices();
  if(!jump)document.querySelectorAll('main details').forEach((d,i)=>d.open=!!expanded[i]);
  let dest=Object.hasOwn(chapterNames(),k)?document.getElementById(k):null;
  if(jump){$('#content').focus({preventScroll:true});if(dest)dest.scrollIntoView();else window.scrollTo(0,0)}
}
document.addEventListener('keydown',e=>{if(e.key==='Escape'){if($('#toc')&&!$('#toc').hidden){chapterToggle();$('.chapBtn').focus()}}});
document.addEventListener('click',e=>{
 if(!e.target.closest('.contents')&&$('#toc')&&!$('#toc').hidden)chapterToggle();
 const a=e.target.closest('a'),b=e.target.closest('button');

 if(a&&a.hash&&a.getAttribute('href').startsWith('#')&&!e.ctrlKey&&!e.metaKey){
  if(a.hash==='#content'){e.preventDefault();$('#content').focus();return}
  if(a.hash===location.hash){e.preventDefault();refresh()}return;
 }
 if(!b)return;
 if(b.dataset.lang){
   const same=zh===(b.dataset.lang==='zh'); if(same)return;
   const anchor=[...document.querySelectorAll('main section')].find(x=>x.getBoundingClientRect().bottom>135),y=anchor?.getBoundingClientRect().top;
   zh=!zh;save('language',b.dataset.lang);refresh(false);
   if(anchor?.id&&document.getElementById(anchor.id))window.scrollBy(0,document.getElementById(anchor.id).getBoundingClientRect().top-y);
   return
 }
 const act=b.dataset.do;
 if(act==='chapters'){chapterToggle();return}
 if(act==='flip')flipPocket();
 if(act==='shell'||act==='dog')selectPocket(act,b.value);
});
window.addEventListener('hashchange',()=>refresh());
window.addEventListener('pageshow',e=>{if(e.persisted)refresh(false)});
if('scrollRestoration' in history)history.scrollRestoration='manual';
window.addEventListener('scroll',liveNav,{passive:true});
refresh();
