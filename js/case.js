'use strict';
const evidence={
 pets:['CAHI · 2024','https://cahi-icsa.ca/canadian-pet-population-survey-highlights-the-importance-of-access-to-veterinary-care'],
 digital:['Bandai · 2025','https://www.bandai.co.jp/press/2025/250828.php'],
 demo:['Statistics Canada · 2021','https://www150.statcan.gc.ca/n1/daily-quotidien/220817/g-a007-eng.htm'],
 hardware:['Hobby Bee','https://hobby-bee.com/collections/all-in-stock/products/tamagotchi-paradise-white-glacier-digital-pet'],
 knit:['Canada Pooch','https://ca.canadapooch.com/collections/dog-sweaters-hoodies'],
 atelier:['Furbaby Couture','https://furbabycouture.com/en-ca/collections/dresses'],
 hurtta:['Hurtta','https://www.homesalive.ca/brands/hurtta/dog-coats.html'],
};
function ref(k,text){const [name,url]=evidence[k];return '<a target="_blank" rel="noopener noreferrer" class="link" href="'+url+'">'+(text||name)+'</a>'}
function fold(title,html,open=false){return '<details '+(open?'open':'')+'><summary>'+title+'</summary><div>'+html+'</div></details>'}
function matrix(head,rows){
 return '<table class="matrix"><thead><tr>'+head.map(h=>'<th scope="col">'+h+'</th>').join('')+'</tr></thead><tbody>'+rows.map(r=>'<tr><th scope="row">'+r[0]+'</th>'+r.slice(1).map((cell,i)=>'<td data-label="'+head[i+1]+'">'+cell+'</td>').join('')+'</tr>').join('')+'</tbody></table>';
}
const chapterNames=()=>({
 overview:t('Meet Pocket','认识 Pocket'),offer:t('The wardrobe','数字衣柜'),collection:t('Collection','成衣系列'),market:t('Canada','加拿大'),entry:t('Vancouver','温哥华'),
 ops:t('Delivery & exchanges','配送与换货'),acquire:t('Holiday edit','节日系列'),author:t('Founder','品牌创始人')
});
function section(id,heading,body){
 return `<section class="chapter" id="${id}"><div class="opening"><h2>${chapterNames()[id]}</h2><p>${heading}</p></div><div class="sectionbody">${body}</div></section>`
}
function line(name,content){return '<div class="prose"><h3>'+name+'</h3><div>'+content+'</div></div>'}
function facts(list){return '<div class="facts">'+list.map(([val,des,src])=>'<div><strong>'+val+'</strong><p>'+des+'</p>'+(src?'<small>'+ref(src)+'</small>':'')+'</div>').join('')+'</div>'}
function casePage(){
 return `<section class="hero"><p>PAWZIO Pocket</p><h1>${t('With PAWZIO Pocket, your digital pet and your dog can wear matching outfits.','PAWZIO Pocket，让电子宠物和你的小狗穿上同款。')}</h1>${charmScene()}</section>
 <div class="contents"><div id="toc" hidden>${link('case',t('Home','首页'))}${Object.entries(chapterNames()).map(a=>link(...a)).join('')}${langBar()}</div>
 <button class="chapBtn" data-do="chapters" aria-expanded="false" aria-controls="toc">${t('Explore','探索')}</button></div>
 <div class="brandFilm"><video autoplay muted playsinline loop preload="auto" poster="assets/cover.jpg" src="assets/film24.mp4?v=tulle2" aria-label="PAWZIO Vancouver"></video></div>
 <div class="folio">${overviewPage()+offerPage()+collectionPage()+marketPage()+homePortrait(false)+entryPage()+opsPage()+homePortrait(true)+campaignPage()+reflection()}</div>`;
}
function overviewPage(){
 return `<section id="overview" class="chapter overview"><p class="statement">${t('Get your very own PAWZIO and set off on an adventure with five little dogs.<br>Every PAWZIO dog outfit comes with a code. Enter it on your Pocket to unlock the same look for your dog on screen.','获取专属于你的PAWZIO，开启和五位小狗相伴的旅程。<br>每件PAWZIO宠物服装都附有兑换码，输入Pocket，让屏幕里的小狗也能穿上同款。')}</p>
 ${line('Pocket',`<dl class="identity">${[
 [t('Colours','外壳颜色'),colours.map(s=>t(...shells[s])).join(' · ')],
 [t('Companions','宠物角色'),dogs.map(d=>t(...breeds[d])).join(' · ')],
 [t('Dog sizes','服装尺码'),'XS · S · M · L'],
 [t('Available in','销售地区'),t('Canada','加拿大')]
 ].map(([k,v])=>'<div><dt>'+k+'</dt><dd>'+v+'</dd></div>').join('')}</dl>`)}
 </section>`
}
function offerPage(){return section('offer',t('Every PAWZIO outfit comes with a matching digital look.<br>Choose a Y2K-inspired brushed metal finish for your Pocket.','每件实体的 PAWZIO 宠物服装，都会出现在数字衣柜里。<br>定制Pocket，Y2K磨砂金属风格。'),`
 ${wardrobeView()}
 <div class="pocketSpecs">${[
 [t('Construction','外观工艺'),t('Two clear polycarbonate layers with a concealed snap-on back.','双层透明 PC 包覆，一体化暗扣背盖设计。')],
 [t('Offline play','离线运行'),t('Three physical buttons, no internet required. A little Y2K companion in your palm.','实体三键交互，无需联网，回归纯粹的 Y2K 掌上陪伴。')],
 [t('Digital wardrobe','数字衣橱'),t('Enter the code included with your garment to unlock the matching look on your device.','输入实衣专属兑换码，即可本地解锁电子衣橱。')]
 ].map(([title,body],i)=>`<div><small>0${i+1}</small><h3>${title}</h3><p>${body}</p></div>`).join('')}</div>
 ${fold(t('Product specifications','产品规格'),`<dl class="deviceSpecs">${[
  [t('Battery','电池类型'),t('Built-in rechargeable lithium-ion battery','内置可充电锂离子电池')],
  [t('Charging port','充电接口'),'USB-C'],
  [t('Estimated battery life','设计续航'),t('About 7 days per charge with 15 minutes of play a day','每天互动 15 分钟，充满电约可使用 7 天')],
  [t('Display','屏幕背光'),t('Colour LCD with three brightness settings','彩色液晶屏，背光亮度三档可调')],
  [t('Warranty','保修期限'),t('12 months from the date of delivery','自签收之日起 12 个月')]
 ].map(([label,value])=>'<dt>'+label+'</dt><dd>'+value+'</dd>').join('')}</dl>`)}
 `)}
