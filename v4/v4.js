/* Old Money Club, v4. Plain JavaScript, no libraries.
   Every name, price, photo and shop fact comes from store.js and photos.js; nothing about the shop is invented here.
   Orders go to <prefix>_orders in the format the owner page reads. */
(function(){
'use strict';
const STORE=window.STORE,PHOTOS=window.PHOTOS||{},API=STORE.server||null,F=STORE.facts;
const LFULL='img/logo-gold.svg',LWORD='img/logo-gold.svg'; /* the owner's own logo; on parchment it is drawn in ink with a CSS filter */
const $=(s,r)=>(r||document).querySelector(s),$$=(s,r)=>[...(r||document).querySelectorAll(s)];
const app=$('#app'),ov=$('#ov'),sheet=$('#sheet');
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const NB='\u00a0',ONE='Standart',ASK='?'; /* ONE: the size of things without sizes; ASK: "I don't know my size" */
const HERO=(STORE.home&&STORE.home.hero)||[],LK=STORE.looks.length>0; /* LK: with no looks in store.js every link to the looks is hidden */

/* ---------- words ---------- */
const T={uz:{
 home:'Bosh sahifa',col:'Kolleksiya',brands:'Brendlar',side:'Ikki tomonlama',side1:'1-tomoni',side2:'2-tomoni',looks:'Obrazlar',visit:'Do‘konga kelish',saved:'Saqlanganlar',bag:'Savat',orders:'Buyurtmalarim',
 seeCol:'Kolleksiyani ko‘rish',allLooks:'Barcha obrazlar',all:'Hammasi',allN:'Hammasini ko‘rish · {n}',
 add:'Qo‘shish',addBag:'Savatga qo‘shish',addLook:'Butun obrazni savatga qo‘shish',more:'Batafsil',
 size:'O‘lcham',color:'Rang',model:'Turi',dontKnow:'Bilmayman',helpSize:'do‘kon aniqlaydi',
 dkHint:'Do‘kon qo‘ng‘iroq qilib, o‘lchamni tanlashga yordam beradi.',wasP:'Oldingi narxi',szDemo:'O‘lchamingiz borligini do‘kon qo‘ng‘iroqda tasdiqlaydi.',
 pickSize:'O‘lchamni tanlang yoki «Bilmayman»ni bosing.',out:'Tugagan',notify:'Kelganda xabar berish',askTg:'Telegramda so‘rash',
 save:'Saqlash',savedOne:'Saqlangan',share:'Ulashish',copied:'Havola nusxalandi',inLooks:'Shu obrazlarda',order:'Buyurtma berish',sendOrder:'Buyurtmani yuborish',sending:'Yuborilmoqda…',
 name:'Ismingiz',phone:'Telefon',delivery:'Yetkazib berish',pickup:'Olib ketish',address:'Manzil',comment:'Izoh',optional:'ixtiyoriy',
 total:'Jami',thanks:'Rahmat',willCall:'Do‘kon sizga qo‘ng‘iroq qiladi',orderNo:'Buyurtma raqami',track:'Buyurtmani kuzatish',
 noPay:'Hozir hech narsa to‘lamaysiz.',pickAt:'Olib ketish manzili',askP:'Narxi so‘raladi',cur:'so‘m',
 bagEmpty:'Savat bo‘sh',savedEmpty:'Hozircha hech narsa saqlanmagan',ordersEmpty:'Bu telefondan hali buyurtma berilmagan',
 remove:'Olib tashlash',less:'Kamaytirish',plus:'Ko‘paytirish',qty:'Soni',back:'Orqaga',close:'Yopish',zoom:'Kattalashtirish',zOut:'Kichraytirish',zPrev:'Oldingi rasm',zNext:'Keyingi rasm',zHint:'Ikki barmoq bilan kattalashtiring',lang:'Til',skip:'Asosiy qismga o‘tish',
 eName:'Ismingizni yozing.',ePhone:'Telefon raqamini to‘liq yozing: 9 ta raqam.',eAddr:'Manzilni yozing.',
 eSend:'Buyurtma yuborilmadi. Internetni tekshirib, qayta urinib ko‘ring.',eSold:'Savatdagi narsalardan biri tugab qoldi. Savatni tekshiring.',
 ePrev:'Oldingi buyurtmangiz {r} do‘konga yetib borgan. Yana bittasi kerak bo‘lsa, qayta yuboring.',
 st_new:'Qabul qilindi',st_called:'Tasdiqlandi',st_packed:'Qadoqlandi',st_shipped:'Yo‘lda',st_delivered:'Yetkazildi',st_cancelled:'Bekor qilindi',st_gone:'Topilmadi',
 sp_packed:'Olib ketishga tayyor',sp_delivered:'Olib ketildi',
 ntName:'Ismingiz',ntContact:'Telefon yoki Telegram',ntSend:'Xabar berishni so‘rash',ntDone:'Rahmat. Kelganda do‘kon sizga xabar beradi.',
 eContact:'Telefon (+998…) yoki Telegram (@username) yozing.',sizes:'O‘lchamni tanlang',notFound:'Sahifa topilmadi',demo:'demo',
 tel:'Telefon',colors:'Ranglar',photo:'Foto'
},ru:{
 home:'Главная',col:'Коллекция',brands:'Бренды',side:'Двусторонняя',side1:'Сторона 1',side2:'Сторона 2',looks:'Образы',visit:'Прийти в бутик',saved:'Избранное',bag:'Корзина',orders:'Мои заказы',
 seeCol:'Смотреть коллекцию',allLooks:'Все образы',all:'Все',allN:'Смотреть все · {n}',
 add:'Добавить',addBag:'В корзину',addLook:'Весь образ в корзину',more:'Подробнее',
 size:'Размер',color:'Цвет',model:'Вариант',dontKnow:'Не знаю',helpSize:'уточнит магазин',
 dkHint:'Бутик позвонит и поможет подобрать размер.',wasP:'Прежняя цена',szDemo:'Наличие вашего размера бутик подтвердит по телефону.',
 pickSize:'Выберите размер или нажмите «Не знаю».',out:'Нет в наличии',notify:'Сообщить о поступлении',askTg:'Спросить в Telegram',
 save:'В избранное',savedOne:'В избранном',share:'Поделиться',copied:'Ссылка скопирована',inLooks:'В этих образах',order:'Оформить заказ',sendOrder:'Отправить заказ',sending:'Отправляем…',
 name:'Ваше имя',phone:'Телефон',delivery:'Доставка',pickup:'Самовывоз',address:'Адрес',comment:'Комментарий',optional:'необязательно',
 total:'Итого',thanks:'Спасибо',willCall:'Бутик вам позвонит',orderNo:'Номер заказа',track:'Отследить заказ',
 noPay:'Сейчас платить ничего не нужно.',pickAt:'Адрес самовывоза',askP:'Цена по запросу',cur:'сум',
 bagEmpty:'Корзина пуста',savedEmpty:'Пока ничего не сохранено',ordersEmpty:'С этого телефона заказов пока не было',
 remove:'Удалить',less:'Меньше',plus:'Больше',qty:'Количество',back:'Назад',close:'Закрыть',zoom:'Увеличить',zOut:'Уменьшить',zPrev:'Предыдущее фото',zNext:'Следующее фото',zHint:'Увеличьте двумя пальцами',lang:'Язык',skip:'К содержимому',
 eName:'Напишите ваше имя.',ePhone:'Введите номер полностью: 9 цифр.',eAddr:'Напишите адрес.',
 eSend:'Заказ не отправлен. Проверьте интернет и попробуйте ещё раз.',eSold:'Одна из вещей в корзине закончилась. Проверьте корзину.',
 ePrev:'Ваш предыдущий заказ {r} уже дошёл до бутика. Если нужен ещё один, отправьте снова.',
 st_new:'Принят',st_called:'Подтверждён',st_packed:'Упакован',st_shipped:'В пути',st_delivered:'Доставлен',st_cancelled:'Отменён',st_gone:'Не найден',
 sp_packed:'Готов к выдаче',sp_delivered:'Получен',
 ntName:'Ваше имя',ntContact:'Телефон или Telegram',ntSend:'Сообщите мне',ntDone:'Спасибо. Бутик сообщит вам о поступлении.',
 eContact:'Укажите телефон (+998…) или Telegram (@username).',sizes:'Выберите размер',notFound:'Страница не найдена',demo:'демо',
 tel:'Телефон',colors:'Цвета',photo:'Фото'
}};

/* ---------- this phone's memory ---------- */
const KEY='omc-v4-';
const LS={get(k,d){try{const v=localStorage.getItem(KEY+k);return v==null?d:JSON.parse(v)}catch(e){return d}},
 set(k,v){try{localStorage.setItem(KEY+k,JSON.stringify(v))}catch(e){}},del(k){try{localStorage.removeItem(KEY+k)}catch(e){}}};
const P={};STORE.products.forEach(p=>P[p.id]=p);
const LOOK={};STORE.looks.forEach(l=>LOOK[l.id]=l);
const COL=STORE.colors;
const S={lang:LS.get('lang',null),bag:[],saved:[],sizes:LS.get('sizes',{})||{},orders:[],draft:null,pend:null,stock:{},sale:LS.get('sale',!!(STORE.sale&&STORE.sale.on)),sel:{},seen:{},sheet:null,opener:null,tk:0,busy:false};
if(S.lang!=='uz'&&S.lang!=='ru')S.lang=/^ru/i.test(navigator.language||'')?'ru':'uz';

/* ---------- small helpers ---------- */
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
/* Uzbek apostrophes: o‘ and g‘ take U+2018, the tutuq belgisi takes U+2019 */
const uzq=s=>String(s).replace(/([OoGg])'/g,'$1‘').replace(/'/g,'’');
const nm=o=>o?(S.lang==='uz'?uzq(o.uz):o.ru):'';
function t(k,v){let s=T[S.lang][k];if(s==null)s=k;return v?s.replace(/\{(\w+)\}/g,(m,a)=>v[a]!=null?v[a]:m):s}
const cap=(e,d)=>{try{window.posthog&&posthog.capture(e,d)}catch(x){}};
const wait=ms=>new Promise(r=>setTimeout(r,ms));

/* ---------- products ---------- */
const noSize=p=>!p.sizes||!p.sizes.length;
const sizesOf=p=>noSize(p)?[ONE]:p.sizes;
const groupOf=p=>{if(noSize(p))return '';const g=STORE.sizeGroups.find(g=>g.list.includes(p.sizes[0]));return g?g.id:''};
const variants=p=>p.models?p.models.map((m,i)=>({id:m.id,n:i+1,name:m,photos:m.photos||[m.img]}))
 :(p.colors||[]).map(c=>({id:c,name:COL[c],hex:COL[c].hex,photos:(p.ph&&p.ph[c])||[]}));
const varOf=(p,v)=>{const a=variants(p);return a.find(x=>x.id===v)||a[0]};
const firstPhoto=(p,v)=>{const x=varOf(p,v);return (x&&x.photos[0])||''};
const modelName=(p,v)=>{const x=varOf(p,v);return x&&p.models?'№'+NB+x.n+' — '+nm(x.name):''};
const colName=v=>COL[v]?nm(COL[v]):'';
const sizeText=s=>s===ASK?t('helpSize'):s;
/* what is written next to a piece in the bag and in an order */
function detail(l){const p=P[l.pid],a=[p.models?modelName(p,l.v):colName(l.v)];if(l.size!==ONE)a.push(t('size')+': '+sizeText(l.size));return a.filter(Boolean).join(' · ')}

/* ---------- brands: the name as it stands on the piece's label (`brand` in store.js) ---------- */
const bid=b=>b.toLowerCase().replace(/[^a-z0-9]+/g,'-'),bnm=b=>esc(b.replace(/'/g,'’')),BRANDS={};
STORE.products.forEach(p=>{if(p.brand)(BRANDS[bid(p.brand)]=BRANDS[bid(p.brand)]||{name:p.brand,list:[]}).list.push(p)});
const BR=Object.keys(BRANDS).sort((a,b)=>BRANDS[b].list.length-BRANDS[a].list.length);
const brandLn=p=>p.brand?`<p class="br"><a href="#/brand/${bid(p.brand)}">${bnm(p.brand)}</a></p>`:'';

/* ---------- prices (the only place they are worked out) ---------- */
const num=n=>String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g,NB);
/* fullPrice: the original price. priceOf: what the piece costs now; in a sale `was` is the original price, crossed out next to it. The same rules as in app/app.js */
const SALE=STORE.sale||null;
const saleOf=p=>SALE&&S.sale?(SALE.pid&&SALE.pid[p.id])||(SALE.by&&SALE.by[p.cat])||0:0;
function priceOf(p,v){const f=fullPrice(p,v),s=saleOf(p);if(!s||(!f.ask&&f.max<=s))return f;return f.ask?{min:s,max:s}:{min:s,max:s,was:f}}
const was=(r,q)=>r.was?` <s class="was"><span class="vh">${t('wasP')}: </span>${r.was.min===r.was.max?num(r.was.min*(q||1)):num(r.was.min*(q||1))+' – '+num(r.was.max*(q||1))}</s>`:'';
function fullPrice(p,v){if(v&&p.ask&&p.ask.includes(v))return {min:0,max:0,ask:1};const m=p.models&&p.models.find(x=>x.id===v);if(m&&m.price)return {min:m.price,max:m.price};
 if(p.pc){const a=p.colors.map(c=>p.pc[c]||p.price);return v?{min:p.pc[v]||p.price,max:p.pc[v]||p.price}:{min:Math.min(...a),max:Math.max(...a)}} /* pc: a colour with its own price */
 return p.price?{min:p.price,max:p.priceTo||p.price}:{min:0,max:0,ask:1}} /* no price given: the shop is asked, never 0 so'm */
function fmt(r){if(r.ask)return r.max?fmt({min:r.min,max:r.max})+' + '+t('askP').toLowerCase():t('askP');
 return (r.min===r.max?num(r.min):num(r.min)+' – '+num(r.max))+NB+t('cur')}
function sum(lines){let min=0,max=0,ask=0,n=0;lines.forEach(l=>{const r=l.min!=null?l:priceOf(P[l.pid],l.v);min+=r.min*l.qty;max+=r.max*l.qty;if(r.ask)ask=1;n+=l.qty});return {min,max,ask,n}}
const lineSum=l=>sum([l]);

/* ---------- photos ----------
   photos.js: [webp 720, webp 400, width of the sharp page copy, width of the zoom copy]. The sharp copies are AVIF files next to the webp:
   -s 400, -m 800, -l the page copy, -x the zoom copy. Old phones that can't show AVIF get the webp. */
const av=(a,k)=>a[0].slice(0,-5)+'-'+k+'.avif';
function img(id,sizes,alt,eager){const a=PHOTOS[id];if(!a)return `<span class="noph" role="img" aria-label="${esc(alt)}"></span>`;
 const im=`<img src="${a[1]||a[0]}"${a[1]?` srcset="${a[1]} 400w, ${a[0]} 720w" sizes="${sizes}"`:''} width="720" height="960" alt="${esc(alt)}" ${eager?'fetchpriority="high"':'loading="lazy"'} decoding="async">`;
 return a[2]?`<picture><source type="image/avif" srcset="${av(a,'s')} 400w, ${av(a,'m')} 800w, ${av(a,'l')} ${a[2]}w" sizes="${sizes}">${im}</picture>`:im}
const SZ={grid:'(min-width:1100px) 25vw, (min-width:700px) 34vw, 58vw',rail:'(min-width:700px) 300px, 64vw',look:'(min-width:900px) 40vw, 100vw',thumb:'80px'};
const IC={zoom:'<circle cx="11" cy="11" r="6.5"/><path d="M20 20l-4.4-4.4M11 8.2v5.6M8.2 11h5.6"/>',home:'<path d="M4 10.5 12 4l8 6.5V20h-5.5v-5.5h-5V20H4z"/>',grid:'<path d="M4 4h6.5v6.5H4zM13.5 4H20v6.5h-6.5zM4 13.5h6.5V20H4zM13.5 13.5H20V20h-6.5z"/>',
 look:'<path d="M12 8.2V7a2 2 0 1 0-2-2"/><path d="M12 8.2 3.6 14.6A1.3 1.3 0 0 0 4.4 17h15.2a1.3 1.3 0 0 0 .8-2.4z"/>',
 save:'<path d="M6.5 4h11v16.5L12 16.6l-5.5 3.9z"/>',bag:'<path d="M5 8.5h14l-.9 11.5H5.9z"/><path d="M9 8.5V7a3 3 0 0 1 6 0v1.5"/>',
 x:'<path d="M6 6l12 12M18 6 6 18"/>',back:'<path d="M14.5 5.5 8 12l6.5 6.5"/>',plus:'<path d="M12 6v12M6 12h12"/>',share:'<path d="M12 15V4.5M8 8.5l4-4 4 4"/><path d="M5.5 12v7.5h13V12"/>',minus:'<path d="M6 12h12"/>'};
const ic=n=>`<svg class="ic" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${IC[n]}</svg>`;

/* ---------- the shop's stock, sold-out sizes ---------- */
const tbl=n=>API.u+'/rest/v1/'+API.p+'_'+n,rpc=n=>API.u+'/rest/v1/rpc/'+API.p+'_'+n;
const hdr=x=>Object.assign({apikey:API.k,Authorization:'Bearer '+API.k,'Content-Type':'application/json'},x);
const skey=(pid,v,s)=>pid+'|'+(v||'')+'|'+s;
const qtyOf=(pid,v,s)=>{const q=S.stock[skey(pid,v,s)];return q==null?null:q}; /* null: the shop has not said */
const isOut=(pid,v,s)=>qtyOf(pid,v,s)===0;
const varOut=(p,v)=>sizesOf(p).every(s=>isOut(p.id,v,s));
const prodOut=p=>variants(p).every(x=>varOut(p,x.id));
const short=l=>{if(l.size===ASK)return varOut(P[l.pid],l.v);const q=qtyOf(l.pid,l.v,l.size);return q!=null&&q<l.qty};
async function loadStock(){if(!API)return;
 try{const r=await fetch(rpc('stock_all'),{method:'POST',headers:hdr(),body:'{}'});if(!r.ok)return;const rows=await r.json();if(!Array.isArray(rows))return;
  const m={};rows.forEach(x=>{if(x&&P[x.pid])m[skey(x.pid,x.color,x.size)]=Math.max(0,Number(x.qty)|0)});
  const ch=JSON.stringify(m)!==JSON.stringify(S.stock);S.stock=m;if(ch)stockChanged()}catch(e){}}
/* is the sale on? The switch of the owner page decides */
async function loadSite(){if(!API||!STORE.sale)return;
 try{const r=await fetch(rpc('site'),{method:'POST',headers:hdr(),body:'{}'});if(!r.ok)return;const x=await r.json();if(!x||typeof x.sale!=='boolean')return;
  LS.set('sale',x.sale);if(x.sale!==S.sale){S.sale=x.sale;stockChanged()}}catch(e){}}
function stockChanged(){const r=parse();if(r.page==='p'&&P[r.id]){drawBuy(P[r.id])}else if(r.page!=='orders')render({keep:true});if(S.sheet&&S.sheet.view==='bag')drawSheet()}

/* ---------- bag, saved, sizes ---------- */
const lkey=l=>[l.pid,l.v,l.size].join('|');
function cleanLine(l){if(!l||!P[l.pid])return null;const p=P[l.pid],v=varOf(p,l.v);if(!v)return null;
 const size=noSize(p)?ONE:(l.size===ASK||p.sizes.includes(l.size))?l.size:'';if(!size)return null;
 return {pid:p.id,v:v.id,size,qty:Math.min(20,Math.max(1,l.qty|0||1))}}
S.bag=(LS.get('bag',[])||[]).map(cleanLine).filter(Boolean);
S.saved=(LS.get('saved',[])||[]).filter(id=>P[id]);
S.orders=(LS.get('orders',[])||[]).filter(o=>o&&typeof o.ref==='string'&&Array.isArray(o.lines)).slice(0,20);
S.draft=Object.assign({name:'',phone:'',method:'delivery',address:'',comment:''},LS.get('draft',{})||{});
{const k=LS.get('pend',null);S.pend=k&&typeof k.id==='string'&&typeof k.key==='string'&&Date.now()-k.at<864e5?k:null}
const saveBag=()=>LS.set('bag',S.bag);
const bagCount=()=>S.bag.reduce((a,l)=>a+l.qty,0);
function addLines(ls){ls.forEach(l=>{const f=S.bag.find(c=>lkey(c)===lkey(l));if(f)f.qty=Math.min(20,f.qty+l.qty);else S.bag.push(l)});
 saveBag();counts();cap('add_to_cart',{items:ls.length,products:ls.map(l=>l.pid)})}
function rememberSize(p,s){const g=groupOf(p);if(g&&s){S.sizes[g]=s;LS.set('sizes',S.sizes)}}
function startSize(p,v){if(noSize(p))return isOut(p.id,v,ONE)?'':ONE;const s=S.sizes[groupOf(p)];if(varOut(p,v))return '';
 return s===ASK?ASK:s&&p.sizes.includes(s)&&!isOut(p.id,v,s)?s:''}
function counts(){const n=bagCount();$$('[data-count]').forEach(e=>{e.textContent=n;e.hidden=!n})}

/* ---------- pages ---------- */
function parse(){const a=(location.hash||'#/').replace(/^#\/?/,'').split('/').filter(Boolean).map(x=>{try{return decodeURIComponent(x)}catch(e){return x}});return {page:a[0]||'home',id:a[1]||'',sub:a[2]||''}}
const lookTotal=L=>sum(L.slots.filter(s=>P[s.pid]).map(s=>({pid:s.pid,v:s.color,qty:1})));
const saveBtn=(p,txt)=>{const on=S.saved.includes(p.id);return `<button class="sv${txt?' txt':''}" data-a="save" data-id="${p.id}" aria-pressed="${on}" aria-label="${esc(t('save')+': '+nm(p))}">${ic('save')}${txt?`<span>${t(on?'savedOne':'save')}</span>`:''}</button>`};
function tile(p){const out=prodOut(p);
 return `<article class="tile"><div class="tile-ph">${img(firstPhoto(p),SZ.grid,'')}</div>
 <div class="tile-i"><div class="tile-h">${brandLn(p)}<h3 class="tile-n"><a href="#/p/${p.id}">${esc(nm(p))}</a></h3></div>${saveBtn(p)}
 <p class="tile-p">${out?t('out'):fmt(priceOf(p))+was(priceOf(p))}</p>${p.colors&&p.colors.length>1?`<p class="sws" role="img" aria-label="${esc(t('colors')+': '+p.colors.map(colName).join(', '))}">${p.colors.map(c=>`<i style="background:${COL[c].hex}"></i>`).join('')}</p>`:''}</div></article>`}
const grid=a=>`<div class="grid">${a.map(tile).join('')}</div>`;
const shareBtn=(k,id)=>`<button class="tlink shr" data-a="share" data-k="${k}" data-id="${id}">${ic('share')}<span>${t('share')}</span></button>`;
const lookCard=L=>`<a class="lk" href="#/look/${L.id}"><span class="arch">${img(L.img,SZ.rail,nm(L))}</span><span class="lk-n">${esc(nm(L))}</span><span class="lk-p">${fmt(lookTotal(L))}</span></a>`;

/* a look: the photo with numbered dots, its pieces, and "add the whole look" */
function lookBlock(L,tag,eager){const rows=L.slots.map(s=>({s,p:P[s.pid],v:s.color})).filter(x=>x.p);
 return `<div class="lb wrap"><div class="lb-fig"><div class="arch lb-ph${S.seen[L.id]||RM?' in':''}" data-look="${L.id}">${img(L.img,SZ.look,nm(L),eager)}
  ${rows.map((x,i)=>{const xy=L.hs&&L.hs[x.s.k];return xy?`<button class="dot" style="left:${xy[0]}%;top:${xy[1]}%;--i:${i}" data-a="dot" data-l="${L.id}" data-i="${i}" aria-expanded="false" aria-label="${esc((i+1)+'. '+nm(x.p)+', '+fmt(priceOf(x.p,x.v)))}">${i+1}</button>`:''}).join('')}
</div><div class="dotcard" hidden></div></div>
 <div class="lb-t"><${tag} class="h2">${esc(nm(L))}</${tag}>
  <ol class="pcs">${rows.map((x,i)=>`<li><span class="pcs-n">${i+1}</span><a class="pcs-l" href="#/p/${x.p.id}/${x.v}"><b>${esc(nm(x.p))}</b><small>${esc(colName(x.v))}${colName(x.v)?' · ':''}${varOut(x.p,x.v)?t('out'):fmt(priceOf(x.p,x.v))}</small></a><button class="btn sm ghost" data-a="addone" data-id="${x.p.id}" data-v="${x.v}"${varOut(x.p,x.v)?' disabled':''}>${t('add')}</button></li>`).join('')}</ol>
  <p class="tot"><span>${t('total')}</span><b>${fmt(lookTotal(L))}</b></p>
  <button class="btn full" data-a="addlook" data-l="${L.id}">${t('addLook')}</button>${shareBtn('l',L.id)}</div></div>`}

function vHome(){const L=LOOK[STORE.home&&STORE.home.look]||STORE.looks[0],H=STORE.home||{};
 const four=(H.moving||[]).map(id=>P[id]).filter(Boolean).slice(0,LK?4:8),shop=(H.storePhotos||[])[1]||(H.storePhotos||[])[0];
 const byImg=id=>{const l=STORE.looks.find(x=>x.img===id);return l?nm(l):''};
 return `<section class="hero"><h1 class="vh">${esc(STORE.name)}</h1>
  <div class="hero-ph">${HERO.map((id,i)=>img(id,'(min-width:900px) max(34vw,80vh), max(100vw,80vh)',byImg(id),i===0)).join('')}</div>
  <div class="hero-in"><img class="logo-full" src="${LFULL}" alt="${esc(STORE.name)}" width="486" height="118"><p class="hero-place">${esc(nm(F.place))}</p>
   <div class="hero-act"><a class="btn light" href="#/catalog">${t('seeCol')}</a><a class="tlink" href="#/visit">${t('visit')}</a></div></div></section>
 ${LK?`<section class="sec" aria-labelledby="h-looks"><div class="wrap sec-h"><h2 class="h2" id="h-looks">${t('looks')}</h2><a class="tlink" href="#/looks">${t('allLooks')}</a></div>
  <div class="rail">${STORE.looks.map(lookCard).join('')}</div></section>
 <section class="sec">${lookBlock(L,'h2')}</section>`:''}
 ${BR.length?`<section class="sec" aria-labelledby="h-br"><div class="wrap"><h2 class="label" id="h-br">${t('brands')}</h2><nav class="brs" aria-label="${t('brands')}">${BR.map(k=>`<a href="#/brand/${k}">${bnm(BRANDS[k].name)}</a>`).join('')}</nav></div></section>`:''}
 <section class="sec" aria-labelledby="h-col"><div class="wrap"><h2 class="label" id="h-col">${t('col')}</h2>
  <ul class="lines">${STORE.cats.map(c=>`<li><a href="#/catalog/${c.id}"><span>${esc(nm(c))}</span><i>${STORE.products.filter(p=>p.cat===c.id).length}</i></a></li>`).join('')}</ul></div>
  ${grid(four)}<p class="wrap center"><a class="btn" href="#/catalog">${t('allN',{n:STORE.products.length})}</a></p></section>
 <section class="visit" id="visit" aria-labelledby="h-visit"><div class="wrap visit-in${shop?'':' solo'}">
  ${shop?`<div class="arch visit-ph">${img(shop,'(min-width:900px) 420px, 80vw',STORE.name+', '+nm(F.place))}</div>`:''}
  <div class="visit-t"><img class="logo-full sm" src="${LFULL}" alt="" width="486" height="118" loading="lazy"><h2 class="h2" id="h-visit">${t('visit')}</h2>
   <p class="visit-a">${esc(nm(F.addr))}</p><a class="visit-tel" href="tel:${F.tel}">${F.telShow}</a>
   <div class="visit-act"><a class="btn light" href="https://t.me/${F.tg}" target="_blank" rel="noopener">${t('askTg')}</a><a class="tlink" href="https://instagram.com/${F.ig}" target="_blank" rel="noopener">Instagram: @${F.ig}</a></div></div></div></section>`}

function vCatalog(cat){const c=STORE.cats.find(x=>x.id===cat),list=STORE.products.filter(p=>!c||p.cat===c.id);
 const tab=(id,name,n)=>`<a href="#/catalog${id?'/'+id:''}"${(c?c.id:'')===id?' aria-current="page"':''}>${esc(name)} <i>${n}</i></a>`;
 return `<section class="page"><div class="wrap"><h1 class="h1">${t('col')}</h1>
  <nav class="tabs" aria-label="${t('col')}">${tab('',t('all'),STORE.products.length)}${STORE.cats.map(x=>tab(x.id,nm(x),STORE.products.filter(p=>p.cat===x.id).length)).join('')}</nav></div>${grid(list)}</section>`}

const vBrand=b=>`<section class="page"><div class="wrap"><a class="backl" href="#/catalog">${ic('back')}${t('col')}</a><h1 class="h1">${bnm(b.name)}</h1></div>${grid(b.list)}</section>`;

/* a two-sided coat (`rev` in store.js): the photos of side 2, by colour */
const photosOf=(p,v)=>p.rev&&p.rev[v]&&(S.sel[p.id]||{}).side?p.rev[v]:varOf(p,v).photos;
const sideBox=p=>p.rev?`<div class="fld"><p class="fld-l">${t('side')}</p><div class="chips" role="group" aria-label="${t('side')}">${[0,1].map(i=>`<button class="chip" data-a="side" data-s="${i}" aria-pressed="${!!S.sel[p.id].side===!!i}">${t('side'+(i+1))}</button>`).join('')}</div></div>`:'';

function selOf(p){let s=S.sel[p.id];const vs=variants(p);
 if(!s)s=S.sel[p.id]={v:(vs.find(x=>!varOut(p,x.id))||vs[0]).id,size:''};
 if(!vs.some(x=>x.id===s.v))s.v=vs[0].id;
 if(!s.size||(s.size===ASK?varOut(p,s.v):isOut(p.id,s.v,s.size)))s.size=startSize(p,s.v);
 return s}
function chips(p,v,cur,act,extra){const all=varOut(p,v);
 return `<div class="chips" role="group" aria-label="${t('size')}">${p.sizes.map(s=>{const o=isOut(p.id,v,s);return `<button class="chip" data-a="${act}" ${extra||''} data-s="${esc(s)}" aria-pressed="${cur===s}"${o?` disabled aria-label="${esc(s+': '+t('out'))}"`:''}>${esc(s)}</button>`}).join('')}<button class="chip" data-a="${act}" ${extra||''} data-s="${ASK}" aria-pressed="${cur===ASK}"${all?' disabled':''}>${t('dontKnow')}</button></div>`}
function gallery(p,v){const x=varOf(p,v),alt=nm(p)+(p.models?', '+nm(x.name):colName(x.id)?', '+colName(x.id):'');
 const l=photosOf(p,x.id),wide=l.length>1&&l.length%2?l.length-1:-1; /* laptop, two columns: an odd last picture takes the whole row */
 return `<div class="gal n${l.length}">${l.map((id,i)=>`<figure data-a="zoom" data-i="${i}" style="background-image:url(${PHOTOS[id]?PHOTOS[id][2]?av(PHOTOS[id],'s'):PHOTOS[id][1]||'':''})"${i===wide?` class="wd${/^(3-04b|4-03)-/.test(id)?' gr':''}"`:''}>${img(id,'(min-width:900px) 34vw, 100vw',i?alt+' ('+(i+1)+')':alt,i===0)}<button class="zb" data-a="zoom" data-i="${i}" aria-label="${t('zoom')}">${ic('zoom')}</button></figure>`).join('')}</div>`}
function buy(p){const s=selOf(p),vs=variants(p),v=varOf(p,s.v),all=varOut(p,v.id),some=sizesOf(p).some(z=>isOut(p.id,v.id,z));
 let h=`<p class="pp-p">${fmt(priceOf(p,v.id))}${was(priceOf(p,v.id))}</p>`+sideBox(p);
 if(p.models)h+=`<div class="fld"><p class="fld-l">${t('model')}: <b>${esc(nm(v.name))}</b></p><div class="mds" role="group" aria-label="${t('model')}">${vs.map(x=>`<button class="md${varOut(p,x.id)?' off':''}" data-a="pv" data-v="${x.id}" aria-pressed="${x.id===v.id}" aria-label="${esc(nm(x.name)+(varOut(p,x.id)?': '+t('out'):''))}">${img(x.photos[0],SZ.thumb,'')}</button>`).join('')}</div></div>`;
 else if(vs.length)h+=`<div class="fld"><p class="fld-l">${t('color')}: <b>${esc(colName(v.id))}</b></p><div class="sws big" role="group" aria-label="${t('color')}">${vs.map(x=>`<button class="sw${varOut(p,x.id)?' off':''}" data-a="pv" data-v="${x.id}" aria-pressed="${x.id===v.id}" aria-label="${esc(colName(x.id)+(varOut(p,x.id)?': '+t('out'):''))}"><i style="background:${x.hex}"></i></button>`).join('')}</div></div>`;
 if(!noSize(p))h+=`<div class="fld"><p class="fld-l">${t('size')}</p>${chips(p,v.id,s.size,'psz')}<p class="hint">${s.size===ASK?t('dkHint'):STORE.demoSizes?t('szDemo'):''}</p></div>`;
 h+=`<p class="err" id="pp-e" role="alert" hidden></p><button class="btn full" data-a="add" data-id="${p.id}"${all?' disabled':''}>${all?t('out'):t('addBag')}</button>
 <div class="pp-x">${saveBtn(p,1)}${shareBtn('p',p.id)}${some?`<button class="tlink" data-a="notify" data-id="${p.id}">${t('notify')}</button>`:''}<a class="tlink" href="https://t.me/${F.tg}" target="_blank" rel="noopener">${t('askTg')}</a></div>`;
 return h}
function drawBuy(p,keep){const b=$('#buy');if(!b)return;const a=keep&&document.activeElement,q=a&&b.contains(a)&&a.dataset.a?`[data-a="${a.dataset.a}"]`+(a.dataset.v?`[data-v="${a.dataset.v}"]`:a.dataset.s?`[data-s="${a.dataset.s}"]`:''):'';b.innerHTML=buy(p);if(q){const e=$(q,b);e&&e.focus({preventScroll:true})}}
function vProduct(p,pref){const s=selOf(p);if(pref&&variants(p).some(x=>x.id===pref)&&S.pref!==location.hash){s.v=pref;selOf(p)}S.pref=location.hash;
 const c=STORE.cats.find(x=>x.id===p.cat),inL=STORE.looks.filter(L=>L.slots.some(x=>x.pid===p.id));
 return `<article class="pp"><div class="pp-g" id="pp-g">${gallery(p,s.v)}</div>
  <div class="pp-i">${c?`<a class="backl" href="#/catalog/${c.id}">${ic('back')}${esc(nm(c))}</a>`:''}${brandLn(p)}<h1 class="h1">${esc(nm(p))}</h1>
   <div id="buy">${buy(p)}</div>${p.du?`<p class="pp-d">${esc(S.lang==='uz'?uzq(p.du):p.dr)}</p>`:''}</div></article>
  ${inL.length?`<section class="sec" aria-labelledby="h-in"><div class="wrap sec-h"><h2 class="h2" id="h-in">${t('inLooks')}</h2></div><div class="rail">${inL.map(lookCard).join('')}</div></section>`:''}`}

const vLooks=()=>`<section class="page"><div class="wrap"><h1 class="h1">${t('looks')}</h1></div><div class="wrap lgrid">${STORE.looks.map(lookCard).join('')}</div></section>`;
const vLook=L=>`<section class="page"><div class="wrap"><a class="backl" href="#/looks">${ic('back')}${t('looks')}</a></div>${lookBlock(L,'h1',1)}</section>`;
const empty=(msg)=>`<div class="empty"><p>${msg}</p><a class="btn" href="#/catalog">${t('seeCol')}</a></div>`;
const vSaved=()=>{const a=S.saved.map(id=>P[id]).filter(Boolean);return `<section class="page"><div class="wrap"><h1 class="h1">${t('saved')}</h1></div>${a.length?grid(a):`<div class="wrap">${empty(t('savedEmpty'))}</div>`}</section>`};

/* ---------- my orders, with live status ---------- */
const FINAL=['delivered','cancelled','gone'];
const stOf=o=>o.st==='accepted'?'called':o.st;
const stName=o=>{const k=stOf(o);return t(o.method==='pickup'&&(k==='packed'||k==='delivered')?'sp_'+k:'st_'+k)};
const steps=m=>m==='pickup'?['new','called','packed','delivered']:['new','called','packed','shipped','delivered'];
const when=at=>{const d=new Date(at),z=n=>String(n).padStart(2,'0');return z(d.getDate())+'.'+z(d.getMonth()+1)+'.'+d.getFullYear()+', '+z(d.getHours())+':'+z(d.getMinutes())};
function orderCard(o){const k=stOf(o),a=steps(o.method),at=a.indexOf(k);
 return `<li class="oc"><div class="oc-h"><p class="oc-ref">${esc(o.ref)}</p><p class="oc-st">${stName(o)}</p></div>
  ${at>=0?`<ol class="trk" aria-hidden="true">${a.map((x,i)=>`<li class="${i<=at?'on':''}"></li>`).join('')}</ol>`:''}
  <p class="oc-m">${when(o.at)} · ${t(o.method==='pickup'?'pickup':'delivery')}</p>
  <ul class="oc-l">${o.lines.map(l=>{const p=P[l.pid];return `<li><span>${p?esc(nm(p)):esc(l.n||'')}${p?`<small>${esc(detail(l))}</small>`:''}</span><span>${l.qty>1?l.qty+' × ':''}${fmt({min:l.min,max:l.max,ask:l.ask})}</span></li>`}).join('')}</ul>
  <p class="tot"><span>${t('total')}</span><b>${fmt(sum(o.lines))}</b></p></li>`}
const vOrders=()=>`<section class="page"><div class="wrap narrow"><h1 class="h1">${t('orders')}</h1>${S.orders.length?`<ul class="ol">${S.orders.map(orderCard).join('')}</ul>`:empty(t('ordersEmpty'))}</div></section>`;
async function status(ref,ph4){const q=await fetch(rpc('order_status'),{method:'POST',headers:hdr(),body:JSON.stringify({p_ref:ref,p_phone4:ph4})});if(!q.ok)throw Error('net');const a=await q.json();if(!Array.isArray(a))throw Error('net');return a[0]?a[0].status:'gone'}
let trackT=null;
async function refreshOrders(){clearTimeout(trackT);if(!API||parse().page!=='orders')return;let ch=false;
 await Promise.all(S.orders.filter(o=>!FINAL.includes(o.st)).map(async o=>{try{const st=await status(o.ref,o.ph4);if(st!==o.st&&!(st==='gone'&&Date.now()-o.at<6e4)){o.st=st;ch=true}}catch(e){}}));
 if(ch){LS.set('orders',S.orders);if(parse().page==='orders')render({keep:true,quiet:true})}
 if(parse().page==='orders'&&S.orders.some(o=>!FINAL.includes(o.st)))trackT=setTimeout(()=>{if(!document.hidden)refreshOrders()},20000)}

/* ---------- header, tab bar, footer ---------- */
function chrome(r){const pg=r.page==='visit'?'home':r.page,cur=(a,b)=>a.includes(pg)?' aria-current="page"':'';
 const lang=`<div class="lang" role="group" aria-label="${t('lang')}">${[['uz','UZ'],['ru','RU']].map(([l,n])=>`<button data-a="lang" data-l="${l}" lang="${l}" aria-pressed="${S.lang===l}">${n}</button>`).join('')}</div>`;
 $('#hd-nav').innerHTML=`<a href="#/catalog"${cur(['catalog','brand','p'])}>${t('col')}</a>${LK?`<a href="#/looks"${cur(['looks','look'])}>${t('looks')}</a>`:''}<a href="#/visit">${t('visit')}</a>`;
 $('#hd-act').innerHTML=`${lang}<a class="ib desk" href="#/saved" aria-label="${t('saved')}"${cur(['saved'])}>${ic('save')}</a><button class="ib desk" data-a="bag" aria-label="${t('bag')}">${ic('bag')}<b data-count hidden></b></button>`;
 $('#tab').innerHTML=`<a href="#/"${cur(['home'])}>${ic('home')}<span>${t('home')}</span></a><a href="#/catalog"${cur(['catalog','brand','p'])}>${ic('grid')}<span>${t('col')}</span></a>${LK?`<a href="#/looks"${cur(['looks','look'])}>${ic('look')}<span>${t('looks')}</span></a>`:''}<a href="#/saved"${cur(['saved'])}>${ic('save')}<span>${t('saved')}</span></a><button data-a="bag">${ic('bag')}<b data-count hidden></b><span>${t('bag')}</span></button>`;
 $('#ft').innerHTML=`<div class="wrap ft-in"><nav class="ft-n" aria-label="${esc(STORE.name)}"><a href="#/catalog">${t('col')}</a>${LK?`<a href="#/looks">${t('looks')}</a>`:''}<a href="#/saved">${t('saved')}</a><a href="#/orders">${t('orders')}</a></nav>
  <div class="ft-c"><a href="tel:${F.tel}">${F.telShow}</a><a href="https://t.me/${F.tg}" target="_blank" rel="noopener">Telegram</a><a href="https://instagram.com/${F.ig}" target="_blank" rel="noopener">Instagram</a></div>
  <div class="ft-a"><p>${esc(nm(F.addr))}</p>${lang}</div></div>
  <a class="ft-logo" href="#/" aria-label="${esc(STORE.name)}"><img class="logo-word" src="${LWORD}" alt="" width="486" height="118" loading="lazy"></a>`;
 $('#skip').textContent=t('skip');$('#demotag').textContent=t('demo');document.documentElement.lang=S.lang;document.body.dataset.page=pg;counts();onScroll()}
function onScroll(){document.body.classList.toggle('on-hero',document.body.dataset.page==='home'&&scrollY<innerHeight-120)}

let byClick=false,curHash=location.hash,lastHTML='';const pos={};
function render(o){o=o||{};const r=parse(),y=scrollY;let h,title='';
 if(r.page==='home'||r.page==='visit')h=vHome();
 else if(r.page==='catalog'){h=vCatalog(r.id);title=t('col')}
 else if(r.page==='brand'&&BRANDS[r.id]){h=vBrand(BRANDS[r.id]);title=BRANDS[r.id].name}
 else if(r.page==='p'&&P[r.id]){h=vProduct(P[r.id],r.sub);title=nm(P[r.id])}
 else if(r.page==='looks'&&LK){h=vLooks();title=t('looks')}
 else if(r.page==='look'&&LOOK[r.id]){h=vLook(LOOK[r.id]);title=nm(LOOK[r.id])}
 else if(r.page==='orders'){h=vOrders();title=t('orders')}
 else if(r.page==='saved'){h=vSaved();title=t('saved')}
 else{h=`<section class="page"><div class="wrap"><h1 class="h1">${t('notFound')}</h1>${empty('')}</div></section>`;title=t('notFound')}
 if(!(o.keep&&h===lastHTML))app.innerHTML=h;lastHTML=h;document.title=(title?title+' · ':'')+STORE.name;chrome(r);
 if(o.keep)scrollTo(0,y);
 else if(r.page==='visit'){const v=$('#visit');v&&v.scrollIntoView()}
 else scrollTo(0,byClick?0:pos[location.hash]||0);
 byClick=false;onScroll();
 /* the one moment of motion: a look's dots arrive when the look comes into view */
 $$('.lb-ph:not(.in)').forEach(e=>{if(!('IntersectionObserver' in window)){e.classList.add('in');return}
  const io=new IntersectionObserver(a=>{if(a[0].isIntersecting){e.classList.add('in');S.seen[e.dataset.look]=1;io.disconnect()}},{threshold:.35});io.observe(e)});
 if(r.page==='orders'&&!o.quiet)refreshOrders()}

/* ---------- the sheet: bag, order form, done, sizes, "tell me" ---------- */
const head=(title,back,quiet)=>`<header class="sh-h">${back?`<button class="ib" data-a="${back}" aria-label="${t('back')}">${ic('back')}</button>`:''}<h2 class="h3${quiet?' vh':''}" id="sheet-h">${title}</h2>${quiet?'<span class="h3"></span>':''}<button class="ib" data-a="close" aria-label="${t('close')}">${ic('x')}</button></header>`;
const totalRow=l=>`<p class="tot"><span>${t('total')}</span><b>${fmt(sum(l))}</b></p>`;
function shBag(){if(!S.bag.length)return head(t('bag'))+`<div class="sh-b">${empty(t('bagEmpty'))}${S.orders.length?`<p class="center"><a class="tlink" href="#/orders">${t('orders')}</a></p>`:''}</div>`;
 const bad=S.bag.some(short);
 return head(t('bag'))+`<div class="sh-b">${bad||S.sheet.d.sold?`<p class="err" role="alert">${t('eSold')}</p>`:''}<ul class="bl">${S.bag.map(l=>{const p=P[l.pid],k=esc(lkey(l));
  return `<li><a class="bl-ph" href="#/p/${p.id}/${l.v}">${img(firstPhoto(p,l.v),SZ.thumb,'')}</a>
   <div class="bl-t"><p class="bl-1"><a href="#/p/${p.id}/${l.v}">${esc(nm(p))}</a><b>${fmt(lineSum(l))}${was(priceOf(p,l.v),l.qty)}</b></p><small>${esc(detail(l))}</small>${short(l)?`<small class="err">${t('out')}</small>`:''}
    <p class="bl-3"><span class="qty" role="group" aria-label="${t('qty')}"><button data-a="qty" data-k="${k}" data-d="-1" aria-label="${t('less')}"${l.qty<2?' disabled':''}>${ic('minus')}</button><span>${l.qty}</span><button data-a="qty" data-k="${k}" data-d="1" aria-label="${t('plus')}"${l.qty>19?' disabled':''}>${ic('plus')}</button></span><button class="tlink" data-a="rm" data-k="${k}">${t('remove')}</button></p></div></li>`}).join('')}</ul></div>
  <footer class="sh-f">${totalRow(S.bag)}<button class="btn full" data-a="toorder"${bad?' disabled':''}>${t('order')}</button></footer>`}
function shOrder(){const d=S.draft,del=d.method!=='pickup';
 return head(t('order'),'tobag')+`<form class="sh-b of" id="of" novalidate>
  <label for="f-name">${t('name')}</label><input id="f-name" name="name" autocomplete="name" maxlength="60" value="${esc(d.name)}"><p class="err" id="e-name" hidden></p>
  <label for="f-phone">${t('phone')}</label><div class="tel"><span>+998</span><input id="f-phone" name="phone" type="tel" inputmode="numeric" autocomplete="tel-national" placeholder="90 123 45 67" maxlength="14" value="${esc(d.phone)}"></div><p class="err" id="e-phone" hidden></p>
  <fieldset class="seg"><legend class="vh">${t('delivery')} / ${t('pickup')}</legend>${['delivery','pickup'].map(m=>`<label><input type="radio" name="method" value="${m}"${d.method===m?' checked':''}><span>${t(m)}</span></label>`).join('')}</fieldset>
  <div id="f-del"${del?'':' hidden'}><label for="f-address">${t('address')}</label><input id="f-address" name="address" autocomplete="street-address" maxlength="400" value="${esc(d.address)}"><p class="err" id="e-address" hidden></p></div>
  <p class="hint" id="f-pick"${del?' hidden':''}>${t('pickAt')}: ${esc(nm(F.addr))}</p>
  <label for="f-comment">${t('comment')} <small>${t('optional')}</small></label><textarea id="f-comment" name="comment" rows="2" maxlength="500">${esc(d.comment)}</textarea></form>
  <footer class="sh-f">${totalRow(S.bag)}<p class="err" id="e-send" role="alert" hidden></p><button class="btn full" type="submit" form="of" id="send">${t('sendOrder')}</button><p class="hint center">${t('noPay')} ${t('willCall')}.</p></footer>`}
const shDone=d=>head(t('thanks'),'',1)+`<div class="sh-b done"><p class="done-h">${t('thanks')}</p>${d.note?`<p>${esc(d.note)}</p>`:''}<p class="done-l">${t('orderNo')}</p><p class="done-r">${esc(d.rec.ref)}</p><p>${t('willCall')}.</p><a class="btn" href="#/orders">${t('track')}</a></div>`;
function shSizes(){const d=S.sheet.d,live=d.items.filter(x=>!x.off);
 return head(t('sizes'))+`<div class="sh-b"><ul class="zl">${d.items.map((x,i)=>{const p=P[x.pid];
  return `<li><span class="bl-ph">${img(firstPhoto(p,x.v),SZ.thumb,'')}</span><div><b>${esc(nm(p))}</b><small>${[p.models?nm(varOf(p,x.v).name):colName(x.v),x.off?t('out'):fmt(priceOf(p,x.v))].filter(Boolean).join(' · ')}</small>${x.off||noSize(p)?'':chips(p,x.v,x.size,'sz',`data-i="${i}"`)}</div></li>`}).join('')}</ul>
  <p class="hint">${d.items.some(x=>x.size===ASK)?t('dkHint'):STORE.demoSizes?t('szDemo'):''}</p></div>
  <footer class="sh-f">${totalRow(live.map(x=>({pid:x.pid,v:x.v,qty:1})))}<p class="err" id="e-sz" role="alert" hidden></p><button class="btn full" data-a="addsel"${live.length?'':' disabled'}>${t('addBag')}</button></footer>`}
function shNotify(){const d=S.sheet.d,p=P[d.pid],outs=sizesOf(p).filter(s=>isOut(p.id,d.v,s));
 if(d.done)return head(t('notify'))+`<div class="sh-b done"><p>${t('ntDone')}</p><button class="btn" data-a="close">${t('close')}</button></div>`;
 if(!outs.includes(d.size))d.size=outs[0]||'';
 return head(t('notify'))+`<form class="sh-b of" id="nf" novalidate><p><b>${esc(nm(p))}</b><br>${esc(p.models?nm(varOf(p,d.v).name):colName(d.v))}</p>
  ${noSize(p)?'':`<div class="chips" role="group" aria-label="${t('size')}">${outs.map(s=>`<button type="button" class="chip" data-a="nsz" data-s="${esc(s)}" aria-pressed="${d.size===s}">${esc(s)}</button>`).join('')}</div>`}
  <label for="n-name">${t('ntName')}</label><input id="n-name" autocomplete="name" maxlength="60" value="${esc(d.name!=null?d.name:S.draft.name)}">
  <label for="n-contact">${t('ntContact')}</label><input id="n-contact" maxlength="60" value="${esc(d.contact!=null?d.contact:S.draft.phone?'+998 '+S.draft.phone:'')}"><p class="err" id="e-contact" hidden></p></form>
  <footer class="sh-f"><button class="btn full" type="submit" form="nf">${t('ntSend')}</button></footer>`}
function drawSheet(){if(!S.sheet)return;const v=S.sheet.view;sheet.innerHTML=v==='bag'?shBag():v==='order'?shOrder():v==='done'?shDone(S.sheet.d):v==='sizes'?shSizes():shNotify();sheet.dataset.view=v}
function openSheet(view,d){if(!S.sheet)S.opener=document.activeElement;S.sheet={view,d:d||{}};S.tk++;drawSheet();ov.hidden=false;document.body.classList.add('lock');
 requestAnimationFrame(()=>requestAnimationFrame(()=>ov.classList.add('on')));sheet.scrollTop=0;sheet.focus({preventScroll:true})}
function closeSheet(noFocus){if(!S.sheet)return;S.sheet=null;const tk=++S.tk;ov.classList.remove('on');document.body.classList.remove('lock');
 const end=()=>{if(tk===S.tk){ov.hidden=true;sheet.innerHTML=''}};RM?end():setTimeout(end,520);
 if(!noFocus&&S.opener&&document.contains(S.opener))S.opener.focus({preventScroll:true});S.opener=null}
function showErr(id,msg){const e=$('#'+id);if(!e)return;e.textContent=msg||'';e.hidden=!msg}

/* ---------- sending an order ---------- */
function normPhone(v){let d=String(v||'').replace(/\D/g,'');if(d.length===12&&d.startsWith('998'))d=d.slice(3);if(d.length!==9)return {ok:false};
 return {ok:true,loc:d,show:'+998 '+d.slice(0,2)+' '+d.slice(2,5)+' '+d.slice(5,7)+' '+d.slice(7)}}
const fmtPhone=v=>{let d=String(v||'').replace(/\D/g,'');if(d.length>9&&d.startsWith('998'))d=d.slice(3);d=d.slice(0,9);return [d.slice(0,2),d.slice(2,5),d.slice(5,7),d.slice(7)].filter(Boolean).join(' ')};
/* iPhones before iOS 15.4 have no crypto.randomUUID */
const uuid=()=>crypto.randomUUID?crypto.randomUUID():'10000000-1000-4000-8000-100000000000'.replace(/[018]/g,c=>(c^crypto.getRandomValues(new Uint8Array(1))[0]&15>>c/4).toString(16));
const okey=o=>JSON.stringify([o.name,o.phone,o.method,o.address,o.comment,o.lines]);
const REFP=STORE.ref||'OM';
function record(o,id){return {ref:REFP+'-'+id.replace(/-/g,'').slice(0,6).toUpperCase(),ph4:o.ph4,at:Date.now(),st:'new',method:o.method,
 lines:o.lines.map(l=>Object.assign({pid:l.pid,v:l.v,size:l.size,qty:l.qty,n:nm(P[l.pid])},priceOf(P[l.pid],l.v)))}}
function keepOrder(rec){S.orders=[rec].concat(S.orders.filter(x=>x.ref!==rec.ref)).slice(0,20);LS.set('orders',S.orders)}
/* something was changed after a send whose answer never came: first ask whether that order arrived */
async function prevCheck(key){if(!API||!S.pend||S.pend.key===key)return;const st=await status(S.pend.rec.ref,S.pend.rec.ph4);
 if(st!=='gone'){const e=Error('prev');e.rec=Object.assign({},S.pend.rec,{st});throw e}S.pend=null;LS.del('pend')}
async function post(o,key){
 if(!S.pend||S.pend.key!==key)S.pend={key,id:uuid(),at:Date.now(),rec:null}; /* the same order keeps its id, so a retry never makes a second one */
 if(!S.pend.rec)S.pend.rec=record(o,S.pend.id);LS.set('pend',S.pend);const rec=S.pend.rec;
 if(!API)return rec;
 const items=o.lines.map(l=>{const p=P[l.pid];return {pid:p.id,cv:l.v||'',n:nm(p),a:'',m:p.models?modelName(p,l.v):'',c:p.models?'':colName(l.v),s:sizeText(l.size),q:l.qty,p:fmt(lineSum(l))}});
 const row={id:S.pend.id,ref:rec.ref,lang:S.lang,name:o.name,phone:o.phone,method:o.method,address:o.address,comment:o.comment,pin:null,items,total:fmt(sum(o.lines)).slice(0,60)};
 const c=new AbortController(),tm=setTimeout(()=>c.abort(),15000);
 try{const r=await fetch(tbl('orders'),{method:'POST',signal:c.signal,headers:hdr({Prefer:'return=minimal'}),body:JSON.stringify(row)});
  if(!r.ok&&r.status!==409){const x=await r.text().catch(()=>'');throw Error(/sold_out/.test(x)?'sold':'net')} /* 409: it already arrived */
 }finally{clearTimeout(tm)}
 return rec}
function sendBtn(){const b=$('#send');if(b){b.disabled=S.busy;b.textContent=t(S.busy?'sending':'sendOrder')}}
async function send(){if(S.busy||!S.bag.length)return;const d=S.draft,ph=normPhone(d.phone),e={};
 if(!d.name.trim())e.name=t('eName');if(!ph.ok)e.phone=t('ePhone');if(d.method==='delivery'&&d.address.trim().length<3)e.address=t('eAddr');
 ['name','phone','address'].forEach(k=>{showErr('e-'+k,e[k]);const f=$('#f-'+k);f&&f.setAttribute('aria-invalid',e[k]?'true':'false')});
 const bad=Object.keys(e)[0];if(bad){$('#f-'+bad).focus();return}
 const o={name:d.name.trim().slice(0,60),phone:ph.show,ph4:ph.loc.slice(-4),method:d.method,address:d.method==='delivery'?d.address.trim().slice(0,400):'',comment:d.comment.trim().slice(0,500),lines:S.bag.map(l=>Object.assign({},l))},key=okey(o);
 S.busy=true;showErr('e-send','');sendBtn();cap('checkout_submit',{lang:S.lang});
 try{await prevCheck(key);await Promise.race([loadStock(),wait(2500)]);
  /* a retry of an order that may already have arrived must not be stopped by the stock it took itself */
  if(!(S.pend&&S.pend.key===key)&&o.lines.some(short))throw Error('sold');
  const rec=await post(o,key);S.pend=null;LS.del('pend');keepOrder(rec);cap('order_placed',{ref:rec.ref,total:fmt(sum(o.lines)),lang:S.lang});
  S.bag=[];saveBag();counts();d.comment='';LS.set('draft',d);S.busy=false;openSheet('done',{rec});
 }catch(x){S.busy=false;
  if(x.message==='prev'){S.pend=null;LS.del('pend');keepOrder(x.rec);
   /* the same pieces are already on their way: the bag is emptied, so they are not ordered twice by mistake */
   const same=a=>JSON.stringify(a.map(l=>[l.pid,l.v,l.size,l.qty]));if(same(x.rec.lines)===same(S.bag)){S.bag=[];saveBag();counts()}
   openSheet('done',{rec:x.rec,note:t('ePrev',{r:x.rec.ref})});return}
  if(x.message==='sold'){S.pend=null;LS.del('pend');loadStock();openSheet('bag',{sold:1});return}
  sendBtn();showErr('e-send',t('eSend'))}}
function validContact(v){const s=String(v||'').trim();if(/^@[A-Za-z0-9_]{3,40}$/.test(s))return s;const p=normPhone(s);return p.ok?p.show:''}

/* ---------- what a tap does ---------- */
const copyText=s=>navigator.clipboard&&isSecureContext?navigator.clipboard.writeText(s):new Promise((ok,no)=>{const a=document.createElement('textarea');a.value=s;a.setAttribute('readonly','');a.style.cssText='position:fixed;top:0;left:0;opacity:0';document.body.append(a);a.select();const done=document.execCommand('copy');a.remove();done?ok():no()});
let toastT=0;const toast=m=>{const e=$('#toast');if(!e)return;e.textContent=m;e.hidden=false;clearTimeout(toastT);toastT=setTimeout(()=>{e.hidden=true},2000)};
const A={
 zoom(el){const p=P[parse().id],g=$('.gal');if(!p||!g||!window.omcZoom)return;const a=photosOf(p,selOf(p).v).filter(id=>PHOTOS[id]),m=$$('figure img',g),sharp=m.some(x=>/\.avif$/.test(x.currentSrc));cap('zoom',{id:p.id,photo:a[+el.dataset.i]});
  omcZoom({n:a.length,at:+el.dataset.i,alt:nm(p),box:k=>(PHOTOS[a[k]]||[])[4]?[0,0,1,1]:((window.FIT||{})[a[k]]||[0,0,1000,1000]).map(n=>n/1000),t:{close:t('close'),prev:t('zPrev'),next:t('zNext'),zin:t('zoom'),zout:t('zOut'),hint:LS.get('zoomed',0)<2?t('zHint'):''},
   src:k=>{const q=PHOTOS[a[k]],w=q[3]||q[2],z=((window.FIT||{})[a[k]]||[])[4];return sharp&&q[2]?{low:av(q,'s'),mid:m[k]&&m[k].complete&&m[k].currentSrc||av(q,'l'),big:av(q,z?'z':q[3]?'x':'l'),cut:z?omcCut(a[k]):null,full:z?w*2:w}:{mid:q[0],full:720}},
   done:i=>{if(g.scrollWidth>g.clientWidth+4&&g.children[i])g.scrollLeft=g.children[i].offsetLeft-g.offsetLeft}});LS.set('zoomed',Math.min(9,LS.get('zoomed',0)+1))},
 share(el){const k=el.dataset.k,id=el.dataset.id,o=k==='l'?LOOK[id]:P[id];if(!o)return;
  const url=location.href.split('#')[0]+(k==='l'?'#/look/'+id:'#/p/'+id+(variants(o).length>1?'/'+selOf(o).v:''));
  cap('share',{kind:k==='l'?'look':'product',id});
  if(navigator.share){navigator.share({title:nm(o)+' · '+STORE.name,text:nm(o),url}).catch(()=>{});return}
  copyText(url).then(()=>toast(t('copied'))).catch(()=>{})},
 lang(el){S.lang=el.dataset.l;LS.set('lang',S.lang);render({keep:true});drawSheet()},
 bag(){openSheet('bag')},close(){closeSheet()},tobag(){openSheet('bag')},
 toorder(){if(S.bag.length){openSheet('order');const f=$(S.draft.name?'#f-phone':'#f-name');if(f&&matchMedia('(min-width:900px)').matches)f.focus()}},
 save(el){const id=el.dataset.id,i=S.saved.indexOf(id);if(i<0)S.saved.unshift(id);else S.saved.splice(i,1);LS.set('saved',S.saved);
  if(parse().page==='saved'&&i>=0){render({keep:true});return}
  $$(`.sv[data-id="${id}"]`).forEach(b=>{b.setAttribute('aria-pressed',i<0);const s=$('span',b);if(s)s.textContent=t(i<0?'savedOne':'save')})},
 qty(el){const l=S.bag.find(x=>lkey(x)===el.dataset.k);if(!l)return;l.qty=Math.min(20,Math.max(1,l.qty+(+el.dataset.d)));saveBag();counts();redraw(el)},
 rm(el){S.bag=S.bag.filter(x=>lkey(x)!==el.dataset.k);saveBag();counts();drawSheet();sheet.focus({preventScroll:true})},
 pv(el){const p=P[parse().id];if(!p)return;const s=selOf(p);s.v=el.dataset.v;selOf(p);$('#pp-g').innerHTML=gallery(p,s.v);drawBuy(p,1)},
 side(el){const p=P[parse().id];if(!p)return;const s=selOf(p);s.side=+el.dataset.s;const g=$('#pp-g');g.innerHTML=gallery(p,s.v);drawBuy(p,1);if(g.getBoundingClientRect().bottom<innerHeight*.45)g.scrollIntoView({block:'start',behavior:RM?'auto':'smooth'})}, /* on a phone: show the photo that changed */
 psz(el){const p=P[parse().id];if(!p)return;selOf(p).size=el.dataset.s;rememberSize(p,el.dataset.s);drawBuy(p,1)},
 add(el){const p=P[el.dataset.id],s=selOf(p);if(!s.size){showErr('pp-e',t('pickSize'));const c=$('#buy .chip:not([disabled])');c&&c.focus();return}
  addLines([{pid:p.id,v:s.v,size:s.size,qty:1}]);openSheet('bag')},
 dot(el){const ph=el.closest('.lb-ph'),card=$('.dotcard',ph.parentNode),was=el.getAttribute('aria-expanded')==='true';
  $$('.dot',ph).forEach(d=>d.setAttribute('aria-expanded','false'));$$('.pcs li',el.closest('.lb')).forEach((li,i)=>li.classList.toggle('on',!was&&i===+el.dataset.i));if(was){card.hidden=true;return}
  const L=LOOK[el.dataset.l],x=L.slots.filter(s=>P[s.pid])[+el.dataset.i],p=P[x.pid],out=varOut(p,x.color);el.setAttribute('aria-expanded','true');
  card.innerHTML=`<a class="bl-ph" href="#/p/${p.id}/${x.color}">${img(firstPhoto(p,x.color),SZ.thumb,'')}</a><div><a href="#/p/${p.id}/${x.color}"><b>${esc(nm(p))}</b></a><small>${out?t('out'):fmt(priceOf(p,x.color))}</small></div><button class="btn sm" data-a="addone" data-id="${p.id}" data-v="${x.color}"${out?' disabled':''}>${t('add')}</button>`;card.hidden=false},
 addone(el){const p=P[el.dataset.id],v=el.dataset.v;if(noSize(p)){addLines([{pid:p.id,v,size:ONE,qty:1}]);openSheet('bag');return}
  openSheet('sizes',{items:[{pid:p.id,v,size:startSize(p,v),off:varOut(p,v)}]})},
 addlook(el){const L=LOOK[el.dataset.l];openSheet('sizes',{items:L.slots.filter(s=>P[s.pid]).map(s=>{const p=P[s.pid];return {pid:p.id,v:s.color,size:startSize(p,s.color),off:varOut(p,s.color)}})})},
 sz(el){const d=S.sheet.d,x=d.items[+el.dataset.i];x.size=el.dataset.s;rememberSize(P[x.pid],x.size);
  /* one answer fills every piece of the same kind that has no size yet */
  d.items.forEach(y=>{if(!y.size&&!y.off&&groupOf(P[y.pid])===groupOf(P[x.pid]))y.size=startSize(P[y.pid],y.v)});redraw(el)},
 addsel(){const d=S.sheet.d,live=d.items.filter(x=>!x.off);if(live.some(x=>!x.size)){showErr('e-sz',t('pickSize'));return}
  addLines(live.map(x=>({pid:x.pid,v:x.v,size:x.size,qty:1})));openSheet('bag')},
 notify(el){const p=P[el.dataset.id];openSheet('notify',{pid:p.id,v:selOf(p).v,size:''})},
 nsz(el){const d=S.sheet.d;d.size=el.dataset.s;d.name=$('#n-name').value;d.contact=$('#n-contact').value;redraw(el)}
};
/* redraw the sheet and put the focus back on the button that was pressed */
function redraw(el){const q=`[data-a="${el.dataset.a}"]`+['k','d','i','s'].filter(k=>el.dataset[k]!=null).map(k=>`[data-${k}="${CSS.escape(el.dataset[k])}"]`).join(''),y=$('.sh-b',sheet).scrollTop;
 drawSheet();const b=$('.sh-b',sheet);if(b)b.scrollTop=y;const e=$(q,sheet);(e&&!e.disabled?e:sheet).focus({preventScroll:true})}

document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#/"]');if(a){byClick=true;if(a.getAttribute('href')===(location.hash||'#/')){closeSheet(1);render()}return}
 const el=e.target.closest('[data-a]');if(el&&A[el.dataset.a]&&!el.disabled){e.preventDefault();A[el.dataset.a](el)}});
document.addEventListener('submit',e=>{e.preventDefault();if(e.target.id==='of')send();
 else if(e.target.id==='nf'){const d=S.sheet.d,c=validContact($('#n-contact').value),name=$('#n-name').value.trim().slice(0,60);if(!c){showErr('e-contact',t('eContact'));$('#n-contact').focus();return}
  if(API)fetch(tbl('notify'),{method:'POST',headers:hdr({Prefer:'return=minimal'}),body:JSON.stringify({pid:d.pid,color:d.v||'',size:d.size||ONE,name,contact:c,lang:S.lang})}).catch(()=>{});
  d.done=1;drawSheet();sheet.focus({preventScroll:true})}});
document.addEventListener('input',e=>{const f=e.target;if(!f.closest||!f.closest('#of'))return;
 if(f.name==='phone'){const v=fmtPhone(f.value);if(v!==f.value)f.value=v}
 if(f.name==='method'){$('#f-del').hidden=f.value!=='delivery';$('#f-pick').hidden=f.value==='delivery'}
 if(f.name in S.draft){S.draft[f.name]=f.value;LS.set('draft',S.draft)}
 if(f.getAttribute('aria-invalid')==='true'){f.setAttribute('aria-invalid','false');showErr('e-'+f.name,'')}});
document.addEventListener('keydown',e=>{if(!S.sheet)return;if(e.key==='Escape'){closeSheet();return}
 if(e.key==='Tab'){const f=$$('a[href],button:not([disabled]),input:not([type=hidden]),textarea',sheet).filter(x=>x.offsetParent!==null);if(!f.length)return;
  const a=f[0],z=f[f.length-1];if(e.shiftKey&&(document.activeElement===a||document.activeElement===sheet)){e.preventDefault();z.focus()}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus()}}});
addEventListener('hashchange',()=>{pos[curHash]=scrollY;curHash=location.hash;closeSheet(1);render();app.focus({preventScroll:true})});
let tick=false;addEventListener('scroll',()=>{if(!tick){tick=true;requestAnimationFrame(()=>{tick=false;onScroll()})}},{passive:true});
addEventListener('resize',onScroll);
document.addEventListener('visibilitychange',()=>{if(!document.hidden){loadStock();loadSite();if(parse().page==='orders')refreshOrders()}});
if('scrollRestoration' in history)history.scrollRestoration='manual';

render();loadStock();loadSite();setInterval(()=>{if(!document.hidden){loadStock();loadSite()}},30000);
/* weak internet: sw.js keeps the shop's own files; after a few seconds it also gets the small catalogue photos (not when the phone asks to save data) */
if('serviceWorker' in navigator&&/^https?:$/.test(location.protocol))addEventListener('load',()=>{navigator.serviceWorker.register('sw.js').then(()=>navigator.serviceWorker.ready).then(r=>{const c=navigator.connection;
 if(r.active&&!(c&&c.saveData))setTimeout(()=>{const sharp=[...document.images].some(m=>/\.avif$/.test(m.currentSrc));r.active.postMessage({warm:[...new Set(Object.keys(PHOTOS).filter(k=>/-1$/.test(k)).map(k=>sharp&&PHOTOS[k][2]?av(PHOTOS[k],'s'):PHOTOS[k][1]))]})},4000)}).catch(()=>{})});
})();
