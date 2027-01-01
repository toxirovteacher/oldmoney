/* Old Money Club, the phone app look ("Klub"). Plain JavaScript, no libraries.
   Every name, price, photo and shop fact comes from ../store.js and ../photos.js; nothing about the shop is invented here.
   Orders go to <prefix>_orders in the format the owner page reads. The order logic is the same as in ../v4.js. */
(function(){
'use strict';
const STORE=window.STORE,PHOTOS=window.PHOTOS||{},API=STORE.server||null,F=STORE.facts,R=window.OMC_R||'../'; /* R: where v4/ is, seen from the page that opened the app */
const LOGO=R+'img/logo-gold.svg'; /* the owner's own logo, traced from his file */
const $=(s,r)=>(r||document).querySelector(s),$$=(s,r)=>[...(r||document).querySelectorAll(s)];
const app=$('#app');
const NB='\u00a0',ONE='Standart',ASK='?'; /* ONE: the size of things without sizes; ASK: "I don't know my size" */

/* ---------- words ---------- */
const T={uz:{
 home:'Bosh sahifa',col:'Kolleksiya',brands:'Brendlar',side:'Ikki tomonlama',side1:'1-tomoni',side2:'2-tomoni',looks:'Obrazlar',visit:'Do‘konga kelish',saved:'Saqlanganlar',bag:'Savat',orders:'Buyurtmalarim',
 seeCol:'Kolleksiyani ko‘rish',allLooks:'Barcha obrazlar',all:'Hammasi',allN:'Hammasini ko‘rish · {n}',
 add:'Qo‘shish',addBag:'Savatga qo‘shish',addLook:'Butun obrazni savatga qo‘shish',more:'Batafsil',
 size:'O‘lcham',color:'Rang',model:'Turi',dontKnow:'Bilmayman',helpSize:'do‘kon aniqlaydi',
 dkHint:'Do‘kon qo‘ng‘iroq qilib, o‘lchamni tanlashga yordam beradi.',szDemo:'O‘lchamingiz borligini do‘kon qo‘ng‘iroqda tasdiqlaydi.',
 pickSize:'O‘lchamni tanlang.',out:'Tugagan',notify:'Kelganda xabar berish',askTg:'Telegramda so‘rash',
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
 dkHint:'Бутик позвонит и поможет подобрать размер.',szDemo:'Наличие вашего размера бутик подтвердит по телефону.',
 pickSize:'Выберите размер.',out:'Нет в наличии',notify:'Сообщить о поступлении',askTg:'Спросить в Telegram',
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
const COL=STORE.colors,LK=STORE.looks.length>0; /* LK: with no looks in store.js every link to the looks is hidden */
const S={lang:LS.get('lang',null),bag:[],saved:[],sizes:LS.get('sizes',{})||{},orders:[],draft:null,pend:null,stock:{},sel:{},seen:[],sale:LS.get('sale',!!(STORE.sale&&STORE.sale.on)),sheet:null,opener:null,tk:0,busy:false};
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
/* the picture on a man for a product card, by the first picture of the colour; pieces without one keep the flat picture */
const WORN={'1-26a-1':'1-26a-2','1-26b-1':'1-26b-2','1-25a-1':'1-25a-2','1-25b-1':'1-25b-2','1-19a-1':'1-19a-2','1-19b-1':'1-19b-2','1-21a-1':'1-21a-2','1-21b-1':'1-21b-2','1-24a-1':'1-24a-2','1-24b-1':'1-24b-2','1-20a-1':'1-20a-2','1-20b-1':'1-20b-2','1-22-1':'1-22-2','1-18-1':'1-18-2','1-17-1':'1-17-2','1-27a-1':'1-27a-2','1-27b-1':'1-27b-2','1-23a-1':'1-23a-2','1-23b-1':'1-23b-2','1-23c-1':'1-23c-2','1-01b-1':'1-01b-4','1-01a-1':'1-01a-4','1-05-1':'1-05-4','1-06-1':'1-06-4','1-04-1':'1-04-4','1-02a-1':'1-02a-4','1-02b-1':'1-02b-4','1-02c-1':'1-02c-4','1-03-1':'1-03-4','1-07-1':'1-07-4','1-08a-1':'1-08a-4','1-08b-1':'1-08b-4','1-09a-1':'1-09a-4','1-09b-1':'1-09b-4','1-10b-1':'1-10b-4','1-10a-1':'1-10a-4','1-13-1':'1-13-4','1-11-1':'1-11-4','1-12-1':'1-12-4','1-14-1':'1-14-4','1-14b-1':'1-14b-2','1-15-1':'1-15-4','1-16-1':'1-16-4','1-16b-1':'1-16b-2','2-07-1':'2-07-4','2-01c-1':'2-01c-4','2-01a-1':'2-01a-4','2-01b-1':'2-01b-4','2-01d-1':'2-01d-4','2-02-1':'2-02-4','2-03-1':'2-03-4','2-03b-1':'2-03b-4','2-04-1':'2-04-4','2-05a-1':'2-05a-4','2-05b-1':'2-05b-4','2-06-1':'2-06-4','2-06b-1':'2-06b-4','2-06c-1':'2-06c-4','2-06d-1':'2-06d-4','2-06e-1':'2-06e-4','3-01a-1':'3-01a-4','3-01b-1':'3-01b-4','3-01c-1':'3-01c-4','3-01d-1':'3-01d-4','3-02b-1':'3-02b-4','3-02a-1':'3-02a-4','3-02c-1':'3-02c-4','3-04a-1':'3-04a-4','3-04b-1':'3-04b-4','3-04c-1':'3-04c-4','3-04d-1':'3-04d-4','3-04e-1':'3-04e-4','3-04f-1':'3-04f-4','3-06a-1':'3-06a-5','3-06b-1':'3-06b-5','3-06c-1':'3-06c-4','3-08-1':'3-08-5','4-01a-1':'4-01a-5','4-01b-1':'4-01b-5','4-01c-1':'4-01c-5','4-01d-1':'4-01d-4','4-02a-1':'4-02a-5','4-02b-1':'4-02b-5','4-02c-1':'4-02c-5','4-03-1':'4-03-4','4-04-1':'4-04-4','4-05a-1':'4-05a-4','4-05b-1':'4-05b-4','4-05c-1':'4-05c-4','4-05d-1':'4-05d-4'};
const modelName=(p,v)=>{const x=varOf(p,v);return x&&p.models?'№'+NB+x.n+' — '+nm(x.name):''};
const colName=v=>COL[v]?nm(COL[v]):'';
const sizeText=s=>s===ASK?t('helpSize'):s;
/* what is written next to a piece in the bag and in an order */
function detail(l){const p=P[l.pid],a=[p.models?modelName(p,l.v):colName(l.v)];if(l.size!==ONE)a.push(t('size')+': '+sizeText(l.size));return a.filter(Boolean).join(' · ')}

/* ---------- brands: the name as it stands on the piece's label (`brand` in store.js) ---------- */
const bid=b=>b.toLowerCase().replace(/[^a-z0-9]+/g,'-'),bnm=b=>esc(b.replace(/'/g,'’')),BRANDS={};
STORE.products.forEach(p=>{if(p.brand)(BRANDS[bid(p.brand)]=BRANDS[bid(p.brand)]||{name:p.brand,list:[]}).list.push(p)});
const brandLn=p=>p.brand?`<p class="br"><a href="#/brand/${bid(p.brand)}">${bnm(p.brand)}</a></p>`:'';

/* ---------- prices (the only place they are worked out) ---------- */
const num=n=>String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g,NB);
/* fullPrice: the original price. priceOf: what the piece costs now; in a sale `was` is the original price, crossed out next to it */
const SALE=STORE.sale||null;
const saleOf=p=>SALE&&S.sale?(SALE.pid&&SALE.pid[p.id])||(SALE.by&&SALE.by[p.cat])||0:0;
function priceOf(p,v){const f=fullPrice(p,v),s=saleOf(p);if(!s||(!f.ask&&f.max<=s))return f;return f.ask?{min:s,max:s}:{min:s,max:s,was:f}}
const wasNum=(r,q)=>r.was?(r.was.min===r.was.max?num(r.was.min*(q||1)):num(r.was.min*(q||1))+' – '+num(r.was.max*(q||1))):'';
const was=(r,q)=>r.was?`<s class="was n"><span class="vh">${t('wasP')}: </span>${wasNum(r,q)}</s>`:'';
const cut4=lines=>lines.reduce((a,l)=>{const r=l.min!=null?l:priceOf(P[l.pid],l.v);return a+(r.was?(r.was.min-r.min)*l.qty:0)},0); /* how much the sale takes off */
function fullPrice(p,v){if(v&&p.ask&&p.ask.includes(v))return {min:0,max:0,ask:1};const m=p.models&&p.models.find(x=>x.id===v);if(m&&m.price)return {min:m.price,max:m.price};
 if(p.pc){const a=p.colors.map(c=>p.pc[c]||p.price);return v?{min:p.pc[v]||p.price,max:p.pc[v]||p.price}:{min:Math.min(...a),max:Math.max(...a)}} /* pc: a colour with its own price */
 return p.price?{min:p.price,max:p.priceTo||p.price}:{min:0,max:0,ask:1}} /* no price given: the shop is asked, never 0 so'm */
function fmt(r){if(r.ask)return r.max?fmt({min:r.min,max:r.max})+' + '+t('askP').toLowerCase():t('askP');
 return (r.min===r.max?num(r.min):num(r.min)+' – '+num(r.max))+NB+t('cur')}
function sum(lines){let min=0,max=0,ask=0,n=0;lines.forEach(l=>{const r=l.min!=null?l:priceOf(P[l.pid],l.v);min+=r.min*l.qty;max+=r.max*l.qty;if(r.ask)ask=1;n+=l.qty});return {min,max,ask,n}}
const lineSum=l=>sum([l]);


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
async function loadSite(){if(!API||!SALE)return;
 try{const r=await fetch(rpc('site'),{method:'POST',headers:hdr(),body:'{}'});if(!r.ok)return;const x=await r.json();if(!x||typeof x.sale!=='boolean')return;
  LS.set('sale',x.sale);if(x.sale!==S.sale){S.sale=x.sale;stockChanged()}}catch(e){}}

/* ---------- bag, saved, sizes ---------- */
const lkey=l=>[l.pid,l.v,l.size].join('|');
function cleanLine(l){if(!l||!P[l.pid])return null;const p=P[l.pid],v=varOf(p,l.v);if(!v)return null;
 const size=noSize(p)?ONE:(l.size===ASK||p.sizes.includes(l.size))?l.size:'';if(!size)return null;
 return {pid:p.id,v:v.id,size,qty:Math.min(20,Math.max(1,l.qty|0||1))}}
S.bag=(LS.get('bag',[])||[]).map(cleanLine).filter(Boolean);
S.saved=(LS.get('saved',[])||[]).filter(id=>P[id]);
S.seen=(LS.get('seen',[])||[]).filter(x=>x&&P[x.p]).slice(0,12);
S.orders=(LS.get('orders',[])||[]).filter(o=>o&&typeof o.ref==='string'&&Array.isArray(o.lines)).slice(0,20);
S.draft=Object.assign({name:'',phone:'',method:'delivery',address:'',comment:''},LS.get('draft',{})||{});
{const k=LS.get('pend',null);S.pend=k&&typeof k.id==='string'&&typeof k.key==='string'&&Date.now()-k.at<864e5?k:null}
const saveBag=()=>LS.set('bag',S.bag);
const bagCount=()=>S.bag.reduce((a,l)=>a+l.qty,0);
function addLines(ls){ls.forEach(l=>{const f=S.bag.find(c=>lkey(c)===lkey(l));if(f)f.qty=Math.min(20,f.qty+l.qty);else S.bag.push(l)});
 saveBag();counts();cap('add_to_cart',{items:ls.length,products:ls.map(l=>l.pid)})}
function rememberSize(p,s){const g=groupOf(p);if(g&&s){S.sizes[g]=s;LS.set('sizes',S.sizes)}}
function startSize(p,v){if(noSize(p))return isOut(p.id,v,ONE)?'':ONE;const s=S.sizes[groupOf(p)];if(varOut(p,v))return '';
 return s&&p.sizes.includes(s)&&!isOut(p.id,v,s)?s:''}
function counts(){const n=bagCount();$$('[data-count]').forEach(e=>{e.textContent=n;e.hidden=!n})}

function parse(){const a=(location.hash||'#/').replace(/^#\/?/,'').split('/').filter(Boolean).map(x=>{try{return decodeURIComponent(x)}catch(e){return x}});return {page:a[0]||'home',id:a[1]||'',sub:a[2]||''}}
const lookTotal=L=>sum(L.slots.filter(s=>P[s.pid]).map(s=>({pid:s.pid,v:s.color,qty:1})));
function selOf(p){let s=S.sel[p.id];const vs=variants(p);
 if(!s)s=S.sel[p.id]={v:(vs.find(x=>!varOut(p,x.id))||vs[0]).id,size:''};
 if(!vs.some(x=>x.id===s.v))s.v=vs[0].id;
 if(!s.size||(s.size===ASK?varOut(p,s.v):isOut(p.id,s.v,s.size)))s.size=startSize(p,s.v);
 return s}

const FINAL=['delivered','cancelled','gone'];
const stOf=o=>o.st==='accepted'?'called':o.st;
const stName=o=>{const k=stOf(o);return t(o.method==='pickup'&&(k==='packed'||k==='delivered')?'sp_'+k:'st_'+k)};
const steps=m=>m==='pickup'?['new','called','packed','delivered']:['new','called','packed','shipped','delivered'];
const when=at=>{const d=new Date(at),z=n=>String(n).padStart(2,'0');return z(d.getDate())+'.'+z(d.getMonth()+1)+'.'+d.getFullYear()+', '+z(d.getHours())+':'+z(d.getMinutes())};
async function status(ref,ph4){const q=await fetch(rpc('order_status'),{method:'POST',headers:hdr(),body:JSON.stringify({p_ref:ref,p_phone4:ph4})});if(!q.ok)throw Error('net');const a=await q.json();if(!Array.isArray(a))throw Error('net');return a[0]?a[0].status:'gone'}
let trackT=null;
function showErr(id,msg){const e=$('#'+id);if(!e)return;e.textContent=msg||'';e.hidden=!msg}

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
function validContact(v){const s=String(v||'').trim();if(/^@[A-Za-z0-9_]{3,40}$/.test(s))return s;const p=normPhone(s);return p.ok?p.show:''}
const copyText=s=>navigator.clipboard&&isSecureContext?navigator.clipboard.writeText(s):new Promise((ok,no)=>{const a=document.createElement('textarea');a.value=s;a.setAttribute('readonly','');a.style.cssText='position:fixed;top:0;left:0;opacity:0';document.body.append(a);a.select();const done=document.execCommand('copy');a.remove();done?ok():no()});
let toastT=0;const toast=m=>{const e=$('#toast');if(!e)return;e.textContent=m;e.hidden=false;clearTimeout(toastT);toastT=setTimeout(()=>{e.hidden=true},2000)};

/* ---------- extra words of this look (uz, ru) ---------- */
Object.assign(T.uz,{see:'Ko‘rish',wasP:'Oldingi narxi',saleW:'Chegirma',upper:'Ustki kiyim va poyabzal',lower:'Kardigan, sviter, futbolka',wear:'Shu bilan kiying',alike:'O‘xshash kiyimlar',forYou:'Siz uchun',toBag:'Savatingizga mos',quick:'Tez topish',setOf:'{n} tasi birga',
 search:'Qidirish',lookTag:'OBRAZ',youMay:'Sizga yoqishi mumkin',goOn:'Xaridni davom ettirish',
 phoneH:'Telefon raqamingiz',phoneP:'Do‘kon buyurtmani tasdiqlash uchun shu raqamga qo‘ng‘iroq qiladi.',next:'Davom etish',
 loc:'Joylashuvimni yuborish',locS:'Bir bosishda, yozish shart emas',locOk:'Joylashuv qo‘shildi',locWait:'Aniqlanmoqda…',
 locErr:'Joylashuvni olib bo‘lmadi. Manzilni yozing.',orAddr:'Yoki manzilni yozing',addrMore:'Manzilga qo‘shimcha (uy, mo‘ljal)',
 eAddr2:'Joylashuvni yuboring yoki manzilni yozing.',change:'O‘zgartirish',nothing:'Hech narsa topilmadi',customer:'Mijoz',shop:'Do‘kon',locWord:'Joylashuv',added:'Savatga qo‘shildi',
 together:'Birga olish',both:'Ikkalasi birga',three:'Uchalasi birga',whole:'Butun obraz',o_everyday:'kundalik',o_work:'ish',o_meeting:'uchrashuv',o_meetingL:'uchrashuvlar',o_uni:'o‘qish',o_special:'maxsus kunlar',o_one:'Har kun uchun',o_for:'{x} uchun',o_and:' va '});
Object.assign(T.ru,{see:'Смотреть',wasP:'Прежняя цена',saleW:'Скидка',upper:'Верхняя одежда и обувь',lower:'Кардиганы, свитеры, футболки',wear:'С этим носят',alike:'Похожие вещи',forYou:'Для вас',toBag:'Подойдёт к вашей корзине',quick:'Быстрый поиск',setOf:'{n} вещи вместе',
 search:'Поиск',lookTag:'ОБРАЗ',youMay:'Вам может понравиться',goOn:'Продолжить покупки',
 phoneH:'Ваш номер телефона',phoneP:'Бутик позвонит на этот номер, чтобы подтвердить заказ.',next:'Продолжить',
 loc:'Отправить моё местоположение',locS:'В одно нажатие, писать не нужно',locOk:'Местоположение добавлено',locWait:'Определяем…',
 locErr:'Не удалось определить местоположение. Напишите адрес.',orAddr:'Или напишите адрес',addrMore:'Дополнение к адресу (дом, ориентир)',
 eAddr2:'Отправьте местоположение или напишите адрес.',change:'Изменить',nothing:'Ничего не найдено',customer:'Клиент',shop:'Бутик',locWord:'Местоположение',added:'Добавлено в корзину',
 together:'Купить вместе',both:'Оба вместе',three:'Все три вместе',whole:'Весь образ',o_everyday:'каждого дня',o_work:'работы',o_meeting:'встреч',o_meetingL:'встреч',o_uni:'учёбы',o_special:'особых дней',o_one:'На каждый день',o_for:'Для {x}',o_and:' и '});
Object.assign(T.uz,{profile:'Profil',nameL:'Ismingiz',profP:'Buyurtma berganingizda do‘kon sizga shu ism va raqam orqali murojaat qiladi.',saveP:'Saqlash',savedP:'Saqlandi',pnH:'Buyurtma holati telefoningizga kelsin',pnP:'Tasdiqlandi, yo‘lga chiqdi, yetkazildi: har biri haqida xabar beramiz.',pnB:'Xabarlarni yoqish',pnOk:'Xabarlar yoqildi',pnNo:'Xabarlar yoqilmadi',rvGo:'Baholash',rvH:'Mahsulot qanday?',rvP:'Bahoyingiz do‘konga yordam beradi.',rvStars:'Baho',rvText:'Fikringiz (ixtiyoriy)',rvPhH:'Mahsulot rasmi',rvPhP:'Olgan mahsulotingizni rasmga olib yuboring. 4 tagacha.',rvAdd:'Rasm qo‘shish',rvDel:'O‘chirish',rvSend:'Yuborish',rvBusy:'Yuborilmoqda…',rvNeed:'Yulduzchalardan birini tanlang.',rvFail:'Yuborilmadi. Internetni tekshirib, qayta urining.',rvNotYet:'Buyurtma hali yetkazilmagan.',rvThx:'Rahmat',rvThxP:'Bahoyingiz do‘konga yetib bordi.',rvAskP:'Baholang va rasm yuboring',rvsH:'Xaridorlar fikri',rvAnon:'Xaridor',rvYou:'Sizning bahoyingiz',editP:'O‘zgartirish',profOk:'Ma’lumotlaringiz saqlangan'});
Object.assign(T.ru,{profile:'Профиль',nameL:'Ваше имя',profP:'При заказе бутик обратится к вам по этому имени и номеру.',saveP:'Сохранить',savedP:'Сохранено',pnH:'Новости о заказе на ваш телефон',pnP:'Подтверждён, в пути, доставлен: сообщим о каждом шаге.',pnB:'Включить уведомления',pnOk:'Уведомления включены',pnNo:'Уведомления не включены',rvGo:'Оценить',rvH:'Как вам покупка?',rvP:'Ваша оценка поможет бутику.',rvStars:'Оценка',rvText:'Ваш отзыв (необязательно)',rvPhH:'Фото покупки',rvPhP:'Сфотографируйте полученную вещь. До 4 фото.',rvAdd:'Добавить фото',rvDel:'Удалить',rvSend:'Отправить',rvBusy:'Отправляем…',rvNeed:'Выберите оценку.',rvFail:'Не отправлено. Проверьте интернет и попробуйте ещё раз.',rvNotYet:'Заказ ещё не доставлен.',rvThx:'Спасибо',rvThxP:'Ваша оценка передана в бутик.',rvAskP:'Оцените и пришлите фото',rvsH:'Отзывы покупателей',rvAnon:'Покупатель',rvYou:'Ваша оценка',editP:'Изменить',profOk:'Ваши данные сохранены'});
/* the short line under a look, from the look's own tags in store.js */
const OCC=['everyday','work','meeting','uni','special'];
function lookLine(L){const a=OCC.filter(k=>(L.occ||[]).includes(k));if(!a.length)return '';if(a.length===1&&a[0]==='everyday')return t('o_one');
 const w=a.map((k,i)=>t(k==='meeting'&&i===a.length-1&&a.length>1?'o_meetingL':'o_'+k));
 const s=w.length>1?w.slice(0,-1).join(', ')+t('o_and')+w[w.length-1]:w[0],x=t('o_for',{x:s});return x.charAt(0).toUpperCase()+x.slice(1)}

/* ---------- photos, icons ----------
   photos.js: [webp 720, webp 400, width of the sharp page copy, width of the zoom copy, 1 = a real photo that fills the frame]; AVIF files next to the webp: -s 400, -m 800, -l page, -x zoom */
const av=(a,k)=>R+a[0].slice(0,-5)+'-'+k+'.avif';
function img(id,sizes,alt,eager){const a=PHOTOS[id];if(!a)return `<span class="noph" role="img" aria-label="${esc(alt||'')}"></span>`;
 const im=`<img src="${R+(a[1]||a[0])}"${a[1]?` srcset="${R+a[1]} 400w, ${R+a[0]} 720w" sizes="${sizes}"`:''} width="720" height="960" alt="${esc(alt||'')}" ${eager?'fetchpriority="high"':'loading="lazy"'} decoding="async">`;
 return a[2]?`<picture><source type="image/avif" srcset="${av(a,'s')} 400w, ${av(a,'m')} 800w, ${av(a,'l')} ${a[2]}w${a[3]&&sizes===FULL?`, ${av(a,'x')} ${a[3]}w`:''}" sizes="${sizes}">${im}</picture>`:im}
const BIG='(min-width:520px) 520px, 100vw',FULL='(min-width:520px) 660px, 135vw',MID='240px',SML='120px';
const IC={zoom:'<circle cx="11" cy="11" r="6.5"/><path d="M20 20l-4.4-4.4M11 8.2v5.6M8.2 11h5.6"/>',home:'<path d="M4 10.5 12 4l8 6.5V20h-5.5v-5.5h-5V20H4z"/>',col:'<path d="M8.5 4 12 5.8 15.5 4l5 3-1.8 3.6-2.2-1V20h-9V9.6l-2.2 1L3.5 7z"/>',
 look:'<path d="M12 8.2V7a2 2 0 1 0-2-2"/><path d="M12 8.2 3.6 14.6A1.3 1.3 0 0 0 4.4 17h15.2a1.3 1.3 0 0 0 .8-2.4z"/>',
 save:'<path d="M6.5 4h11v16.5L12 16.6l-5.5 3.9z"/>',bag:'<path d="M5 8.5h14l-.9 11.5H5.9z"/><path d="M9 8.5V7a3 3 0 0 1 6 0v1.5"/>',
 user:'<circle cx="12" cy="8.4" r="3.6"/><path d="M4.8 20c.7-3.7 3.5-5.6 7.2-5.6s6.5 1.9 7.2 5.6"/>',
 rcpt:'<path d="M7 4h10v16l-2.5-1.5L12 20l-2.5-1.5L7 20V4z"/><path d="M10 9h4M10 13h4"/>',find:'<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>',
 back:'<path d="M15 5l-7 7 7 7"/>',fwd:'<path d="M9 5l7 7-7 7"/>',share:'<path d="M12 15V4M8 8l4-4 4 4"/><path d="M5 12v7h14v-7"/>',
 heart:'<path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 10c0 5.5-7 10-7 10z"/>',plus:'<path d="M12 6v12M6 12h12"/>',minus:'<path d="M6 12h12"/>',
 check:'<path d="M5 12.5l4.5 4.5L19 7.5"/>',x:'<path d="M6 6l12 12M18 6 6 18"/>',pin:'<path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.4"/>'};
const ic=n=>`<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${IC[n]}</svg>`;

function stockChanged(){const pg=parse().page;if(['order','phone','search','notify'].includes(pg))return;render({keep:true})}

/* ---------- pieces of every screen ---------- */
const bagBtn=()=>`<a class="ib" href="#/bag" aria-label="${t('bag')}">${ic('bag')}<b data-count hidden></b></a>`;
const backBtn=to=>`<button class="ib" data-a="back" data-to="${to||'#/'}" aria-label="${t('back')}">${ic('back')}</button>`;
const hd=back=>`<header class="hd">${back?backBtn(back):`<span class="sp"></span>`}<a href="#/" aria-label="${esc(STORE.name)}"><img src="${LOGO}" alt="" width="486" height="118"></a>${bagBtn()}</header>`;
const lcard=(L,o)=>{o=o||{};return `<a class="lc${o.cls?' '+o.cls:''}" href="#/look/${L.id}" data-l="${L.id}">${img(L.img,o.sizes||MID,nm(L),o.eager)}${o.tag?`<span class="tag">${t('lookTag')}</span>`:`<span class="pill n">${fmt(lookTotal(L))}</span>`}<span class="lc-t"><span><b class="ell">${esc(nm(L))}</b>${o.noLine?'':`<i class="ell">${esc(lookLine(L))}</i>`}</span>${o.go?`<span class="go">${t('more')}</span>`:''}</span></a>`};
const heart=p=>{const on=S.saved.includes(p.id);return `<button class="hrt" data-a="save" data-id="${p.id}" aria-pressed="${on}" aria-label="${esc(t(on?'savedOne':'save')+': '+nm(p))}">${ic('heart')}</button>`};
function pcard(p,o){o=o||{};const out=prodOut(p),v=o.v||selOf(p).v,to='#/p/'+p.id+(o.v?'/'+o.v:''),r=priceOf(p,S.sale?v:undefined),fp=firstPhoto(p,o.first?undefined:v);
 return `<article class="pc"><a class="pc-ph" href="${to}" aria-label="${esc(nm(p))}">${img(WORN[fp]||fp,o.sizes||BIG,'')}</a>${heart(p)}
 <a class="pc-i" href="${to}"><span class="vh">${esc(nm(p))}: </span><span class="n pr${out?' out':''}">${out?t('out'):fmt(r)+was(r)}</span></a>${brandLn(p)}
 ${p.colors&&p.colors.length?`<p class="sws" role="img" aria-label="${esc(t('colors')+': '+p.colors.map(colName).join(', '))}">${p.colors.map(c=>`<i style="background:${COL[c].hex}"></i>`).join('')}</p>`:''}
 ${o.add?`<button class="btn gold" style="margin-top:10px" data-a="addone" data-id="${p.id}" data-v="${v}"${out?' disabled':''}>${ic('plus')}${t('addBag')}</button>`:''}</article>`}
const empty=msg=>`<div class="empty"><p>${msg}</p><a class="btn" href="#/catalog">${t('seeCol')}</a></div>`;
const cdot=(p,v,extra)=>{const x=varOf(p,v),name=p.models?nm(x.name):colName(v);return name||extra?`<p class="cdot">${x&&x.hex?`<i style="background:${x.hex}"></i>`:''}<span class="ell">${esc(name)}</span>${extra||''}</p>`:''};
const spill=s=>s&&s!==ONE?`<span class="spill">${esc(s===ASK?'?':s)}</span>`:'';
const langSw=()=>`<div class="lang" role="group" aria-label="${t('lang')}">${[['uz','UZ'],['ru','RU']].map(([l,n])=>`<button data-a="lang" data-l="${l}" lang="${l}" aria-pressed="${S.lang===l}">${n}</button>`).join('')}</div>`;

/* ---------- screens ---------- */
function vHome(){const L=LOOK[STORE.home&&STORE.home.look]||STORE.looks[0],H=STORE.home||{},rest=STORE.looks.filter(x=>x!==L);
 const some=(H.moving||[]).map(id=>P[id]).filter(Boolean).slice(0,6);
 return `${vHero()}${rvAsk()}${vSale()}${railOf(t('forYou'),forYou())}
 ${LK?`${lcard(L,{cls:'hero',tag:1,go:1,noLine:1,sizes:BIG,eager:1})}
 <div class="sec-h"><h2>${t('looks')}</h2><a class="lnk" href="#/looks">${t('allLooks')}</a></div>
 <div class="rail">${rest.map(x=>lcard(x)).join('')}</div>`:''}
 ${Object.keys(BRANDS).length?`<div class="sec-h"><h2>${t('brands')}</h2></div><nav class="rail brs" aria-label="${t('brands')}">${Object.keys(BRANDS).sort((a,b)=>BRANDS[b].list.length-BRANDS[a].list.length).map(k=>`<a href="#/brand/${k}">${bnm(BRANDS[k].name)}</a>`).join('')}</nav>`:''}
 <div class="sec-h"><h2>${t('col')}</h2><a class="lnk" href="#/catalog">${t('allN',{n:STORE.products.length})}</a></div>
 <div class="rail">${some.map(p=>pcard(p,{sizes:MID})).join('')}</div>
 ${LK?'':STORE.cats.map(c=>`<div class="sec-h"><h2>${esc(nm(c))}</h2><a class="lnk" href="#/catalog/${c.id}">${t('allN',{n:STORE.products.filter(p=>p.cat===c.id).length})}</a></div>
 <div class="rail">${STORE.products.filter(p=>p.cat===c.id&&!some.includes(p)).slice(0,6).map(p=>pcard(p,{sizes:MID})).join('')}</div>`).join('')}
 <section class="foot card" id="visit"><p><b>${esc(STORE.name)}</b></p><p class="sub">${esc(nm(F.addr))}</p>
  <div class="foot-r"><a href="tel:${F.tel}" class="n">${F.telShow}</a><a href="https://t.me/${F.tg}" target="_blank" rel="noopener">Telegram</a><a href="https://instagram.com/${F.ig}" target="_blank" rel="noopener">Instagram</a></div>${langSw()}</section>`}

/* the first screen: one piece at a time on the navy of the shop's logo. The next one comes by a swipe or by itself (hero()) */
/* first screen: the light copy (5 KB) is there at once, then the one for this screen. Widths of cut-<id>.avif and cut-<id>-l.avif, both of the same shape */
const CUTW={'1-26a':[891,1248],'1-01b':[1075,1506],'1-25b':[916,1283],'3-01a':[1073,1503],'1-24b':[866,1214]};
const cut=(c,alt,eager)=>{const w=CUTW[c];return `<picture><source type="image/avif" srcset="${R}img/cut-${c}.avif${w?` ${w[0]}w, ${R}img/cut-${c}-l.avif ${w[1]}w" sizes="min(calc(100vw - 20px), calc((100vh - 290px)*${(w[0]/1370).toFixed(3)}))`:''}"><img class="ct"${w?` style="background-image:url(${R}img/cut-${c}-s.avif)"`:''} src="${R}img/cut-${c}.webp" alt="${esc(alt)}" ${eager?'fetchpriority="high"':'loading="lazy"'} decoding="async"></picture>`};
function vHero(){const H=(STORE.home&&STORE.home.slides||[]).filter(x=>P[x[0]]);
 return `<section class="hr" id="hero"><header class="hr-h"><span></span><h1><img src="${LOGO}" alt="${esc(STORE.name)}" width="486" height="118"></h1><span class="hr-r"><a class="ib" href="#/search" aria-label="${t('search')}">${ic('find')}</a>${bagBtn()}</span></header>
 <div class="hr-s" id="hr-s">${H.map(([pid,v,c],i)=>{const p=P[pid],r=priceOf(p,v);return `<a class="hr-i" href="#/p/${pid}/${v}"><span class="hr-ph">${cut(c,nm(p),!i)}</span><span class="hr-t"><em>${p.brand?bnm(p.brand):NB}</em><b>${esc(nm(p))}</b><span class="hr-p"><span class="n">${fmt(r)}${was(r)}</span><i>${t('see')}</i></span></span></a>`}).join('')}</div>
 ${H.length>1?`<div class="hr-d" id="hr-d" aria-hidden="true">${H.map((x,i)=>`<i${i?'':' class="on"'}></i>`).join('')}</div>`:''}</section>`}
let heroT=0;
function hero(){const g=$('#hr-s');if(!g||g.dataset.on)return;g.dataset.on=1;clearInterval(heroT);const n=g.children.length,d=$$('#hr-d i');let on=0,hold=0;
 g.addEventListener('scroll',()=>{const i=Math.round(g.scrollLeft/g.clientWidth);if(i!==on){on=i;d.forEach((e,k)=>e.classList.toggle('on',k===i))}},{passive:true});
 ['pointerdown','touchstart','wheel'].forEach(e=>g.addEventListener(e,()=>{hold=Date.now()+12000},{passive:true}));
 setTimeout(()=>$$('img[loading]',g).forEach(i=>{i.loading='eager'}),900); /* the next pieces are ready before their turn */
 if(n<2||matchMedia('(prefers-reduced-motion:reduce)').matches)return;
 heroT=setInterval(()=>{if(!g.isConnected){clearInterval(heroT);return}if(document.hidden||Date.now()<hold||scrollY>innerHeight*.4)return;g.scrollTo({left:(on+1)%n*g.clientWidth,behavior:'smooth'})},4800)}
/* the sale: two shelves, one for each price. They go away by themselves when the sale ends */
const shelf=s=>STORE.products.filter(p=>priceOf(p,varOf(p).id).min===s&&saleOf(p));
function vSale(){if(!SALE||!S.sale)return '';const a=[...new Set(STORE.products.map(saleOf))].filter(Boolean).sort((x,y)=>y-x);
 return `<div class="sec-h"><h2>${t('saleW')}</h2></div><div class="sls">${a.map((s,i)=>`<a class="sl" href="#/sale/${s}"><span class="sl-t"><b class="n">${num(s)}</b><small>${t('cur')}</small><em>${t(i?'lower':'upper')}</em></span><span class="sl-p">${img(i?'3-06c-1':'1-24b-1','(min-width:420px) 300px, 240px','')}</span></a>`).join('')}</div>`}

/* ---------- suggestions: worked out from the pieces themselves (what goes on top of what, which colours go together, the same kind, brand
   and price) and from what this phone has looked at, saved and put in the bag. Nothing is sent anywhere ---------- */
const GOES={outer:['knit','shoes','kardigan','tee'],kardigan:['tee','outer','shoes'],knit:['outer','shoes'],tee:['kardigan','outer','shoes'],shoes:['outer','knit','kardigan']};
const TONE={navy:'navy',blue:'navy',indigo:'navy',black:'black',brown:'brown',darkbrown:'brown',tan:'camel',lightbrown:'camel',steel:'grey',grey:'grey',lightgrey:'grey',graphite:'grey',khaki:'sand',beige:'sand',darkbeige:'sand',lightbeige:'sand',khakidark:'green',green:'green',burgundy:'wine',white:'white',
 '3-03a':'white','3-03b':'wine','3-03c':'navy','3-07a':'navy','3-07b':'navy','3-05a':'wine','3-05b':'navy'};
/* for each colour, the others from the best partner to the weakest */
const PAIR={navy:'white sand grey camel wine brown navy green black',black:'grey white camel sand wine navy black brown green',brown:'sand white navy camel green grey wine brown black',camel:'navy white brown grey green sand wine black camel',grey:'navy white wine black sand camel brown grey green',sand:'navy brown white wine green grey black camel sand',green:'sand white brown camel navy grey black wine green',wine:'grey navy sand white black camel brown green wine',white:'navy brown wine grey green camel black sand white'};
Object.keys(PAIR).forEach(k=>{PAIR[k]=PAIR[k].split(' ')});
/* classic coats and pidjaks ask for fine knitwear, sporty jackets also take a T-shirt */
const CLASSIC=new Set(['m1-04','m1-05','m1-06','m1-10','m1-17','m1-18','m1-19','m1-24','m1-25','m1-26']),FINE=new Set(['m3-01','m3-02','m3-06','m3-08','m2-06','m2-01']);
const mix=s=>{let h=7;for(const c of s)h=(h*31+c.charCodeAt(0))%997;return h/997}; /* the same pair always gets the same small push, so the suggestions differ from piece to piece */
function pairScore(p,v,q,w){const a=TONE[v],b=TONE[w];if(!a||!b)return 0;if(q.cat==='shoes'||p.cat==='shoes'){const g=q.cat==='shoes'?a:b,s=q.cat==='shoes'?b:a;return (g==='black')===(s==='black')?8:3}
 let n=9-PAIR[a].indexOf(b);const o=p.cat==='outer'?p:q.cat==='outer'?q:null,u=o===p?q:p;if(o)n+=CLASSIC.has(o.id)?(FINE.has(u.id)?3:u.cat==='tee'?-3:0):(FINE.has(u.id)?0:2);return n+mix(p.id+v+q.id)*2.4}
/* the best colour of the best piece of one category to wear with p in colour v */
function best(p,v,cat,no){let r=null;STORE.products.forEach(q=>{if(q.cat!==cat||q.id===p.id||no.has(q.id))return;variants(q).forEach(x=>{if(varOut(q,x.id)||!x.photos.length)return;const s=pairScore(p,v,q,x.id);if(!r||s>r.s)r={p:q,v:x.id,s}})});return r}
function wearWith(p,v,no){no=new Set(no||[]);return (GOES[p.cat]||[]).map(c=>best(p,v,c,no)).filter(Boolean).slice(0,3)}
const words=p=>p.uz.toLowerCase().split(/[^a-z']+/).filter(w=>w.length>3);
function alikeScore(p,q){if(p.id===q.id)return -1;const a=words(p),b=words(q),x=fullPrice(p).min||1e6,y=fullPrice(q).min||1e6;
 return (p.cat===q.cat?3:0)+a.filter(w=>b.includes(w)).length*2+(p.brand&&p.brand===q.brand?1.2:0)+(CLASSIC.has(p.id)===CLASSIC.has(q.id)?1:0)+1.5*(1-Math.min(1,Math.abs(Math.log(x/y))))+mix(p.id+q.id)*.6}
const alike=p=>STORE.products.filter(q=>q.cat===p.cat&&q.id!==p.id&&!prodOut(q)).map(q=>({q,s:alikeScore(p,q)})).sort((a,b)=>b.s-a.s).slice(0,6).map(x=>x.q);
/* for you: like the pieces looked at last, and what goes with them; a saved piece counts twice */
function forYou(n){const seen=S.seen.concat(S.saved.filter(id=>!S.seen.some(x=>x.p===id)).map(id=>({p:id,v:selOf(P[id]).v}))).slice(0,10);if(seen.length<2)return [];
 const no=new Set(seen.map(x=>x.p).concat(S.bag.map(l=>l.pid))),sc={};
 seen.forEach((x,i)=>{const p=P[x.p],w=(S.saved.includes(x.p)?2:1)/(1+i*.35);STORE.products.forEach(q=>{if(no.has(q.id)||prodOut(q))return;const r=sc[q.id]=sc[q.id]||{q,s:0,b:0,v:''};let s=alikeScore(p,q)/8;
   if((GOES[p.cat]||[]).includes(q.cat))variants(q).forEach(y=>{const z=pairScore(p,x.v,q,y.id)/12;if(z*w>r.b){r.b=z*w;r.v=y.id}});r.s+=s*w})});
 return Object.values(sc).map(r=>({p:r.q,v:r.v,s:r.s+r.b})).sort((a,b)=>b.s-a.s).slice(0,n||8)}
/* what goes with a list of pieces (the bag, an order), none of them twice */
function withAll(lines,n){const no=new Set(lines.map(l=>l.pid)),out=[],cats=new Set(lines.map(l=>P[l.pid]&&P[l.pid].cat));
 lines.filter(l=>P[l.pid]).forEach(l=>wearWith(P[l.pid],l.v,no).forEach(x=>{if(!no.has(x.p.id)){no.add(x.p.id);out.push(Object.assign(x,{s:x.s+(cats.has(x.p.cat)?-4:0)}))}}));
 return out.sort((a,b)=>b.s-a.s).slice(0,n||6)}
const railOf=(h,a)=>a.length?`<div class="sec-h"><h2>${h}</h2></div><div class="rail">${a.map(x=>pcard(x.p,{sizes:MID,v:x.v})).join('')}</div>`:'';
/* "wear it with": the pieces, each with its own add button, and the whole set in one tap */
function vWear(p,v){const a=wearWith(p,v);if(!a.length)return '';const rows=[{p,v}].concat(a.slice(0,2));
 return `<div class="sec-h"><h2>${t('wear')}</h2></div><div class="rail">${a.map(x=>{const r=priceOf(x.p,x.v),c=x.p.models?nm(varOf(x.p,x.v).name):colName(x.v);return `<div class="pp"><a href="#/p/${x.p.id}/${x.v}"><span class="pp-ph">${img(firstPhoto(x.p,x.v),MID,'')}</span><b class="ell">${esc(nm(x.p))}</b><small class="n ell">${esc(c)}</small><small class="n ell"><em>${fmt(r)}</em>${was(r)}</small></a><button class="btn gold" data-a="addone" data-id="${x.p.id}" data-v="${x.v}">${ic('plus')}${t('add')}</button></div>`}).join('')}</div>
 <div class="pad"><div class="set all"><span class="set-ph">${rows.map(x=>`<span>${img(firstPhoto(x.p,x.v),SML,'')}</span>`).join('')}</span><span class="set-t"><small class="ell">${t('setOf',{n:rows.length})}</small><b class="n">${fmt(sum(rows.map(x=>({pid:x.p.id,v:x.v,qty:1}))))}</b></span><button class="btn gold" data-a="addwith" data-id="${p.id}">${ic('plus')}${t('add')}</button></div></div>`}

/* the big picture on top when there are no looks: one piece, worn */
function pHero(h){const p=h&&P[h.pid];return p?`<a class="lc hero" href="#/p/${p.id}/${h.v}">${img(h.img,BIG,nm(p),1)}<span class="lc-t"><span><b class="ell">${esc(nm(p))}</b></span><span class="go">${t('more')}</span></span></a>`:''}

function vCatalog(cat){const c=STORE.cats.find(x=>x.id===cat),list=STORE.products.filter(p=>!c||p.cat===c.id);
 const chip=(id,name)=>`<a href="#/catalog${id?'/'+id:''}"${(c?c.id:'')===id?' aria-current="page"':''}>${esc(name)}</a>`;
 return hd()+`<a class="srch lt" href="#/search">${ic('find')}<span>${t('search')}</span></a><div class="ttl"><h1 class="h1">${t('col')}</h1></div>
 <nav class="chips" aria-label="${t('col')}">${chip('',t('all'))}${STORE.cats.map(x=>chip(x.id,nm(x))).join('')}</nav><div class="pcs">${list.map(p=>pcard(p)).join('')}</div>`}

const vShelf=s=>{const a=shelf(s);return hd('#/')+`<div class="ttl"><h1 class="h1 n">${num(s)} ${t('cur')}</h1><small class="n">${a.length}</small></div><div class="pcs">${a.map(p=>pcard(p)).join('')}</div>`};
const vBrand=b=>hd('#/catalog')+`<div class="ttl"><h1 class="h1">${bnm(b.name)}</h1><small class="n">${b.list.length}</small></div><div class="pcs">${b.list.map(p=>pcard(p)).join('')}</div>`;

const plain=s=>String(s||'').toLowerCase().replace(/['‘’`ʻʼ]/g,'').replace(/ё/g,'е');
const LIKE={shim:'',kofta:'sviter',plash:'palto',krossovka:'poyabzal',tufli:'poyabzal',oyoq:'poyabzal',maika:'futbolka',mayka:'futbolka',zhilet:'jilet',кофта:'свитер',кроссовки:'обувь',туфли:'обувь',майка:'футболка',плащ:'пальто',пиджак:'пиджак'};
const textOf=(p,x)=>{const c=STORE.cats.find(y=>y.id===p.cat)||{},n=x.name||{};return plain([p.uz,p.ru,p.brand,c.uz,c.ru,n.uz,n.ru].join(' '))};
/* a word fits when the text has it, or has its beginning (futbolkalar finds futbolka); a short one only at the start of a word (oq is not to'q) */
const fits=(s,w)=>(w.length<4?(' '+s).includes(' '+w):s.includes(w))||(w.length>5&&s.includes(w.slice(0,Math.max(4,w.length-3))));
function found(q){const w=plain(q).split(/[^a-zа-я0-9]+/).filter(Boolean).map(x=>LIKE[x]||x);if(!w.length)return [];
 return STORE.products.map(p=>{const x=variants(p).find(y=>w.every(z=>fits(textOf(p,y),z)));return x?{p,v:x.id===variants(p)[0].id?'':x.id}:null}).filter(Boolean)}
const QUICK=[['Palto','Пальто'],['Pidjak','Пиджак'],['Zamsha','Замша'],['Kardigan','Кардиган'],['Sviter','Свитер'],['Futbolka','Футболка'],['Poyabzal','Обувь']],QCOL=['navy','black','brown','beige','white','burgundy'];
const quick=()=>`<div class="sec-h"><h2>${t('quick')}</h2></div><div class="qk">${QUICK.map(x=>x[S.lang==='uz'?0:1]).filter(x=>found(x).length).map(x=>`<button data-a="find" data-q="${esc(x)}">${esc(x)}</button>`).join('')}${QCOL.map(c=>`<button data-a="find" data-q="${esc(colName(c))}"><i style="background:${COL[c].hex}"></i>${esc(colName(c))}</button>`).join('')}</div>`;
const results=q=>{const a=found(q);return a.length?`<div class="pcs" style="padding-top:16px">${a.map(x=>pcard(x.p,{v:x.v})).join('')}</div>`:(plain(q).trim()?`<div class="empty" style="padding-bottom:8px"><p style="margin:0">${t('nothing')}</p></div>`:'')+quick()+railOf(t(S.seen.length>1?'forYou':'youMay'),S.seen.length>1?forYou(6):(STORE.home.moving||[]).map(id=>({p:P[id]})).filter(x=>x.p).slice(0,6))};
const vSearch=()=>hd('#/')+`<label class="srch lt">${ic('find')}<input id="q" type="search" enterkeyhint="search" autocomplete="off" aria-label="${t('search')}" placeholder="${t('search')}" value="${esc(S.q||'')}"></label><div id="res">${results(S.q||'')}</div>`;

function vLooks(){const a=STORE.looks,i=Math.min(a.length-1,S.li||0);
 return hd()+`<div class="ttl"><h1 class="h1">${t('looks')}</h1><small class="n" id="pg-n">${i+1} / ${a.length}</small></div>
 <div class="rail pgr" id="pgr">${a.map((L,k)=>lcard(L,{sizes:BIG,eager:k===0})).join('')}</div>
 <div class="pad" style="margin-top:14px"><button class="btn" id="pg-b" data-a="addlook" data-l="${a[i].id}">${t('addLook')}</button></div>
 <div class="dots" id="pg-d" aria-hidden="true">${a.map((x,k)=>`<i${k===i?' class="on"':''}></i>`).join('')}</div>`}

function vLook(L){const rows=L.slots.map(s=>({p:P[s.pid],v:s.color})).filter(x=>x.p);
 return `<div class="top lk">${img(L.img,BIG,nm(L),1)}</div><div class="fl">${`<button class="rb" data-a="back" data-to="#/looks" aria-label="${t('back')}">${ic('back')}</button>`}<span class="sp"></span><button class="rb" data-a="share" data-k="l" data-id="${L.id}" aria-label="${t('share')}">${ic('share')}</button></div>
 <div class="sh"><div class="sh-t"><h1 class="h1">${esc(nm(L))}</h1><p class="n">${fmt(lookTotal(L))}</p></div><p class="sub">${esc(lookLine(L))}</p>
 <div class="rail">${rows.map(x=>{const out=varOut(x.p,x.v);return `<div class="pp"><a href="#/p/${x.p.id}/${x.v}"><span class="pp-ph">${img(firstPhoto(x.p,x.v),MID,'')}</span><b class="ell">${esc(nm(x.p))}</b><small class="n ell">${esc(colName(x.v))}${colName(x.v)?' · ':''}<em>${out?t('out'):fmt(priceOf(x.p,x.v))}</em></small></a><button class="btn gold" data-a="addone" data-id="${x.p.id}" data-v="${x.v}"${out?' disabled':''}>${ic('plus')}${t('add')}</button></div>`}).join('')}</div>
 ${rows.length>1?`<h2 class="set-h">${t('together')}</h2>${rows.length>2?setRow(L,rows.slice(0,2),0):''}${setRow(L,rows,1)}`:''}</div>`}
/* pieces bought together: the first two of the look, and the whole look; the price is the plain sum */
function setRow(L,rows,all){const off=rows.every(x=>varOut(x.p,x.v)),n=rows.length;
 return `<div class="set${all?' all':''}"><span class="set-ph">${rows.slice(0,3).map(x=>`<span>${img(firstPhoto(x.p,x.v),SML,'')}</span>`).join('')}</span><span class="set-t"><small class="ell">${all?t(n===2?'both':n===3?'three':'whole'):esc(rows.map(x=>nm(x.p)).join(' + '))}</small><b class="n">${fmt(sum(rows.map(x=>({pid:x.p.id,v:x.v,qty:1}))))}</b></span><button class="btn gold" data-a="addset" data-l="${L.id}" data-n="${n}"${off?' disabled':''}>${ic('plus')}${t('add')}</button></div>`}

function szChips(p,v,cur,act,extra){const all=varOut(p,v);
 return `<div class="szs" role="group" aria-label="${t('size')}">${p.sizes.map(s=>{const o=isOut(p.id,v,s);return `<button class="sz" data-a="${act}" ${extra||''} data-s="${esc(s)}" aria-pressed="${cur===s}"${o?` disabled aria-label="${esc(s+': '+t('out'))}"`:''}>${esc(s)}</button>`}).join('')}</div>`}
/* a two-sided coat (`rev` in store.js): the photos of side 2, by colour */
const photosOf=(p,v)=>p.rev&&p.rev[v]&&(S.sel[p.id]||{}).side?p.rev[v]:varOf(p,v).photos;
const sideBox=p=>p.rev?`<div class="fld stk"><p class="lab">${t('side')}</p><div class="two" role="group" aria-label="${t('side')}">${[0,1].map(i=>`<button data-a="side" data-s="${i}" aria-pressed="${!!S.sel[p.id].side===!!i}">${t('side'+(i+1))}</button>`).join('')}</div></div>`:'';
/* the two white pieces stand on light grey #D6D6D6: on a low screen the empty sides get the same grey */
const GREY=/^(3-04b|4-03)-[124]$/;
const under=id=>{const a=PHOTOS[id];if(!a||a[4])return '';const w=R+(a[1]||a[0]);return `;background-image:url(${w})${a[2]?`;background-image:image-set(url(${av(a,'s')}) type('image/avif'),url(${w}) type('image/webp'))`:''}`};
/* where the piece stands in the picture, for the whole-piece view (FIT in photos.js); a picture that touches the upper and the lower edge is one on the man */
const box=id=>((window.FIT||{})[id]||[120,120,760,760]).map(n=>n/1000),kindOf=id=>{const b=box(id),lo=b[1]+b[3]>.99;return (PHOTOS[id]||[])[4]?'fb':lo&&b[1]<.01?'man':lo?'foot':''},spot=id=>{const b=box(id);return `--x:${b[0]};--y:${b[1]};--bw:${b[2]};--bh:${b[3]}`};
function gallery(p,v){const x=varOf(p,v),ph=photosOf(p,x.id),alt=nm(p)+(p.models?', '+nm(x.name):colName(x.id)?', '+colName(x.id):'');
 return `<div class="gal" id="gal">${ph.map((id,i)=>`<figure data-a="zoom" data-i="${i}" style="${spot(id)}${under(id)}" class="${GREY.test(id)?'gr ':''}${kindOf(id)}">${img(id,FULL,i?alt+' ('+(i+1)+')':alt,i===0)}</figure>`).join('')}</div><button class="rb zb" data-a="zoom" aria-label="${t('zoom')}">${ic('zoom')}</button>`}
/* the row of small pictures under the big one, on every product */
function thumbs(p,v,at){const a=photosOf(p,varOf(p,v).id);return a.length>1?`<div class="ths" id="ths">${a.map((id,i)=>`<button data-a="view" data-i="${i}" aria-pressed="${i===at}" aria-label="${t('photo')} ${i+1}">${img(id,SML,'')}</button>`).join('')}</div>`:''}
function buy(p){const s=selOf(p),vs=variants(p),v=varOf(p,s.v),some=sizesOf(p).some(z=>isOut(p.id,v.id,z));
 let h=`${brandLn(p)}<div class="sh-t"><h1 class="h1">${esc(nm(p))}</h1><p class="n pr">${fmt(priceOf(p,v.id))}${was(priceOf(p,v.id))}</p></div>${p.du?`<p class="sub">${esc(S.lang==='uz'?uzq(p.du):p.dr)}</p>`:''}`+sideBox(p);
 if(p.models)h+=`<div class="fld stk"><p class="lab">${t('model')}: <span>${esc(nm(v.name))}</span></p><div class="cols" role="group" aria-label="${t('model')}">${vs.map(x=>`<button class="md${varOut(p,x.id)?' off':''}" data-a="pv" data-v="${x.id}" aria-pressed="${x.id===v.id}" aria-label="${esc(nm(x.name)+(varOut(p,x.id)?': '+t('out'):''))}">${img(x.photos[0],SML,'')}</button>`).join('')}</div></div>`;
 else if(vs.length)h+=`<div class="fld${vs.length>4?' stk many':''}"><p class="lab">${t('color')}: <span>${esc(colName(v.id))}</span></p><div class="cols" role="group" aria-label="${t('color')}">${vs.map(x=>`<button class="col${varOut(p,x.id)?' off':''}" data-a="pv" data-v="${x.id}" aria-pressed="${x.id===v.id}" aria-label="${esc(colName(x.id)+(varOut(p,x.id)?': '+t('out'):''))}"><i style="background:${x.hex}"></i></button>`).join('')}</div></div>`;
 if(!noSize(p))h+=`<p class="lab" style="margin-top:14px">${t('size')}</p>${szChips(p,v.id,s.size,'psz')}<p class="hint">${s.size===ASK?t('dkHint'):STORE.demoSizes?t('szDemo'):''}</p>`;
 h+=`<p class="err" id="pp-e" role="alert" hidden></p><div class="links">${some?`<a class="lnk" href="#/notify/${p.id}/${v.id}">${t('notify')}</a>`:''}<a class="lnk" href="https://t.me/${F.tg}" target="_blank" rel="noopener">${t('askTg')}</a></div>`;
 return h}
/* the sizes also stand over the button while the row of sizes in the page is out of sight, so nobody has to look for them */
const buyBar=p=>{const s=selOf(p),all=varOut(p,s.v);return `${noSize(p)||all?'':`<div class="bar-sz"><span class="lab">${t('size')}</span>${szChips(p,varOf(p,s.v).id,s.size,'psz')}</div>`}<button class="btn" data-a="add" data-id="${p.id}"${all?' disabled':''}>${all?t('out'):t('addBag')}</button>`};
/* another colour or side: the big pictures, the row and the dots again */
function drawPics(p,at){const v=S.sel[p.id].v,w=$('#ths');$('#pp-g').innerHTML=gallery(p,v);if(w)w.outerHTML=thumbs(p,v,at);dots(at)}
function drawBuy(p){const b=$('#buy'),w=$('#wear'),v=selOf(p).v;if(b)b.innerHTML=buy(p);if(w&&w.dataset.v!==v){w.dataset.v=v;w.innerHTML=vWear(p,v);see(p,v)}const r=$('#buybar');if(r)r.innerHTML=buyBar(p);barSz()}
function barSz(){const b=$('#buybar'),z=$('#buy .szs'),k=b&&b.querySelector('.btn');if(!b||!z||!k)return;const r=z.getBoundingClientRect();b.classList.toggle('szin',r.top>56&&r.bottom<k.getBoundingClientRect().top-74)}
let szT=0;addEventListener('scroll',()=>{if(!szT)szT=requestAnimationFrame(()=>{szT=0;barSz()})},{passive:true});
/* remembers the pieces looked at last (on this phone only) */
function see(p,v){if(S.seen[0]&&S.seen[0].p===p.id&&S.seen[0].v===v)return;S.seen=[{p:p.id,v}].concat(S.seen.filter(x=>x.p!==p.id)).slice(0,12);LS.set('seen',S.seen)}
function vProduct(p,pref){const s=selOf(p);if(pref&&variants(p).some(x=>x.id===pref)&&S.pref!==location.hash){s.v=pref;selOf(p)}S.pref=location.hash;
 const c=STORE.cats.find(x=>x.id===p.cat),inL=STORE.looks.filter(L=>L.slots.some(x=>x.pid===p.id)),on=S.saved.includes(p.id);see(p,s.v);
 return `<div class="top" id="pp-g">${gallery(p,s.v)}</div><div class="fl"><button class="rb" data-a="back" data-to="#/catalog${c?'/'+c.id:''}" aria-label="${t('back')}">${ic('back')}</button><span class="sp"></span><button class="rb" data-a="share" data-k="p" data-id="${p.id}" aria-label="${t('share')}">${ic('share')}</button><button class="rb" data-a="save" data-id="${p.id}" aria-pressed="${on}" aria-label="${t(on?'savedOne':'save')}">${ic('heart')}</button></div>
 <div class="sh">${thumbs(p,s.v,0)}<div id="buy">${buy(p)}</div></div>
 ${inL.length?`<div class="sec-h"><h2>${t('inLooks')}</h2></div><div class="rail">${inL.map(x=>lcard(x)).join('')}</div>`:''}
 <div id="wear">${vWear(p,s.v)}</div>${vRevs(p)}${railOf(t('alike'),alike(p).map(q=>({p:q})))}
 <div class="bar" id="buybar">${buyBar(p)}</div>`}

const vSaved=()=>{const a=S.saved.map(id=>P[id]).filter(Boolean);return hd()+`<div class="ttl"><h1 class="h1">${t('saved')}</h1></div>${a.length?`<div class="pcs">${a.map(p=>pcard(p,{add:1})).join('')}</div>`:empty(t('savedEmpty'))}`};

const sumList=lines=>`<ul>${lines.map(l=>{const p=P[l.pid];return `<li><span>${esc(p?nm(p):l.n||'')}${l.qty>1?' × '+l.qty:''}</span><span class="n">${fmt(l.min!=null?sum([l]):lineSum(l))}</span></li>`}).join('')}${off(lines)}</ul><p class="tot"><span>${t('total')}</span><b class="n">${fmt(sum(lines))}</b></p>`;
const off=lines=>{const x=cut4(lines);return x?`<li class="off"><span>${t('saleW')}</span><span class="n">−${num(x)}${NB}${t('cur')}</span></li>`:''}; /* the line "sale: minus ..." */
function vSizes(){const d=S.pick,live=d.items.filter(x=>!x.off);
 return hd('#/bag')+`<div class="ttl"><h1 class="h1">${t('sizes')}</h1></div><div class="list">${d.items.map((x,i)=>{const p=P[x.pid];
  return `<div class="card it"><span class="it-ph">${img(firstPhoto(p,x.v),SML,'')}</span><div class="it-b"><b>${esc(nm(p))}</b>${cdot(p,x.v)}<p class="it-p n" style="margin-top:6px">${x.off?t('out'):fmt(priceOf(p,x.v))+was(priceOf(p,x.v))}</p>${x.off||noSize(p)?'':szChips(p,x.v,x.size,'sz',`data-i="${i}"`)}</div></div>`}).join('')}</div>
  <p class="hint pad">${d.items.some(x=>x.size===ASK)?t('dkHint'):STORE.demoSizes?t('szDemo'):''}</p>
  <div class="bar"><p class="tot"><span>${t('total')}</span><b class="n">${fmt(sum(live.map(x=>({pid:x.pid,v:x.v,qty:1}))))}</b></p><p class="err" id="e-sz" role="alert" hidden></p><button class="btn" data-a="addsel"${live.length?'':' disabled'}>${t('addBag')}</button></div>`}

function vBag(){if(!S.bag.length)return hd()+`<div class="ttl"><h1 class="h1">${t('bag')}</h1></div>`+empty(t('bagEmpty'))+(S.orders.length?`<p class="center"><a class="lnk" href="#/orders">${t('orders')}</a></p>`:'');
 const bad=S.bag.some(short),sold=S.sold;S.sold=0;
 return hd()+`<div class="ttl"><h1 class="h1">${t('bag')}</h1></div>${bad||sold?`<p class="err pad" role="alert" style="margin:0 0 10px">${t('eSold')}</p>`:''}
 <div class="list">${S.bag.map(l=>{const p=P[l.pid],k=esc(lkey(l));
  return `<div class="card it"><a class="it-ph" href="#/p/${p.id}/${l.v}">${img(firstPhoto(p,l.v),SML,'')}</a><div class="it-b"><b><a href="#/p/${p.id}/${l.v}">${esc(nm(p))}</a></b>${cdot(p,l.v,spill(l.size))}${l.size===ASK?`<p class="hint" style="margin-top:4px">${t('size')}: ${t('helpSize')}</p>`:''}${short(l)?`<p class="err">${t('out')}</p>`:''}
   <p class="it-p n" style="margin-top:6px">${fmt(lineSum(l))}${was(priceOf(p,l.v),l.qty)}</p>
   <div class="it-r"><span class="qty" role="group" aria-label="${t('qty')}"><button data-a="qty" data-k="${k}" data-d="-1" aria-label="${t('less')}"${l.qty<2?' disabled':''}>${ic('minus')}</button><span class="n">${l.qty}</span><button data-a="qty" data-k="${k}" data-d="1" aria-label="${t('plus')}"${l.qty>19?' disabled':''}>${ic('plus')}</button></span><button class="rm" data-a="rm" data-k="${k}">${t('remove')}</button></div></div></div>`}).join('')}</div>
 <div class="card sumc">${cut4(S.bag)?`<ul>${off(S.bag)}</ul>`:''}<p class="tot"${cut4(S.bag)?'':' style="margin:0;padding:0;border:0"'}><span>${t('total')}</span><b class="n">${fmt(sum(S.bag))}</b></p></div>
 <div class="pad" style="margin-top:12px"><button class="btn" data-a="toorder"${bad?' disabled':''}>${t('order')}</button></div>${railOf(t('toBag'),withAll(S.bag))}`}

const vPhone=()=>hd('#/bag')+`<form id="pf" novalidate class="pad"><h1 class="h1" style="margin-top:22px">${t('phoneH')}</h1><p class="sub">${t('phoneP')}</p>
 <label class="card tel"><span>+998</span><input id="f-phone" name="phone" type="tel" inputmode="numeric" autocomplete="tel-national" placeholder="90 123 45 67" maxlength="14" aria-label="${t('phone')}" value="${esc(S.draft.phone)}"></label><p class="err" id="e-phone" role="alert" hidden></p>
 <div class="bar"><button class="btn" type="submit">${t('next')}</button></div></form>`;

function locBox(){const d=S.draft;return d.loc?`<div class="locb ok"><span>${ic('check')}</span><span><b>${t('locOk')}</b><small class="n ell">${esc(d.loc.replace(/^.*q=/,''))}</small></span><button class="lnk" type="button" data-a="locrm">${t('remove')}</button></div>`
 :`<button class="locb" type="button" data-a="loc"${S.locBusy?' disabled':''}><span>${ic('pin')}</span><span><b>${t(S.locBusy?'locWait':'loc')}</b><small>${t('locS')}</small></span>${ic('fwd')}</button>`}
/* the pieces of an order, one under the other, each with a picture big enough to know it */
const opList=lines=>`<div class="card ops">${lines.map(l=>{const p=P[l.pid];return p?`<div class="opr"><div class="op-ph">${img(firstPhoto(p,l.v),SML,'')}</div><div><b>${esc(nm(p))}${l.qty>1?' × '+l.qty:''}</b>${cdot(p,l.v,spill(l.size))}</div></div>`:''}).join('')}</div>`;
function vOrder(){const d=S.draft,del=d.method!=='pickup',ph=normPhone(d.phone);
 return hd('#/bag')+`<div class="ttl"><h1 class="h1">${t('order')}</h1></div>
 ${opList(S.bag)}
 <div class="card who"><span class="n">${ph.ok?ph.show:''}</span><a class="lnk" href="#/phone">${t('change')}</a></div>
 <form class="card form" id="of" novalidate>
  <fieldset class="seg"><legend class="vh">${t('delivery')} / ${t('pickup')}</legend>${['delivery','pickup'].map(m=>`<label><input type="radio" name="method" value="${m}"${d.method===m?' checked':''}><span>${t(m)}</span></label>`).join('')}</fieldset>
  <div id="f-del"${del?'':' hidden'}><div id="loc">${locBox()}</div><p class="err" id="e-loc" role="alert" hidden></p>
   <input class="fi" id="f-address" name="address" autocomplete="street-address" maxlength="300" aria-label="${t('address')}" placeholder="${t(d.loc?'addrMore':'orAddr')}" value="${esc(d.address)}"><p class="err" id="e-address" role="alert" hidden></p></div>
  <p class="hint" id="f-pick" style="padding:6px 4px"${del?' hidden':''}>${t('pickAt')}: ${esc(nm(F.addr))}</p>
  <textarea class="fi" id="f-comment" name="comment" rows="2" maxlength="500" aria-label="${t('comment')}" placeholder="${t('comment')} (${t('optional')})">${esc(d.comment)}</textarea></form>
 <div class="card sumc">${sumList(S.bag)}</div><p class="hint center pad">${t('noPay')} ${t('willCall')}.</p>
 <div class="bar"><p class="err" id="e-send" role="alert" hidden style="margin:0 0 8px"></p><button class="btn" type="submit" form="of" id="send">${t('sendOrder')}</button></div>`}

/* an order's progress: the big card (still on its way) and the quiet row (finished) */
function orderHero(o,photos){const k=stOf(o),a=steps(o.method),at=a.indexOf(k);
 return `<section class="oh" data-ref="${esc(o.ref)}"><div class="oh-t"><p>${stName(o)}</p><p class="n">${esc(o.ref)}</p></div><p class="oh-m n">${fmt(sum(o.lines))} <small>${when(o.at)} · ${t(o.method==='pickup'?'pickup':'delivery')}</small></p>
 ${photos?`<div class="oh-ph">${o.lines.slice(0,5).map(l=>P[l.pid]?`<span>${img(firstPhoto(P[l.pid],l.v),SML,nm(P[l.pid]))}</span>`:'').join('')}</div>`:''}
 ${at>=0?`<ol class="stp">${a.map((x,i)=>`<li class="${i<at?'on':i===at?'at':''}"><i>${i<=at?ic('check'):''}</i>${t(o.method==='pickup'&&(x==='packed'||x==='delivered')?'sp_'+x:'st_'+x)}</li>`).join('')}</ol>`:''}</section>`}
const orderRow=o=>{const ok=stOf(o)==='delivered';return `<div class="card od${ok?'':' no'}"><span>${ic(ok?'check':'x')}</span><div><b>${stName(o)}</b><small class="n ell">${esc(o.ref)} · ${when(o.at)}</small><small class="ell">${o.lines.map(l=>esc(P[l.pid]?nm(P[l.pid]):l.n||'')).join(', ')}</small></div><p class="n">${fmt(sum(o.lines))}</p></div>${ok?o.rv?`<p class="od-rv"><small>${t('rvYou')}</small><span class="rv-st">${stars(o.rv)}</span></p>`:`<a class="btn line od-go" href="#/review/${esc(o.ref)}">${ic('star')}${t('rvGo')}</a>`:''}`};
/* ---------- after the order: messages on the phone, and a review with stars and photos ---------- */
IC.bell='<path d="M6 16.5V11a6 6 0 0 1 12 0v5.5l1.5 2h-15z"/><path d="M10 20.5a2 2 0 0 0 4 0"/>';IC.star='<path d="M12 3.6l2.6 5.3 5.8.8-4.2 4.1 1 5.8L12 16.9l-5.2 2.7 1-5.8-4.2-4.1 5.8-.8z"/>';IC.cam='<path d="M4 8h3.2l1.5-2h6.6l1.5 2H20v11H4z"/><circle cx="12" cy="13.2" r="3.4"/>';
const PUSH_OK='serviceWorker' in navigator&&'PushManager' in window&&'Notification' in window&&/^https?:$/.test(location.protocol);
const b64u=x=>Uint8Array.from(atob(x.replace(/-/g,'+').replace(/_/g,'/')+'='.repeat((4-x.length%4)%4)),c=>c.charCodeAt(0));
const call=async(fn,body)=>{const r=await fetch(rpc(fn),{method:'POST',headers:hdr(),body:JSON.stringify(body||{})});if(!r.ok)throw Error('net');return r.json()};
const pushed=()=>LS.get('push',[])||[],pushFor=o=>o.st!=='gone'&&o.st!=='cancelled'&&!pushed().includes(o.ref);
/* the shop's messages reach the phone through the browser's own notification service; the customer is asked once, by his own tap */
async function pushOn(ask){if(!PUSH_OK||!API||!S.orders.some(pushFor))return false;
 if(Notification.permission==='default'){if(!ask)return false;if(await Notification.requestPermission()!=='granted')return false}
 if(Notification.permission!=='granted')return false;
 const reg=await navigator.serviceWorker.register(R+'push/sw.js'),w=reg.installing||reg.waiting;
 if(!reg.active&&w)await new Promise(ok=>{const f=()=>{if(w.state==='activated')ok()};w.addEventListener('statechange',f);f()});
 let sub=await reg.pushManager.getSubscription();
 if(!sub){const k=await call('push_key');if(!k)return false;sub=await reg.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:b64u(k)})}
 const j=sub.toJSON(),done=pushed(),url=location.origin+location.pathname;let n=0;
 for(const o of S.orders.filter(pushFor)){try{if(await call('push_sub',{p_ref:o.ref,p_phone4:o.ph4,p_endpoint:j.endpoint,p_p256dh:j.keys.p256dh,p_auth:j.keys.auth,p_lang:S.lang,p_url:url})){done.push(o.ref);n++}}catch(e){}}
 LS.set('push',done.slice(-40));return n>0}
const pushCard=()=>PUSH_OK&&API&&Notification.permission==='default'&&S.orders.some(pushFor)?`<div class="pad"><div class="card pn"><span>${ic('bell')}</span><div><b>${t('pnH')}</b><small>${t('pnP')}</small></div></div><button class="btn" type="button" data-a="pushon" style="margin-top:12px">${t('pnB')}</button></div>`:'';
if(PUSH_OK)navigator.serviceWorker.addEventListener('message',e=>{const g=e.data&&e.data.go;if(typeof g==='string'&&/^#\/[\w\/-]*$/.test(g)){if(g===location.hash)render();else go(g)}});

const stars=n=>[1,2,3,4,5].map(i=>`<i${i<=n?' class="on"':''}>${ic('star')}</i>`).join('');
const rvNext=()=>S.orders.find(o=>stOf(o)==='delivered'&&!o.rv);
const rvAsk=()=>{const o=rvNext();return o?`<a class="rv-ask" href="#/review/${esc(o.ref)}"><span><b>${t('rvH')}</b><small>${t('rvAskP')}</small></span><span class="rv-st">${stars(0)}</span></a>`:''};
function vReview(o){const d=S.rv=S.rv&&S.rv.ref===o.ref?S.rv:{ref:o.ref,stars:0,text:'',ph:[]};
 if(o.rv)return hd('#/orders')+`<div class="thx"><span>${ic('check')}</span><div><h1 class="h1" style="font-size:28px">${t('rvThx')}</h1><p class="sub">${t('rvThxP')}</p></div></div><p class="lbl pad" style="margin-top:26px">${t('rvYou')}</p><div class="rv-st big pad" role="img" aria-label="${o.rv} / 5">${stars(o.rv)}</div><div class="bar"><a class="btn" href="#/">${t('goOn')}</a></div>`;
 return hd('#/orders')+`<div class="ttl"><h1 class="h1">${t('rvH')}</h1></div><p class="sub pad" style="margin-top:6px">${t('rvP')}</p>
 <div style="margin-top:16px">${opList(o.lines)}</div>
 <form id="rf" novalidate class="pad"><div class="rv-pick" role="radiogroup" aria-label="${t('rvStars')}">${[1,2,3,4,5].map(n=>`<button type="button" role="radio" aria-checked="${d.stars===n}" aria-label="${n}" data-a="rvstar" data-n="${n}"${n<=d.stars?' class="on"':''}>${ic('star')}</button>`).join('')}</div><p class="err" id="e-rv" role="alert" hidden></p>
 <label class="card rv-ta"><textarea id="rv-text" maxlength="1000" rows="4" placeholder="${t('rvText')}" aria-label="${t('rvText')}">${esc(d.text)}</textarea></label>
 <p class="lbl" style="margin-top:24px">${t('rvPhH')}</p><p class="sub" style="margin-top:4px">${t('rvPhP')}</p>
 <div class="rv-up">${d.ph.map((x,i)=>`<span><img src="${x.url}" alt=""><button type="button" data-a="rvdel" data-i="${i}" aria-label="${t('rvDel')}">${ic('x')}</button></span>`).join('')}${d.ph.length<4?`<label class="rv-add">${ic('cam')}<small>${t('rvAdd')}</small><input id="rv-file" type="file" accept="image/*" multiple hidden></label>`:''}</div>
 <div class="bar"><button class="btn" type="submit" id="rv-send"${d.busy?' disabled':''}>${d.busy?t('rvBusy'):t('rvSend')}</button></div></form>`}
/* a phone photo is many megabytes: it is made smaller on the phone before it is sent */
const shrink=f=>new Promise((ok,no)=>{const u=URL.createObjectURL(f),im=new Image();im.onload=()=>{const k=Math.min(1,1600/Math.max(im.naturalWidth,im.naturalHeight)),c=document.createElement('canvas');c.width=Math.round(im.naturalWidth*k);c.height=Math.round(im.naturalHeight*k);c.getContext('2d').drawImage(im,0,0,c.width,c.height);URL.revokeObjectURL(u);c.toBlob(b=>b?ok(b):no(Error('img')),'image/jpeg',.82)};im.onerror=()=>{URL.revokeObjectURL(u);no(Error('img'))};im.src=u});
async function addPhotos(files){const d=S.rv;if(!d)return;for(const f of [...files].slice(0,4-d.ph.length)){try{const b=await shrink(f);d.ph.push({blob:b,url:URL.createObjectURL(b)})}catch(e){}}render({keep:true})}
async function sendReview(){const d=S.rv,o=d&&S.orders.find(x=>x.ref===d.ref);if(!o||d.busy)return;const tx=$('#rv-text');if(tx)d.text=tx.value;
 if(!d.stars){showErr('e-rv',t('rvNeed'));return}
 d.busy=true;render({keep:true});
 try{const names=[];
  for(const x of d.ph){const n=o.ref+'/'+uuid()+'.jpg',r=await fetch(API.u+'/storage/v1/object/om-reviews/'+n,{method:'POST',headers:{apikey:API.k,Authorization:'Bearer '+API.k,'Content-Type':'image/jpeg'},body:x.blob});if(r.ok)names.push(n)}
  const a=await call('review_add',{p_ref:o.ref,p_phone4:o.ph4,p_stars:d.stars,p_text:d.text.trim(),p_photos:names});if(a!=='ok')throw Error(a);
  o.rv=d.stars;LS.set('orders',S.orders);d.ph.forEach(x=>URL.revokeObjectURL(x.url));S.rv=null;render();scrollTo(0,0)
 }catch(e){d.busy=false;render({keep:true});showErr('e-rv',t(e.message==='not_delivered'?'rvNotYet':'rvFail'))}}
/* reviews the shop has approved, shown on the product's page */
const rvPic=n=>/^[\w-]+\/[\w-]+\.jpg$/.test(n)?API.u+'/storage/v1/object/public/om-reviews/'+n:'';
async function loadReviews(){if(!API)return;try{const a=await call('reviews_public');if(Array.isArray(a)){S.rvs=a;if(parse().page==='p'&&a.length)render({keep:true,quiet:true})}}catch(e){}}
function vRevs(p){const a=(S.rvs||[]).filter(r=>Array.isArray(r.pids)&&r.pids.includes(p.id));if(!a.length)return '';const avg=a.reduce((x,r)=>x+r.stars,0)/a.length;
 return `<section class="rvs"><div class="rvs-h"><h2>${t('rvsH')}</h2><span class="rv-st">${stars(Math.round(avg))}</span><b class="n">${avg.toFixed(1)}</b><small class="n">(${a.length})</small></div>
 ${a.slice(0,6).map(r=>`<div class="card rvc"><div class="rvc-t"><b>${esc(r.name||t('rvAnon'))}</b><span class="rv-st">${stars(r.stars)}</span></div>${r.body?`<p>${esc(r.body)}</p>`:''}${(r.photos||[]).map(rvPic).filter(Boolean).length?`<div class="rvc-ph">${(r.photos||[]).map(rvPic).filter(Boolean).map(u=>`<a href="${esc(u)}" target="_blank" rel="noopener"><img src="${esc(u)}" alt="" loading="lazy"></a>`).join('')}</div>`:''}</div>`).join('')}</section>`}

/* the Profile tab: the customer's name and phone, kept on this phone and sent with an order, then the orders of this phone */
const vOrders=()=>hd()+`<div class="ttl"><h1 class="h1">${t('profile')}</h1></div>
 ${(S.draft.name||S.draft.phone)&&!S.pedit?`<div class="pad"><div class="card pf"><span class="pf-ok">${ic('check')}</span><div class="pf-b"><small>${t('profOk')}</small>${S.draft.name?`<b>${esc(S.draft.name)}</b>`:''}${S.draft.phone?`<p class="n">+998 ${esc(S.draft.phone)}</p>`:''}</div></div><button class="btn line" type="button" data-a="pedit" style="margin-top:12px">${t('editP')}</button></div>`:`<form id="uf" novalidate class="pad"><label class="card tel"><input id="u-name" name="name" type="text" autocomplete="name" autocapitalize="words" maxlength="60" placeholder="${t('nameL')}" aria-label="${t('nameL')}" value="${esc(S.draft.name)}"></label>
 <label class="card tel" style="margin-top:10px"><span>+998</span><input id="u-phone" name="phone" type="tel" inputmode="numeric" autocomplete="tel-national" placeholder="90 123 45 67" maxlength="14" aria-label="${t('phone')}" value="${esc(S.draft.phone)}"></label><p class="err" id="e-uphone" role="alert" hidden></p>
 <p class="sub" style="margin-top:10px">${t('profP')}</p><button class="btn" type="submit" id="u-save" style="margin-top:14px">${t('saveP')}</button></form>`}
 ${pushCard()}<div class="ttl" style="padding-top:28px"><h2 class="h1" style="font-size:21px">${t('orders')}</h2></div>${S.orders.length?S.orders.map(o=>FINAL.includes(o.st)?orderRow(o):orderHero(o,1)).join(''):`<p class="sub pad" style="padding-bottom:24px">${t('ordersEmpty')}</p>`}`;
function vDone(o){const mine=new Set(o.lines.map(l=>l.pid)),L=STORE.looks.find(x=>!x.slots.some(s=>mine.has(s.pid)))||STORE.looks[0],note=S.note;S.note='';
 return hd('#/')+`<div class="thx"><span>${ic('check')}</span><div><h1 class="h1" style="font-size:28px">${t('thanks')}</h1><p class="sub">${t('willCall')}</p></div></div>${note?`<p class="hint pad">${esc(note)}</p>`:''}
 ${orderHero(o)}${pushCard()}${L?`<div class="sec-h" style="padding-top:16px"><h2 style="font-size:20px">${t('youMay')}</h2></div>`:railOf(t('youMay'),withAll(o.lines))}
 ${!L?'':`<a class="sug" href="#/look/${L.id}"><span class="lc">${img(L.img,BIG,nm(L))}<span class="tag">${t('lookTag')}</span><span class="lc-t">${esc(nm(L))}</span></span><span class="sug-l"><em>${esc(lookLine(L))}</em><span>${ic('fwd')}</span></span></a>`}
 <div class="bar"><a class="btn" href="#/">${t('goOn')}</a></div>`}

function vNotify(p,v){const d=S.nt=S.nt&&S.nt.pid===p.id&&S.nt.v===v?S.nt:{pid:p.id,v,size:''},outs=sizesOf(p).filter(s=>isOut(p.id,v,s));
 if(d.done)return hd('#/p/'+p.id)+`<div class="empty"><p>${t('ntDone')}</p><a class="btn" href="#/p/${p.id}">${t('back')}</a></div>`;
 if(!outs.includes(d.size))d.size=outs[0]||'';
 return hd('#/p/'+p.id)+`<form id="nf" novalidate class="pad"><h1 class="h1" style="margin-top:22px">${t('notify')}</h1><p class="sub">${esc(nm(p))}${colName(v)?' · '+esc(colName(v)):''}</p>
  ${noSize(p)?'':`<div class="szs" role="group" aria-label="${t('size')}">${outs.map(s=>`<button type="button" class="sz" data-a="nsz" data-s="${esc(s)}" aria-pressed="${d.size===s}">${esc(s)}</button>`).join('')}</div>`}
  <label class="card tel" style="font-size:17px"><input id="n-contact" maxlength="60" aria-label="${t('ntContact')}" placeholder="${t('ntContact')}" value="${esc(d.contact!=null?d.contact:S.draft.phone?'+998 '+S.draft.phone:'')}"></label><p class="err" id="e-contact" role="alert" hidden></p>
  <div class="bar"><button class="btn" type="submit">${t('ntSend')}</button></div></form>`}

/* ---------- tab bar, drawing a screen ---------- */
/* a mouse can pull the sideways rows too (laptop); a pull is not a click */
addEventListener('pointerdown',e=>{const g=e.pointerType==='mouse'&&!e.button&&e.target.closest('.rail,.hr-s,.chips');if(!g)return;const x=e.clientX,l=g.scrollLeft;let on=0;
 const mv=v=>{const d=v.clientX-x;if(!on&&Math.abs(d)<6)return;on=1;g.style.scrollSnapType='none';g.scrollLeft=l-d},
 up=()=>{removeEventListener('pointermove',mv);removeEventListener('pointerup',up);if(!on)return;const w=g.clientWidth,h=g.classList.contains('hr-s');if(h)g.scrollTo({left:Math.round((g.scrollLeft+(g.scrollLeft>l?.35:-.35)*w)/w)*w,behavior:'smooth'});setTimeout(()=>{g.style.scrollSnapType=''},h?450:0);
  const no=c=>{c.preventDefault();c.stopPropagation()};addEventListener('click',no,{capture:true,once:true});setTimeout(()=>removeEventListener('click',no,true),60)};
 addEventListener('pointermove',mv);addEventListener('pointerup',up)});
addEventListener('dragstart',e=>{if(e.target.closest&&e.target.closest('.rail,.hr-s,.chips'))e.preventDefault()});
const TABS=['home','catalog','brand','sale','search','looks','saved','bag','orders','profile'];
function tabbar(pg){const cur=a=>a.includes(pg)?' aria-current="page"':'',it=(h,a,i,n,x)=>`<a href="${h}"${cur(a)}><span>${ic(i)}${x||''}</span><em>${n}</em></a>`;
 return `<nav class="tb" aria-label="${esc(STORE.name)}">${it('#/',['home'],'home',t('home'))}${it('#/catalog',['catalog','brand','search','p','sale'],'look',t('col'))}${LK?it('#/looks',['looks','look'],'look',t('looks')):''}${it('#/saved',['saved'],'save',t('saved'))}${it('#/bag',['bag'],'bag',t('bag'),'<b data-count hidden></b>')}${it('#/profile',['orders','profile'],'user',t('profile'))}</nav>`}
async function refreshOrders(){clearTimeout(trackT);const on=()=>['orders','done','home'].includes(parse().page);if(!API||!on())return;let ch=false;
 await Promise.all(S.orders.filter(o=>!FINAL.includes(o.st)).map(async o=>{try{const st=await status(o.ref,o.ph4);if(st!==o.st&&!(st==='gone'&&Date.now()-o.at<6e4)){o.st=st;ch=true}}catch(e){}}));
 if(ch){LS.set('orders',S.orders);if(on())render({keep:true,quiet:true})}
 if(on()&&S.orders.some(o=>!FINAL.includes(o.st)))trackT=setTimeout(()=>{if(!document.hidden)refreshOrders()},20000)}

let byClick=false,curHash=location.hash,lastHTML='',moved=false;const pos={};
const go=(h,rep)=>{byClick=true;if(rep)location.replace(location.href.split('#')[0]+h);else location.hash=h};
function render(o){o=o||{};const r=parse(),y=scrollY;let h,title='',pg=r.page;
 if(pg==='visit')pg='home';
 if(pg==='home')h=vHome();
 else if(pg==='catalog'){h=vCatalog(r.id);title=t('col')}
 else if(pg==='brand'&&BRANDS[r.id]){h=vBrand(BRANDS[r.id]);title=BRANDS[r.id].name}
 else if(pg==='sale'&&shelf(+r.id).length){h=vShelf(+r.id);title=t('saleW')}
 else if(pg==='sale')return go('#/catalog',1);
 else if(pg==='search'){h=vSearch();title=t('search')}
 else if(pg==='p'&&P[r.id]){h=vProduct(P[r.id],r.sub);title=nm(P[r.id])}
 else if(pg==='looks'&&LK){h=vLooks();title=t('looks')}
 else if(pg==='look'&&LOOK[r.id]){h=vLook(LOOK[r.id]);title=nm(LOOK[r.id])}
 else if(pg==='saved'){h=vSaved();title=t('saved')}
 else if(pg==='bag'){h=vBag();title=t('bag')}
 else if(pg==='sizes'){if(!S.pick)return go('#/bag',1);h=vSizes();title=t('sizes')}
 else if(pg==='phone'){h=vPhone();title=t('phoneH')}
 else if(pg==='order'){if(!S.bag.length)return go('#/bag',1);if(!normPhone(S.draft.phone).ok)return go('#/phone',1);h=vOrder();title=t('order')}
 else if(pg==='done'){const rec=S.orders.find(x=>x.ref===r.id);if(!rec)return go('#/orders',1);h=vDone(rec);title=t('thanks')}
 else if(pg==='review'){const rec=S.orders.find(x=>x.ref===r.id);if(!rec||(stOf(rec)!=='delivered'&&!rec.rv))return go('#/orders',1);h=vReview(rec);title=t('rvH')}
 else if(pg==='orders'||pg==='profile'){pg='orders';h=vOrders();title=t('profile')}
 else if(pg==='notify'&&P[r.id]){h=vNotify(P[r.id],varOf(P[r.id],r.sub).id);title=t('notify')}
 else{pg='nf';h=hd('#/')+`<div class="ttl"><h1 class="h1">${t('notFound')}</h1></div>`+empty('');title=t('notFound')}
 const tab=TABS.includes(pg)||pg==='nf';if(tab)h+=tabbar(pg);
 if(!(o.keep&&h===lastHTML))app.innerHTML=h;lastHTML=h;document.title=(title?title+' · ':'')+STORE.name;
 document.documentElement.lang=S.lang;document.body.dataset.page=pg;document.body.dataset.bar=tab?'':'1';counts();
 if(o.keep)scrollTo(0,y);else if(r.page==='visit'){const v=$('#visit');v&&v.scrollIntoView()}else scrollTo(0,byClick?0:pos[location.hash]||0);
 byClick=false;barSz();
 if(pg==='looks'){const g=$('#pgr');if(g){const c=g.children[S.li||0];if(c&&S.li)g.scrollLeft=c.offsetLeft-16;g.addEventListener('scroll',pager,{passive:true})}}
 if(pg==='home')hero();
 if(pg==='p')dots();
 const tc=$('meta[name=theme-color]');if(tc)tc.content=pg==='home'?'#38141B':'#38141b';
 if(pg==='search'&&!o.keep){const q=$('#q');q&&q.focus()}
 if((pg==='orders'||pg==='done'||pg==='home')&&!o.quiet)refreshOrders()}
function dots(at){const g=$('#gal'),w=$('#ths');if(!g)return;let on=0;
 const mark=(i,soft)=>{on=i;$$('#gdots i').forEach((e,k)=>e.classList.toggle('on',k===i));if(!w)return;const b=$$('button',w);b.forEach((e,k)=>e.setAttribute('aria-pressed',k===i));if(b[i])w.scrollTo({left:b[i].offsetLeft-(w.clientWidth-b[i].offsetWidth)/2,behavior:soft?'smooth':'auto'})};
 if(at){g.scrollLeft=at*g.clientWidth;mark(at)}
 g.addEventListener('scroll',()=>{const i=Math.round(g.scrollLeft/g.clientWidth);if(i!==on)mark(i,1)},{passive:true})}
function pager(){const g=$('#pgr');if(!g||!g.children.length)return;const w=g.children[0].offsetWidth+12,i=Math.max(0,Math.min(g.children.length-1,Math.round(g.scrollLeft/w)));if(i===S.li)return;S.li=i;
 $('#pg-n').textContent=(i+1)+' / '+g.children.length;$('#pg-b').dataset.l=STORE.looks[i].id;$$('#pg-d i').forEach((e,k)=>e.classList.toggle('on',k===i))}

/* ---------- sending the order (no name on the form: the shop calls the phone number) ---------- */
function sendBtn(){const b=$('#send');if(b){b.disabled=S.busy;b.textContent=t(S.busy?'sending':'sendOrder')}}
async function send(){if(S.busy||!S.bag.length)return;const d=S.draft,ph=normPhone(d.phone);if(!ph.ok)return go('#/phone');
 const typed=d.address.trim(),del=d.method==='delivery',bad=del&&!d.loc&&typed.length<3;showErr('e-address',bad?t('eAddr2'):'');if(bad){$('#f-address').focus();return}
 const address=del?[typed,d.loc?t('locWord')+': '+d.loc:''].filter(Boolean).join(' · ').slice(0,400):'';
 const o={name:(d.name||'').trim().slice(0,60)||t('customer'),phone:ph.show,ph4:ph.loc.slice(-4),method:d.method,address,comment:d.comment.trim().slice(0,500),lines:S.bag.map(l=>Object.assign({},l))},key=okey(o);
 S.busy=true;showErr('e-send','');sendBtn();cap('checkout_submit',{lang:S.lang});
 try{await prevCheck(key);await Promise.race([loadStock(),wait(2500)]);
  if(!(S.pend&&S.pend.key===key)&&o.lines.some(short))throw Error('sold');
  const rec=await post(o,key);S.pend=null;LS.del('pend');keepOrder(rec);pushOn(false).catch(()=>{});cap('order_placed',{ref:rec.ref,total:fmt(sum(o.lines)),lang:S.lang});
  S.bag=[];saveBag();d.comment='';LS.set('draft',d);S.busy=false;go('#/done/'+rec.ref,1);
 }catch(x){S.busy=false;
  if(x.message==='prev'){S.pend=null;LS.del('pend');keepOrder(x.rec);
   const same=a=>JSON.stringify(a.map(l=>[l.pid,l.v,l.size,l.qty]));if(same(x.rec.lines)===same(S.bag)){S.bag=[];saveBag()}
   S.note=t('ePrev',{r:x.rec.ref});go('#/done/'+x.rec.ref,1);return}
  if(x.message==='sold'){S.pend=null;LS.del('pend');loadStock();S.sold=1;go('#/bag',1);return}
  sendBtn();showErr('e-send',t('eSend'))}}

/* ---------- what a tap does ---------- */
const A={
 pushon(el){el.disabled=true;pushOn(true).then(ok=>{toast(t(ok?'pnOk':'pnNo'));render({keep:true})}).catch(()=>{toast(t('pnNo'));render({keep:true})})},
 rvstar(el){const d=S.rv;if(!d)return;const tx=$('#rv-text');if(tx)d.text=tx.value;d.stars=+el.dataset.n;render({keep:true})},
 rvdel(el){const d=S.rv;if(!d)return;const x=d.ph.splice(+el.dataset.i,1)[0];if(x)URL.revokeObjectURL(x.url);render({keep:true})},
 zoom(el){const p=P[parse().id],g=$('#gal');if(!p||!g||!window.omcZoom)return;const a=photosOf(p,selOf(p).v).filter(id=>PHOTOS[id]),m=$$('img',g),sharp=m.some(x=>/\.avif$/.test(x.currentSrc)),at=el.dataset.i==null?Math.round(g.scrollLeft/g.clientWidth):+el.dataset.i;cap('zoom',{id:p.id,photo:a[at]});
  omcZoom({n:a.length,at,alt:nm(p),box:i=>(PHOTOS[a[i]]||[])[4]?[0,0,1,1]:box(a[i]),t:{close:t('close'),prev:t('zPrev'),next:t('zNext'),zin:t('zoom'),zout:t('zOut'),hint:LS.get('zoomed',0)<2?t('zHint'):''},
   src:k=>{const q=PHOTOS[a[k]],w=q[3]||q[2],z=((window.FIT||{})[a[k]]||[])[4];return sharp&&q[2]?{low:av(q,'s'),mid:m[k]&&m[k].complete&&m[k].currentSrc||av(q,'l'),big:av(q,z?'z':q[3]?'x':'l'),cut:z?omcCut(a[k]):null,full:z?w*2:w}:{mid:R+q[0],full:720}},
   done:i=>{g.scrollLeft=i*g.clientWidth}});LS.set('zoomed',Math.min(9,LS.get('zoomed',0)+1))},
 back(el){if(moved&&history.length>1)history.back();else go(el.dataset.to||'#/')},
 share(el){const k=el.dataset.k,id=el.dataset.id,o=k==='l'?LOOK[id]:P[id];if(!o)return;
  const url=location.href.split('#')[0]+(k==='l'?'#/look/'+id:'#/p/'+id+(variants(o).length>1?'/'+selOf(o).v:''));cap('share',{kind:k==='l'?'look':'product',id});
  if(navigator.share){navigator.share({title:nm(o)+' · '+STORE.name,text:nm(o),url}).catch(()=>{});return}
  copyText(url).then(()=>toast(t('copied'))).catch(()=>{})},
 lang(el){S.lang=el.dataset.l;LS.set('lang',S.lang);render({keep:true})},
 save(el){const id=el.dataset.id,i=S.saved.indexOf(id);if(i<0)S.saved.unshift(id);else S.saved.splice(i,1);LS.set('saved',S.saved);
  if(parse().page==='saved'&&i>=0){render({keep:true});return}
  $$(`[data-a="save"][data-id="${id}"]`).forEach(b=>b.setAttribute('aria-pressed',i<0))},
 qty(el){const l=S.bag.find(x=>lkey(x)===el.dataset.k);if(!l)return;l.qty=Math.min(20,Math.max(1,l.qty+(+el.dataset.d)));saveBag();render({keep:true})},
 rm(el){S.bag=S.bag.filter(x=>lkey(x)!==el.dataset.k);saveBag();render({keep:true})},
 /* a new colour starts at the front; the shoes have the same nine views in every colour, so they stay on the view */
 pv(el){const p=P[parse().id];if(!p)return;const s=selOf(p),g=$('#gal'),at=g&&p.cat==='shoes'?Math.round(g.scrollLeft/g.clientWidth):0;s.v=el.dataset.v;selOf(p);drawPics(p,at);drawBuy(p)},
 /* a small picture: slide to the next one, jump to a far one (sliding past nine pictures would load them all) */
 view(el){const g=$('#gal'),i=+el.dataset.i;g&&g.scrollTo({left:g.clientWidth*i,behavior:Math.abs(g.scrollLeft/g.clientWidth-i)>1.5?'auto':'smooth'});scrollTo({top:0,behavior:'smooth'})},
 side(el){const p=P[parse().id];if(!p)return;const s=selOf(p);s.side=+el.dataset.s;drawPics(p,0);drawBuy(p)},
 pedit(){S.pedit=true;render();const n=$('#u-name');n&&n.focus()},
 psz(el){const p=P[parse().id];if(!p)return;selOf(p).size=el.dataset.s;rememberSize(p,el.dataset.s);drawBuy(p)},
 add(el){const p=P[el.dataset.id],s=selOf(p);if(!s.size){showErr('pp-e',t('pickSize'));const e=$('#pp-e');e&&e.scrollIntoView({block:'center'});return}
  addLines([{pid:p.id,v:s.v,size:s.size,qty:1}]);toast(t('added'));go('#/bag')},
 addone(el){const p=P[el.dataset.id],v=el.dataset.v;if(noSize(p)){addLines([{pid:p.id,v,size:ONE,qty:1}]);toast(t('added'));go('#/bag');return}
  S.pick={items:[{pid:p.id,v,size:startSize(p,v),off:varOut(p,v)}]};go('#/sizes')},
 addlook(el){const L=LOOK[el.dataset.l];if(!L)return;S.pick={items:L.slots.filter(s=>P[s.pid]).map(s=>{const p=P[s.pid];return {pid:p.id,v:s.color,size:startSize(p,s.color),off:varOut(p,s.color)}})};go('#/sizes')},
 addset(el){const L=LOOK[el.dataset.l];if(!L)return;S.pick={items:L.slots.filter(x=>P[x.pid]).slice(0,+el.dataset.n).map(x=>{const p=P[x.pid];return {pid:p.id,v:x.color,size:startSize(p,x.color),off:varOut(p,x.color)}})};go('#/sizes')},
 addwith(el){const p=P[el.dataset.id];if(!p)return;const s=selOf(p);S.pick={items:[{p,v:s.v}].concat(wearWith(p,s.v).slice(0,2)).map(x=>({pid:x.p.id,v:x.v,size:x.p===p&&s.size||startSize(x.p,x.v),off:varOut(x.p,x.v)}))};cap('add_set',{id:p.id});go('#/sizes')},
 find(el){S.q=el.dataset.q;const q=$('#q');if(q)q.value=S.q;$('#res').innerHTML=results(S.q);scrollTo(0,0)},
 sz(el){const d=S.pick,x=d.items[+el.dataset.i];x.size=el.dataset.s;rememberSize(P[x.pid],x.size);
  d.items.forEach(y=>{if(!y.size&&!y.off&&groupOf(P[y.pid])===groupOf(P[x.pid]))y.size=startSize(P[y.pid],y.v)});render({keep:true})},
 addsel(){const d=S.pick,live=d.items.filter(x=>!x.off);if(live.some(x=>!x.size)){showErr('e-sz',t('pickSize'));return}
  addLines(live.map(x=>({pid:x.pid,v:x.v,size:x.size,qty:1})));S.pick=null;toast(t('added'));go('#/bag',1)},
 toorder(){if(S.bag.length)go(normPhone(S.draft.phone).ok?'#/order':'#/phone')},
 loc(){if(!navigator.geolocation){showErr('e-loc',t('locErr'));return}S.locBusy=1;showErr('e-loc','');$('#loc').innerHTML=locBox();
  navigator.geolocation.getCurrentPosition(g=>{S.locBusy=0;S.draft.loc='https://maps.google.com/?q='+g.coords.latitude.toFixed(5)+','+g.coords.longitude.toFixed(5);LS.set('draft',S.draft);
   const b=$('#loc');if(b){b.innerHTML=locBox();showErr('e-address','');$('#f-address').placeholder=t('addrMore')}},
  ()=>{S.locBusy=0;const b=$('#loc');if(b){b.innerHTML=locBox();showErr('e-loc',t('locErr'));$('#f-address').focus()}},{enableHighAccuracy:true,timeout:12000,maximumAge:60000})},
 locrm(){S.draft.loc='';LS.set('draft',S.draft);$('#loc').innerHTML=locBox();$('#f-address').placeholder=t('orAddr')},
 nsz(el){S.nt.size=el.dataset.s;S.nt.contact=$('#n-contact').value;render({keep:true})}
};
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#/"]');if(a){byClick=true;if(a.getAttribute('href')===(location.hash||'#/'))render();return}
 const el=e.target.closest('[data-a]');if(el&&A[el.dataset.a]&&!el.disabled){e.preventDefault();A[el.dataset.a](el)}});
document.addEventListener('submit',e=>{e.preventDefault();const id=e.target.id;
 if(id==='of')send();
 else if(id==='rf')sendReview();
 else if(id==='uf'){const raw=$('#u-phone').value.trim(),ph=normPhone(raw);if(raw&&!ph.ok){showErr('e-uphone',t('ePhone'));$('#u-phone').focus();return}
  showErr('e-uphone','');S.draft.name=$('#u-name').value.trim().replace(/\s+/g,' ').slice(0,60);S.draft.phone=raw?fmtPhone(ph.loc):'';LS.set('draft',S.draft);S.pedit=false;render();scrollTo(0,0);toast(t('savedP'))}
 else if(id==='pf'){const ph=normPhone($('#f-phone').value);if(!ph.ok){showErr('e-phone',t('ePhone'));$('#f-phone').focus();return}
  S.draft.phone=fmtPhone(ph.loc);LS.set('draft',S.draft);go(S.bag.length?'#/order':'#/bag',1)}
 else if(id==='nf'){const d=S.nt,c=validContact($('#n-contact').value);if(!c){showErr('e-contact',t('eContact'));$('#n-contact').focus();return}
  if(API)fetch(tbl('notify'),{method:'POST',headers:hdr({Prefer:'return=minimal'}),body:JSON.stringify({pid:d.pid,color:d.v||'',size:d.size||ONE,name:'',contact:c,lang:S.lang})}).catch(()=>{});
  d.done=1;render({keep:true})}});
document.addEventListener('input',e=>{const f=e.target;if(!f.closest)return;
 if(f.id==='rv-text'){if(S.rv)S.rv.text=f.value;return}
 if(f.id==='q'){S.q=f.value;$('#res').innerHTML=results(S.q);return}
 if(f.name==='phone'){const v=fmtPhone(f.value);if(v!==f.value)f.value=v;showErr('e-phone','');return}
 if(!f.closest('#of'))return;
 if(f.name==='method'){$('#f-del').hidden=f.value!=='delivery';$('#f-pick').hidden=f.value==='delivery'}
 if(f.name in S.draft){S.draft[f.name]=f.value;LS.set('draft',S.draft)}
 if(f.name==='address')showErr('e-address','')});
document.addEventListener('change',e=>{const f=e.target;if(f&&f.id==='rv-file'&&f.files&&f.files.length)addPhotos(f.files)});
addEventListener('hashchange',()=>{moved=true;pos[curHash]=scrollY;curHash=location.hash;render();app.focus({preventScroll:true})});
document.addEventListener('visibilitychange',()=>{if(!document.hidden){loadStock();loadSite();refreshOrders()}});
if('scrollRestoration' in history)history.scrollRestoration='manual';
if(typeof S.draft.loc!=='string')S.draft.loc='';

render();loadStock();loadSite();loadReviews();pushOn(false).catch(()=>{});
/* a phone that already gets the shop's messages takes a new version of their small worker at once */
if(PUSH_OK&&Notification.permission==='granted')navigator.serviceWorker.getRegistration(R+'push/').then(r=>r&&r.update()).catch(()=>{});setInterval(()=>{if(!document.hidden){loadStock();loadSite()}},30000);
})();