function lookPhoto(id,interactive=false){
 const dog={knit:'maltese',stripe:'pom',ballet:'bichon',cape:'westie',bridal:'schnauzer'}[id];
 if(!interactive)return `<img class="look-photo" loading="lazy" width="1536" height="1024" src="${MEDIA[id]}" alt="${t(...CATALOG[id].name)} · ${t(...breeds[dog])}">`;
 return `<button type="button" class="look-window" aria-pressed="false" aria-label="${t('Show garment','查看平铺图')} · ${t(...CATALOG[id].name)}"><img draggable="false" loading="lazy" width="1536" height="1024" src="${MEDIA[id]}" alt="${t(...CATALOG[id].name)} · ${t(...breeds[dog])}"></button>`;
}
function garmentCare(id){
 const [fabric,care]={
  knit:[
   t('Wool and acrylic blend.','羊毛与腈纶混纺。'),
   t('Hand wash in cold water. Gently reshape and lay flat to dry.','冷水轻柔手洗，整理衣形后平铺晾干，避免悬挂拉长。')],
  stripe:[
   t('Nylon shell with polyester shoulder panels.','衣身采用锦纶，肩部拼接聚酯纤维。'),
   t('Fasten the snaps. Blot marks with a damp cloth and air dry in the shade.','扣好按扣，用柔软的湿布轻按污渍，置于阴凉处晾干。')],
  ballet:[
   t('Polyester and elastane velvet bodice with nylon tulle sleeves and skirt.','上身为聚酯纤维与氨纶混纺丝绒，泡泡袖和裙摆采用锦纶薄纱。'),
   t('Hand wash separately in cold water. Smooth each layer of tulle and air dry away from direct sunlight.','冷水单独手洗，逐层理顺裙摆后阴干，避免勾丝。')],
  cape:[
   t('Wool and polyester tartan with a polyester fleece collar and satin lining.','格纹衣身为羊毛与聚酯纤维混纺，仿羊羔绒领和缎面里料均为聚酯纤维。'),
   t('Blot marks with a damp cloth. Lay flat to dry and keep the iron away from the collar and bow.','用湿布轻按污渍，平铺晾干。绒领和蝴蝶结请勿熨烫。')],
  bridal:[
   t('Embroidered nylon tulle with a polyester satin collar.','裙身采用锦纶刺绣网纱，翻领采用聚酯纤维缎面。'),
   t('Spot clean with a soft cloth, avoiding the pearls. Store flat and separately to protect the embroidery.','用软布局部轻拭，避开珠饰。单独平放收纳，避免刺绣勾丝。')]
 }[id];
 return fold(t('Fabric & care','面料与护理'),`<dl class="garmentInfo"><dt>${t('Composition','面料成分')}</dt><dd>${fabric}</dd><dt>${t('Care','洗护建议')}</dt><dd>${care}</dd></dl>`);
}
function collectionPage(){return section('collection',t('Essentials lookbook','基础款展示'),`
 <div class="look-tools">
 <div class="look-modes"><button aria-pressed="true">${t('On dogs','上身')}</button><button aria-pressed="false">${t('Flat lays','平铺')}</button></div>
 <div class="look-nav"><button aria-label="${t('Previous look','上一款')}">‹</button><span>01 / 05</span><button aria-label="${t('Next look','下一款')}">›</button></div></div>
 <div class="lookbook strip" role="group" aria-label="${t('Five looks','五款成衣')}">${[
 ['knit','Maltese','马尔济斯','Cream cables frame an embroidered heart on the back.','两道奶油白绞花之间，绣着一颗莓红色的心。'],
 ['stripe','Pomeranian','博美','A charcoal heart sits just below the angled collar.','斜襟下方的炭灰色心形印花，呼应肩部拼色。'],
 ['ballet','Bichon Frise','比熊','Black ribbon traces both layers of pink tulle. The twin-dog heart sits at the centre of the satin bow.','黑色滚边勾勒出两层粉纱，双犬爱心缀在腰后缎带结中央。'],
 ['cape','Westie','西高地','A heart-shaped clasp fastens the velvet bow.','黑色蝴蝶结中央的心形搭扣，呼应披肩的酒红格纹。'],
 ['bridal','Miniature Schnauzer','雪纳瑞','Two strands of pearls meet at a silver heart clasp on the embroidered lace capelet.','双排珍珠沿刺绣蕾丝披肩垂落，在胸前的银色爱心扣相接。']
 ].map(([id,en,cn,a,b])=>`<figure>${lookPhoto(id,true)}<figcaption><h4>${t(...CATALOG[id].name)}<span>${t('CA$'+CATALOG[id].price,CATALOG[id].price+' 加元')}</span></h4><p>${t(en,cn)} · ${t(a,b)}</p>${garmentCare(id)}</figcaption></figure>`).join('')}</div>
 ${satinFilm()}
 <div class="opening extras"><h2>${t('Collection','成衣系列')}</h2><p>${t('Extras lookbook','选配款展示')}</p></div>
 <div class="lookbook extras-grid">${[
 ['couture',189,'Couture','高定服装','Burgundy velvet cape','酒红丝绒披风'],
 ['collar',79,'Dog accessories','宠物配饰','Powder blue leather collar','雾蓝皮革项圈'],
 ['bag',149,'For you','主人配件','Powder blue mini tote','雾蓝小方包']
 ].map(([file,price,en,cn,a,b])=>`<figure><img loading="lazy" width="1024" height="1024" src="assets/collection/${file}.webp" alt="${t(a,b)}"><figcaption><h4>${t(en,cn)}<span>${t('CA$'+price,price+' 加元')}</span></h4><p>${t(a,b)}</p></figcaption></figure>`).join('')}</div>
 <div class="fitGuide"><h3>${t('Size guide','尺码参考')}</h3>
 ${matrix([t('Size','尺码'),t('Chest (cm)','胸围 (cm)'),t('Back (cm)','背长 (cm)'),t('Weight (kg)','参考体重 (kg)'),t('Breed examples','参考犬种')],[
 ['XS','28–32','19–22','1.5–2.5',t('Maltese','马尔济斯')],
 ['S','33–37','23–26','2.5–4',t('Pomeranian','博美')],
 ['M','38–44','27–31','4–6',t('Bichon Frise','比熊')],
 ['L','45–52','32–37','6–9',t('Westie / Miniature Schnauzer','西高地 / 雪纳瑞')]
 ])}<p class="note">${t('These estimates are for reference. Please measure your dog’s chest and back length. A 2–3 cm variation is normal for manual measurements.','以上为估算参考，请测量爱犬胸围与背长。手工测量，误差2-3cm内属于正常范围。')}</p></div>`)}
