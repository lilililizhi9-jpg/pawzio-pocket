// Edit site-wide settings here. Files are relative to index.html.
// Leave a filename empty to show a labelled space. Example: device: 'assets/device.webp'
const MEDIA = {
  ballet:'assets/collection/bichon.webp?v=ballet1', bridal:'assets/collection/bridal-silver.jpg?v=tulle2',
  cover:'', device:'', back:'assets/collection/pocket-rear.png', set:'',
  knit:'assets/collection/maltese.webp', stripe:'assets/collection/pomeranian.webp', cape:'assets/collection/westie.webp', scarf:''
};
const FREE_STANDARD_FROM = 85; // CAD
const CATALOG = {
  ballet:{price:49,name:['Ribbon Ballet Dress','蝴蝶结芭蕾裙']},
  bridal:{price:129,name:['Pearl Lace Bridal Gown','珍珠蕾丝婚纱']},
  set:   {price:119, kind:'bundle', name:['Pocket Starter Set','Pocket 入门套装']},
  device:{price:99, kind:'device', name:['PAWZIO Pocket','PAWZIO Pocket 电子宠物']},
  knit:  {price:49, kind:'daily', name:['Lilac Cable Knit','丁香紫绞花毛衣']},
  stripe:{price:49, kind:'daily', name:['Dove Windbreaker','雾灰拼色风衣']},
  cape:  {price:69,kind:'daily',name:['Tartan Cape','酒红格纹披肩']},
  scarf: {price:25,kind:'owner',name:['Companion Scarf','主人配套方巾']}
};
function read(key,initial){try{return JSON.parse(localStorage.getItem('pawzio1:'+key))??initial}catch{return initial}}
function save(key,v){try{localStorage.setItem('pawzio1:'+key,JSON.stringify(v))}catch{}}