function marketPage(){return section('market',t('PAWZIO is launching in Vancouver so more Canadians can take a Pocket pup wherever they go.','PAWZIO 自温哥华首发，让 Pocket 小狗陪在更多人身边。'),`
 ${facts([
 ['01　Starter Set',t('Start with your first matching look.','从第一套同款穿搭开始。')],
 ['02　Personalise',t('Choose more looks for your dog.','为你的小狗挑选更多造型。')]
 ])}
 <div class="comparison"><div><h3>${t('Pocket Starter Set','Pocket 入门套装')}</h3><p>${t('Choose a Pocket and one Essentials outfit. The matching digital look is included. Save an extra CA$20 on the regular CA$139 set price.','入门套装包含 Pocket、基础成衣及同款数字造型。套装原价 139 加元，现额外优惠 20 加元。')}</p></div>
 <div class="stack prices">${[[t('Pocket on its own','Pocket 单品'),CATALOG.device.price],[t('Starter Set','入门套装'),CATALOG.set.price],[t('Pocket and outfit separately','挂件与基础成衣单价合计'),CATALOG.device.price+CATALOG.knit.price]].map(([label,v])=>`<div><div class="rail"><span>${label}</span><b data-price="${v}">${cash(v)}</b></div><div class="track"><i style="width:${100*v/(CATALOG.device.price+CATALOG.knit.price)}%"></i></div></div>`).join('')}</div></div>
`)}
function entryPage(){return section('entry',t('Vancouver launch · English and Chinese service','温哥华首发 · 中英双语服务'),`
 ${line(t('First stop','首站'),t('Vancouver is PAWZIO’s first stop in Canada. You can browse our collections in English or Chinese. All prices are in Canadian dollars.','温哥华是 PAWZIO 的加拿大首站。PAWZIO 官网提供中英双语系列介绍，销售价格以加元为单位。'))}
 ${line(t('Customize your Pocket','Pocket 定制服务'),t('Choose your favourite Pocket colour and digital outfit collection, then adopt a virtual pup. When your parcel arrives, enter the code included with each outfit to unlock it in your pup’s digital wardrobe.','选择心仪的Pocket色系与数字穿搭系列，领养一只电子小狗。到货后，激活随服装附赠的兑换码，开启 PAWZIO Pocket 小狗的数字衣柜。'))}
 ${fold(t('Wardrobe codes','衣柜兑换码'),t('Keep the card that comes with each garment. Enter the code on Pocket to add the matching outfit.','每件宠物服装都附带一张兑换卡。在 Pocket 上输入卡片上的兑换码即可解锁同款。'))}
 ${fold(t('A little tail wag','小狗的私藏搭配'),t('Dress your pup in the same outfit three times and a tiny paw print appears in your Pocket digital wardrobe. Next time your pup wears it, you’ll get a little tail wag.','同一套衣服穿满三次，Pocket数字衣柜里就会悄悄多一枚狗狗小爪印。下次换上这件衣服的时候，小狗会先摇摇尾巴。'))}
`)}
function opsPage(){return section('ops',t('Your Pocket and sweater arrive together. Need a different size? Contact us with your order number within 15 days of delivery. Please keep the garment unworn with the tags attached.','挂件和针织衫一起到家。尺码不合，可在签收后 15 天内凭订单号申请换码。请保持服装未穿着、吊牌完好。'),`
 ${line(t('Direct shipping from China','中国直邮加拿大'),t(`Choose from the full collection. Standard delivery takes an estimated 8–14 business days. Shipping is CA$9 or free on orders of ${cash(FREE_STANDARD_FROM)} or more. Express delivery is CA$18 and takes an estimated 4–7 business days.`,`全系列均可选购。标准配送预计 8 至 14 个工作日送达，运费 9 加元，满 ${FREE_STANDARD_FROM} 加元免标准运费。加急配送 18 加元，预计 4 至 7 个工作日送达。`))}
 ${line(t('Shipping from Canada','加拿大本地仓配送'),t('In-stock styles ship from our Canadian warehouse and typically arrive in 2–5 business days. Shipping is CA$12 per order. Holiday orders of CA$150 or more ship free.','本地仓现货款预计 2 至 5 个工作日送达，每单运费 12 加元。节日期间满 150 加元免邮。'))}
 ${line(t('How delivery works','配送流程'),`<ol class="flow">${[
 [t('01 Packing','01 合包'),t('Pocket, garment and wardrobe card.','挂件、服装、兑换卡一同装箱。')],
 [t('02 Dispatch','02 发运'),t('Your parcel leaves the selected warehouse.','由所选仓库发货。')],
 [t('03 Customs','03 清关'),t('Only orders shipped from China go through customs.','仅中国直邮订单需办理入境手续。')],
 [t('04 Delivery','04 派送'),t('Local delivery to your door.','当地承运商配送到家。')]
 ].map(([h,d])=>'<li><h4>'+h+'</h4>'+d+'</li>').join('')}</ol>`)}
 ${fold(t('Electronic product support','电子产品售后'),t('For help with the Pocket screen, buttons or wardrobe codes, email ','如遇 Pocket 屏幕显示异常、按键失灵或兑换码无法使用，请发邮件至 ')+
  '<a class="link" href="mailto:pawzio.studio@proton.me">pawzio.studio@proton.me</a>'+
  t(' with your order number and a description of the issue. Photos or a short video are welcome. Please keep your Pocket and code card and wait for our reply before sending anything back.','，注明订单号和问题详情，可附照片或短视频。请保留设备和兑换卡，待收到回复后再安排寄回。'))}
`)}
function campaignPage(){return section('acquire',t('One wardrobe. Two worlds.','一个衣柜，两个世界。')+'<br><small>'+t('For a holiday surprise in Canada, PAWZIO Pocket includes a code for limited-edition digital accessories.','我们希望提供惊喜的节日体验，在加拿大过节期间，PAWZIO Pocket附赠限定款数字配饰兑换码。')+'</small>',`
 ${line(t('Holiday gifts','节日礼物'),'')}
 <div class="holiday-edition">
  <ul class="digital-gifts" style="--count:${holidayAccessories.length}" aria-label="${t('Digital accessories','数字配饰')}">
   ${holidayAccessories.map(([en,cn,source,y,size,variant=""],slot)=>
    `<li style="--slot:${slot}" aria-label="${t(en,cn)}">${typeof source==="string" ? `<img class="gift-sprite" src="${source}" alt="">` : `<span class="gift-sprite ${variant}" style="background-size:${1774/size*100}% auto;background-position:${100*(source-size/2)/(1774-size)}% ${100*(y-size/2)/(887-size)}%"></span>`}</li>`).join('')}
   <li class="glint" aria-hidden="true" style="--slot:1.5"></li>
   <li class="glint" aria-hidden="true" style="--slot:3.5"></li>
   <li class="glint" aria-hidden="true" style="--slot:5.5"></li>
   <li class="glint" aria-hidden="true" style="--slot:7.5"></li>
  </ul>
  ${backSheet(true)}
 </div>
 ${line(t('Holiday offers','节日优惠'),matrix([t('Holiday','节日'),t('Offer','优惠')],[
 [t('Canada Day','加拿大国庆日'),t('15% off accessories','配饰享 85 折')],
 [t('Thanksgiving','感恩节'),t('Buy one outfit and get 25% off the second of equal or lesser value','购买两件成衣，较低价款享 75 折')],
 [t('Christmas','圣诞节'),t('Free gift wrapping with every Starter Set','入门套装免费礼品包装')],
 [t('Boxing Day','节礼日'),t('20% off selected outfits','指定成衣享 8 折')]]))}
 ${line(t('The gift set','节日礼盒'),t('The PAWZIO Starter Set includes one PAWZIO Pocket and one outfit from the Essentials collection, presented in a signature gift box. Outfits purchased separately come with a PAWZIO gift bag.','PAWZIO 基础套装内含一枚 PAWZIO Pocket 和一件基础款服装，附赠品牌礼盒。单独购买服装附赠品牌礼袋。'))}
 <img class="tabletop" width="2172" height="724" decoding="async" src="assets/collection/holiday-gifts.png?v=35" alt="${t('PAWZIO gift boxes and bags on a marble table','大理石桌上的 PAWZIO 礼盒与礼袋')}">
`)}
function reflection(){return section('author',t('Xueyi Jing','景雪怡')+'　'+t('Ningbo, Zhejiang · China','浙江宁波 · 中国')+'<span class="founderStory">'+ t('After buying countless outfits for my dog, I discovered how much I loved dressing dogs. I wanted pets to have wardrobes of their own, just as we do. That’s how PAWZIO began.','在给自家小狗买了数不清的衣服后，我才发现自己是如此热衷于装扮宠物这件事。我常想，要是宠物们也能像我们一样，拥有属于自己的衣柜就好了。PAWZIO 就这样诞生了。')+'</span>',`
 ${line(t('Our story','品牌故事'),t('We design digital pet charms and clothing for real pets. With PAWZIO Pocket, we’re bringing matching looks to pet owners in Canada, on screen and in real life.','品牌专注于数字宠物挂件产品与实体宠物服饰，面向加拿大市场推出 PAWZIO Pocket 系列产品，为每一位宠主打造虚拟和现实双重世界的搭配体验。'))}
 <div class="actionline">${link('case',t('Back to top','回到顶部'),'btn ghost')}</div>`)}

// English and Chinese labels, then a standalone icon URL or centre and square viewport in the 1774 × 887 sprite sheet.
const holidayAccessories=[
 ['Ballet shoes','芭蕾舞鞋',192,272,338],
 ['Walking cane','小手杖',550,240,374,'cane'],
 ['Cat-eye sunglasses','猫眼墨镜',879,263,338],
 ['Beret','贝雷帽',1232,241,338],
 ['Long ribbon bow','长蝴蝶结',1580,264,338],
 ['Heart collar','爱心项圈',192,689,338],
 ['Silk neckerchief','丝巾围脖',541,676,338],
 ['White moustache','白色小胡子','assets/collection/white-moustache.svg'],
 ['Mini backpack','迷你背包',1220,659,338],
 ['Ballet leg wraps','芭蕾绑带',1574,665,346]
];
