/* Old Money Club v2: looks first, sizes asked once, order with two fields.
   Routes: #/ looks, #/rail, #/bag, #/club, #/thanks/<no>, #/order/<no> */
(()=>{
'use strict';
const D=window.OMC,$=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const RM=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const store={get(k,d){try{const v=localStorage.getItem('omc2-'+k);return v==null?d:JSON.parse(v)}catch(e){return d}},set(k,v){try{localStorage.setItem('omc2-'+k,JSON.stringify(v))}catch(e){}}};

const T={
uz:{club:'Klub',tLooks:'Obrazlar',tRail:'Kiyimlar',tBag:'Savat',lang:'RU',look:'Obraz',of:'/',pieces:n=>`${n} ta buyum`,takeLook:'Shu obrazni olish',swipe:'Keyingi obraz uchun yuqoriga suring',endH:'Hammasi ilgichda',toRail:'Kiyimlarni ko‘rish',
 railH:'Kiyimlar',railSub:'Bittasini bosing',all:'Hammasi',onRail:n=>`${n} ta kiyim`,
 colour:'Rang',size:'O‘lcham',addBag:'Savatga',orderNow:'Buyurtma berish',added:'Savatga qo‘shildi',goes:'Bunga mos keladi',
 sizeH:'O‘lchamingiz qanday?',sizeSub:'Bir marta tanlaysiz, keyin hammasi shu o‘lchamda ochiladi.',top:'Ustki kiyim',waist:'Shim',shoes:'Poyabzal',dunno:'Bilmayman, do‘kon yordam bersin',save:'Davom etish',changeSize:'O‘lchamni o‘zgartirish',helpSize:'o‘lchamni do‘kon aytadi',
 orderH:'Buyurtma',name:'Ismingiz',phone:'Telefon raqamingiz',orderNote:'Do‘kon qo‘ng‘iroq qilib o‘lcham, manzil va to‘lovni siz bilan kelishadi.',send:'Buyurtmani yuborish',needName:'Ismingizni yozing',needPhone:'Raqamni to‘liq yozing',
 bagH:'Savat',bagEmpty:'Savat hozircha bo‘sh',bagGo:'Obrazlarni ko‘rish',remove:'Olib tashlash',total:'Jami',
 thanksH:'Rahmat! Buyurtma qabul qilindi',thanksP:'Do‘kon tez orada sizga qo‘ng‘iroq qiladi.',orderNo:'Buyurtma raqami',track:'Holatini ko‘rish',home:'Obrazlarga qaytish',
 stH:'Buyurtma holati',st:['Qabul qilindi','Tasdiqlandi','Yo‘lda','Yetkazildi'],notFound:'Bu raqamli buyurtma shu telefonda topilmadi.',
 clubH:'Klub haqida',clubTxt:'Sokin ranglar, toza siluet va yaxshi mato.',clubNote:'Brend tarixi egasining o‘z so‘zlari bilan shu yerga yoziladi.',store:'Andijondagi butik',call:'Qo‘ng‘iroq qilish',tg:'Telegram',ig:'Instagram',map:'Xaritada ochish',branches:'Toshkentdagi filiallar',branchesTxt:'Manzillar tez orada',
 demo:'Namuna: rasmlar va narxlar misol uchun, buyurtmalar do‘konga yuborilmaydi.'},
ru:{club:'Клуб',tLooks:'Образы',tRail:'Одежда',tBag:'Корзина',lang:'UZ',look:'Образ',of:'/',pieces:n=>`${n} ${n%10===1&&n%100!==11?'вещь':(n%10>=2&&n%10<=4&&(n%100<10||n%100>=20))?'вещи':'вещей'}`,takeLook:'Взять этот образ',swipe:'Листайте вверх к следующему образу',endH:'Вся одежда на вешалке',toRail:'Смотреть одежду',
 railH:'Одежда',railSub:'Нажмите на любую вещь',all:'Всё',onRail:n=>`${n} вещей`,
 colour:'Цвет',size:'Размер',addBag:'В корзину',orderNow:'Заказать',added:'Добавлено в корзину',goes:'С этим носят',
 sizeH:'Какой у вас размер?',sizeSub:'Выберите один раз, и всё будет открываться в вашем размере.',top:'Верх',waist:'Брюки',shoes:'Обувь',dunno:'Не знаю, пусть магазин поможет',save:'Продолжить',changeSize:'Изменить размер',helpSize:'размер подскажет магазин',
 orderH:'Заказ',name:'Ваше имя',phone:'Ваш телефон',orderNote:'Магазин позвонит и согласует размер, адрес и оплату.',send:'Отправить заказ',needName:'Напишите имя',needPhone:'Напишите номер полностью',
 bagH:'Корзина',bagEmpty:'Корзина пока пуста',bagGo:'Смотреть образы',remove:'Убрать',total:'Итого',
 thanksH:'Спасибо! Заказ принят',thanksP:'Магазин скоро вам позвонит.',orderNo:'Номер заказа',track:'Статус заказа',home:'К образам',
 stH:'Статус заказа',st:['Принят','Подтверждён','В пути','Доставлен'],notFound:'Заказ с таким номером на этом телефоне не найден.',
 clubH:'О клубе',clubTxt:'Спокойные цвета, чистый силуэт и хорошая ткань.',clubNote:'Здесь будет история бренда словами владельца.',store:'Бутик в Андижане',call:'Позвонить',tg:'Telegram',ig:'Instagram',map:'Открыть карту',branches:'Филиалы в Ташкенте',branchesTxt:'Адреса скоро',
 demo:'Образец: фото и цены для примера, заказы в магазин не уходят.'}};
let L=store.get('lang',null);const t=k=>T[L||'uz'][k];const nm=o=>o[L]||o.uz;

const P=Object.fromEntries(D.products.map(p=>[p.id,p])),LOOKS=D.looks;
const img=(n,th)=>`img/p/${th?'t/':''}${n}.webp`,limg=(l,th)=>`img/looks/${th?'t/':''}${l.file}.webp`;
const variant=(p,c)=>p.variants.find(v=>v.c===c)||p.variants[0];
const cName=c=>D.colors[c]?nm(D.colors[c]):c;
const money=n=>n.toLocaleString('ru-RU').replace(/\u00a0/g,' ')+(L==='ru'?' сум':' so‘m');
const lookTotal=l=>l.pieces.reduce((s,x)=>s+(P[x.pid]?P[x.pid].price:0),0);

/* sizes are asked once: top, waist, shoes, or "help me" */
let my=store.get('my',null);/* {top:'L',waist:'32',shoes:'42'} or {help:true} */
const sizeFor=p=>!p.group?null:my&&!my.help&&my[p.group]?my[p.group]:null;
const sizeLabel=(p,s)=>p.group?(s||t('helpSize')):'';

let bag=store.get('bag',[]);
const saveBag=()=>{store.set('bag',bag);const n=bag.length,b=$('#bagn');b.hidden=!n;b.textContent=n;b.classList.remove('bump');void b.offsetWidth;if(n)b.classList.add('bump')};
const addToBag=(pid,c,size)=>{if(!bag.some(x=>x.pid===pid&&x.c===c&&x.size===size))bag.push({pid,c,size:size||null});saveBag()};
const bagTotal=()=>bag.reduce((s,x)=>s+(P[x.pid]?P[x.pid].price:0),0);

function fly(el){if(!el||RM())return;const r=el.getBoundingClientRect(),to=$('#tabs [data-tab=bag] svg').getBoundingClientRect();const f=document.createElement('img');f.src=el.currentSrc||el.src;f.className='fly';Object.assign(f.style,{left:r.left+'px',top:r.top+'px',width:r.width+'px',height:r.height+'px'});document.body.appendChild(f);
 const dx=to.left+to.width/2-(r.left+r.width/2),dy=to.top+to.height/2-(r.top+r.height/2);
 f.animate([{transform:'translate(0,0) scale(1)'},{transform:`translate(${dx*.45}px,${dy*.35-60}px) scale(.5)`,offset:.45},{transform:`translate(${dx}px,${dy}px) scale(.06)`,opacity:.3}],{duration:820,easing:'cubic-bezier(.5,0,.2,1)'}).onfinish=()=>f.remove()}
function toast(m){const e=$('#toast');e.textContent=m;e.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(()=>e.classList.remove('on'),2000)}

/* opening */
function gate(){const g=$('#gate');const seen=store.get('seen',false);if(seen&&L){g.remove();return start()}if(seen)g.classList.add('quick');requestAnimationFrame(()=>setTimeout(()=>g.classList.add('ajar'),seen?60:500))}
document.addEventListener('click',e=>{const b=e.target.closest('[data-act=enter]');if(!b)return;L=b.dataset.lang;store.set('lang',L);store.set('seen',true);const g=$('#gate');g.classList.add('open','gone');start();setTimeout(()=>g.remove(),1700)});

const app=$('#app');let cleanup=null;
function paint(html,paper){if(cleanup){cleanup();cleanup=null}document.body.classList.toggle('paper',!!paper);$('.hd-mark img').src=paper?'img/brand/wordmark-walnut.png':'img/brand/wordmark-gold.png';app.innerHTML=html;const v=app.firstElementChild;if(v&&v.classList.contains('view'))v.classList.add('enter')}
function words(){document.documentElement.lang=L;$$('[data-t]').forEach(e=>e.textContent=t(e.dataset.t));$('.hd-lang').textContent=t('lang')}

/* Looks: the outfit fills the screen; its pieces sit along the bottom */
function vLooks(){
 const html=LOOKS.map((l,i)=>`<section class="look" data-i="${i}" aria-label="${esc(nm(l))}">
  ${l.video?`<video class="look-media" src="img/looks/${l.file}.mp4" poster="${limg(l)}" muted loop playsinline preload="none"></video>`:`<img class="look-media" src="${limg(l)}" alt="${esc(nm(l))}" ${i?'loading="lazy"':'fetchpriority="high"'} width="900" height="1600">`}
  <div class="look-info"><p class="look-no">${t('look')} ${i+1}${t('of')}${LOOKS.length}</p><h2 class="look-name">${esc(nm(l))}</h2>
   <div class="look-pcs">${l.pieces.filter(x=>P[x.pid]).map(x=>`<button data-act="product" data-pid="${x.pid}" data-c="${x.c}" aria-label="${esc(nm(P[x.pid]))}"><img src="${img(variant(P[x.pid],x.c).imgs[0],1)}" alt="" loading="lazy" width="400" height="533"></button>`).join('')}</div>
   <button class="btn btn-gold btn-wide" data-act="takelook" data-i="${i}">${t('takeLook')}, ${money(lookTotal(l))}</button></div>
  ${i===0?`<p class="swipe-hint">${t('swipe')}</p>`:''}</section>`).join('');
 paint(`<div class="looks" id="looks">${html}<section class="looks-end"><div><p>${t('endH')}</p><a class="btn btn-gold" href="#/rail">${t('toRail')}</a></div></section></div>`,false);
 const box=$('#looks');
 const io=new IntersectionObserver(es=>es.forEach(e=>{const s=e.target,on=e.intersectionRatio>.6;s.classList.toggle('on',on);const v=$('video',s);if(v){on?v.play().catch(()=>{}):v.pause()}}),{root:box,threshold:[0,.6]});
 $$('.look',box).forEach(s=>io.observe(s));box.scrollTop=store.get('lookY',0);let q;box.addEventListener('scroll',()=>{clearTimeout(q);q=setTimeout(()=>store.set('lookY',box.scrollTop),200)},{passive:true});
 cleanup=()=>io.disconnect();
}

/* The Rail: every garment hangs in the same corner, so swiping feels like moving along one rail */
let railCat='all';
function vRail(){
 const cats=D.cats.filter(c=>D.products.some(p=>p.cat===c.id));const list=D.products.filter(p=>railCat==='all'||p.cat===railCat);
 paint(`<div class="view paperv"><h1 class="page-h">${t('railH')}</h1><p class="page-sub">${t('railSub')}</p>
  <div class="chips" role="group">${[{id:'all',uz:T.uz.all,ru:T.ru.all},...cats].map(c=>`<button class="chip" data-act="cat" data-cat="${c.id}" aria-pressed="${c.id===railCat}">${esc(nm(c))}</button>`).join('')}</div>
  <div class="rail"><div class="rail-track" id="track">${list.map(p=>{const v=p.variants[0];return `<div class="hang"><button class="hang-btn" data-act="product" data-pid="${p.id}" data-c="${v.c}"><img class="hang-img" src="${img(v.imgs[0])}" alt="${esc(nm(p))}" loading="lazy" width="900" height="1200"><p class="hang-name">${esc(nm(p))}</p><p class="hang-price">${money(p.price)}</p><span class="hang-dots">${p.variants.map(x=>`<i style="background:${(D.colors[x.c]||{}).hex}"></i>`).join('')}</span></button></div>`}).join('')}</div></div>
  <p class="rail-count">${t('onRail')(list.length)}</p>
  <div class="grid">${list.map(p=>{const v=p.variants[0];return `<button class="tile" data-act="product" data-pid="${p.id}" data-c="${v.c}"><img src="${img(v.imgs[0],1)}" alt="" loading="lazy" width="400" height="533"><b>${esc(nm(p))}</b><span>${money(p.price)}</span></button>`}).join('')}</div></div>`,true);
 const tr=$('#track'),items=$$('.hang',tr);let last=tr.scrollLeft,ang=0,va=0,raf=0,lt=performance.now();
 const loop=now=>{const dt=Math.min(40,now-lt)/16.7;lt=now;const x=tr.scrollLeft,vel=(x-last)/dt;last=x;va+=(-vel*.06-ang*.08)*dt;va*=Math.pow(.86,dt);ang=Math.max(-12,Math.min(12,ang+va*dt));
  const mid=x+tr.clientWidth/2;items.forEach(it=>{const d=(it.offsetLeft+it.offsetWidth/2-mid)/tr.clientWidth;it.style.transform=`rotate(${(ang*(1-Math.min(1,Math.abs(d))*.5)).toFixed(2)}deg)`;it.style.opacity=(1-Math.min(.45,Math.abs(d)*.55)).toFixed(3)});raf=requestAnimationFrame(loop)};
 if(!RM())raf=requestAnimationFrame(loop);cleanup=()=>cancelAnimationFrame(raf);
}

function vBag(){
 if(!bag.length)return paint(`<div class="view paperv"><h1 class="page-h">${t('bagH')}</h1><div class="empty"><p>${t('bagEmpty')}</p><a class="btn btn-ink" href="#/">${t('bagGo')}</a></div></div>`,true);
 paint(`<div class="view paperv"><h1 class="page-h">${t('bagH')}</h1>${bag.map((x,i)=>{const p=P[x.pid];if(!p)return '';return `<div class="line"><button data-act="product" data-pid="${p.id}" data-c="${x.c}"><img src="${img(variant(p,x.c).imgs[0],1)}" alt="" width="400" height="533"></button><div><p class="line-n">${esc(nm(p))}</p><p class="line-m">${esc(cName(x.c))}${p.group?', '+esc(sizeLabel(p,x.size)):''}</p><button class="line-x" data-act="rm" data-i="${i}">${t('remove')}</button></div><p class="line-p">${money(p.price)}</p></div>`}).join('')}
  <div class="total"><span>${t('total')}</span><b>${money(bagTotal())}</b></div><div class="pad"><button class="btn btn-gold btn-wide" data-act="orderbag">${t('orderNow')}</button></div><p class="demo-note">${t('demo')}</p></div>`,true);
}
function vThanks(no){paint(`<div class="view paperv"><div class="thanks"><div><div class="seal">OMC</div><h1>${t('thanksH')}</h1><p>${t('thanksP')}</p><p class="no">${t('orderNo')}: ${esc(no)}</p><a class="btn btn-ink" style="margin-top:26px" href="#/order/${esc(no)}">${t('track')}</a><p style="margin-top:18px"><a href="#/" style="text-decoration:underline;text-underline-offset:3px">${t('home')}</a></p></div></div></div>`,true)}
function vOrder(no){const o=store.get('orders',[]).find(x=>x.no===no);
 if(!o)return paint(`<div class="view paperv"><h1 class="page-h">${t('stH')}</h1><p class="pad">${t('notFound')}</p></div>`,true);
 paint(`<div class="view paperv"><h1 class="page-h">${t('stH')}</h1><p class="page-sub">${esc(o.no)}</p><ol class="steps" style="margin-top:20px">${t('st').map((s,i)=>`<li class="${i<=o.status?'done':''}">${s}</li>`).join('')}</ol>
 ${o.items.map(x=>{const p=P[x.pid];if(!p)return '';return `<div class="line"><img src="${img(variant(p,x.c).imgs[0],1)}" alt=""><div><p class="line-n">${esc(nm(p))}</p><p class="line-m">${esc(cName(x.c))}${p.group?', '+esc(sizeLabel(p,x.size)):''}</p></div><p class="line-p">${money(p.price)}</p></div>`}).join('')}<div class="total"><span>${t('total')}</span><b>${money(o.total)}</b></div></div>`,true)}
function vClub(){const F=D.facts;
 paint(`<div class="view paperv"><div class="club-hero"><img src="${limg(LOOKS[2])}" alt=""></div><h1 class="page-h">${t('clubH')}</h1><p class="club-txt">${t('clubTxt')}<em>${t('clubNote')}</em></p>
 <div class="links"><div><b>${t('store')}</b><span>${esc(nm(F.addr))}</span></div><a href="tel:${esc(F.tel)}"><b>${t('call')}</b><span>${esc(F.telShow)}</span></a>
  <a href="https://t.me/${esc(F.tg)}" target="_blank" rel="noopener"><b>${t('tg')}</b><span>@${esc(F.tg)}</span></a><a href="https://instagram.com/${esc(F.ig)}" target="_blank" rel="noopener"><b>${t('ig')}</b><span>@${esc(F.ig)}</span></a>
  <a href="https://yandex.uz/maps/?text=${encodeURIComponent('Old Money Club Andijon')}" target="_blank" rel="noopener"><b>${t('map')}</b><span>Yandex</span></a><div><b>${t('branches')}</b><span>${t('branchesTxt')}</span></div></div><p class="demo-note">${t('demo')}</p></div>`,true)}

/* sheets */
const sheet=$('#sheet'),sc=$('#sheetc');let lastFocus=null,after=null;
const X=`<button class="x" data-act="close" aria-label="×"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></svg></button>`;
function openSheet(html){lastFocus=lastFocus||document.activeElement;sc.innerHTML=`<div class="grab"><i></i></div>${X}${html}`;sc.scrollTop=0;sheet.hidden=false;requestAnimationFrame(()=>requestAnimationFrame(()=>sheet.classList.add('show')))}
function closeSheet(){if(sheet.hidden)return;sheet.classList.remove('show');after=null;setTimeout(()=>{sheet.hidden=true;sc.innerHTML='';lastFocus&&lastFocus.focus&&lastFocus.focus({preventScroll:true});lastFocus=null},RM()?0:480)}

/* product: colours swap in place, because every photo is taken in the same corner */
let sel={};
function productSheet(pid,c){const p=P[pid];if(!p)return;const v=variant(p,c);sel={pid,c:v.c,size:sizeFor(p)};
 const mates=[...new Map(LOOKS.filter(l=>l.pieces.some(x=>x.pid===pid)).flatMap(l=>l.pieces).filter(x=>x.pid!==pid&&P[x.pid]).map(x=>[x.pid,x])).values()].slice(0,8);
 openSheet(`<div class="stage" id="stage">${p.variants.map(x=>`<img class="stage-img ${x.c===v.c?'on':''}" data-c="${x.c}" src="${img(x.imgs[0])}" alt="${esc(nm(p))}, ${esc(cName(x.c))}" width="900" height="1200">`).join('')}${v.imgs[1]?`<button class="zoom" data-act="zoom" aria-label="+"><img src="${img(v.imgs[1],1)}" alt=""></button>`:''}</div>
  <div class="pd"><div class="pd-top"><h2 class="pd-name">${esc(nm(p))}</h2><p class="pd-price">${money(p.price)}</p></div><p class="pd-desc">${esc(L==='ru'?p.dr:p.du)}</p>
  ${p.variants.length>1?`<div class="row-h"><span>${t('colour')}: <b id="cn">${esc(cName(v.c))}</b></span></div><div class="sw">${p.variants.map(x=>`<button data-act="col" data-c="${x.c}" aria-pressed="${x.c===v.c}" aria-label="${esc(cName(x.c))}" style="background:${(D.colors[x.c]||{}).hex}"></button>`).join('')}</div>`:''}
  ${p.sizes?`<div class="row-h"><span>${t('size')}</span></div><div class="sizes" id="sz">${p.sizes.map(s=>`<button data-act="size" data-s="${s}" aria-pressed="${s===sel.size}">${s}</button>`).join('')}<button class="help" data-act="size" data-s="" aria-pressed="${!sel.size&&!!my}">?</button></div><p class="need-msg" id="szm">${!sel.size&&my?t('helpSize'):''}</p>`:''}
  <div class="pd-acts"><button class="btn btn-gold" data-act="buy">${t('orderNow')}</button><button class="btn btn-line" data-act="add">${t('addBag')}</button></div></div>
  ${mates.length?`<h3 class="grid-h">${t('goes')}</h3><div class="goes">${mates.map(x=>`<button data-act="product" data-pid="${x.pid}" data-c="${x.c}"><img src="${img(variant(P[x.pid],x.c).imgs[0],1)}" alt="" loading="lazy"><b>${esc(nm(P[x.pid]))}</b><span>${money(P[x.pid].price)}</span></button>`).join('')}</div>`:''}`);
}

/* size, asked once */
function sizeSheet(next){after=next;const g=['top','waist','shoes'];const cur=my&&!my.help?my:{top:null,waist:null,shoes:null};let draft={...cur};
 openSheet(`<div class="pd" style="padding-top:22px"><h2 class="pd-name">${t('sizeH')}</h2><p class="pd-desc">${t('sizeSub')}</p>
 ${g.map(k=>`<div class="row-h"><span>${t(k)}</span></div><div class="sizes" data-g="${k}">${D.sizes[k].map(s=>`<button data-act="msize" data-g="${k}" data-s="${s}" aria-pressed="${draft[k]===s}">${s}</button>`).join('')}</div>`).join('')}
 <button class="btn btn-gold btn-wide" style="margin-top:26px" data-act="msave">${t('save')}</button><button class="btn btn-wide" style="margin-top:8px;color:#594637" data-act="mhelp">${t('dunno')}</button></div>`);
 sizeSheet.draft=draft}

/* order: two fields; size, address and payment are settled on the phone call */
let who=store.get('who',{name:'',phone:'+998 '});
function orderSheet(items){openSheet(`<div class="pd" style="padding-top:22px"><h2 class="pd-name">${t('orderH')}</h2>
 <div class="mini">${items.map(x=>{const p=P[x.pid];return `<div><img src="${img(variant(p,x.c).imgs[0],1)}" alt=""><span>${esc(nm(p))}<br><small>${esc(cName(x.c))}${p.group?', '+esc(sizeLabel(p,x.size)):''}</small></span><b>${money(p.price)}</b></div>`}).join('')}</div>
 <div class="total" style="padding:14px 0 4px"><span>${t('total')}</span><b>${money(items.reduce((s,x)=>s+P[x.pid].price,0))}</b></div>
 <form id="of" novalidate><label class="f" data-f="name"><span>${t('name')}</span><input name="name" autocomplete="name" value="${esc(who.name)}"></label>
 <label class="f" data-f="phone"><span>${t('phone')}</span><input name="phone" type="tel" inputmode="tel" autocomplete="tel" value="${esc(who.phone)}"></label>
 <p class="pd-note">${t('orderNote')}</p><button class="btn btn-gold btn-wide" style="margin-top:16px" type="submit">${t('send')}</button><p class="need-msg" id="oerr"></p></form><p class="demo-note" style="margin:14px 0 0">${t('demo')}</p></div>`);
 const f=$('#of');f.addEventListener('input',e=>{who[e.target.name]=e.target.value;store.set('who',who);e.target.closest('.f').classList.remove('err')});
 f.addEventListener('submit',e=>{e.preventDefault();const bad=who.name.trim().length<2?['name','needName']:who.phone.replace(/\D/g,'').length<12?['phone','needPhone']:null;
  if(bad){$(`[data-f=${bad[0]}]`,f).classList.add('err');$('#oerr').textContent=t(bad[1]);$(`[name=${bad[0]}]`,f).focus();return}
  const no='OMC-'+String(Date.now()).slice(-6);const o={no,at:new Date().toISOString(),lang:L,name:who.name.trim(),phone:who.phone.replace(/[^\d+]/g,''),items,total:items.reduce((s,x)=>s+P[x.pid].price,0),status:0};
  const os=store.get('orders',[]);os.unshift(o);store.set('orders',os);try{window.OMC_SERVER&&OMC_SERVER.send(o)}catch(err){}
  if(items===bag||items.fromBag){bag=[];saveBag()}closeSheet();setTimeout(()=>go('#/thanks/'+no),RM()?0:300)})}
const needSizes=(next)=>{if(!my){sizeSheet(next);return true}return false};

document.addEventListener('click',e=>{const a=e.target.closest('[data-act]');if(!a)return;const d=a.dataset;
 switch(d.act){
 case 'close':closeSheet();break;
 case 'lang':L=L==='ru'?'uz':'ru';store.set('lang',L);words();route();break;
 case 'product':productSheet(d.pid,d.c);break;
 case 'cat':railCat=d.cat;vRail();break;
 case 'col':{sel.c=d.c;$$('.stage-img',sc).forEach(i=>i.classList.toggle('on',i.dataset.c===d.c));$$('.sw button',sc).forEach(b=>b.setAttribute('aria-pressed',b.dataset.c===d.c));$('#cn').textContent=cName(d.c);break}
 case 'size':sel.size=d.s||null;$$('#sz button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.s===d.s));$('#szm').textContent=d.s?'':t('helpSize');break;
 case 'zoom':{const im=$('.zoom img',sc),st=$('.stage-img.on',sc);const big=im.src.replace('/t/','/');im.src=st.src.replace('/p/','/p/t/');st.src=big;break}
 case 'add':{const p=P[sel.pid];addToBag(sel.pid,sel.c,sel.size);fly($('.stage-img.on',sc));toast(t('added'));setTimeout(closeSheet,450);break}
 case 'buy':{const it=[{pid:sel.pid,c:sel.c,size:sel.size}];if(needSizes(()=>{it[0].size=sizeFor(P[it[0].pid]);orderSheet(it)}))break;orderSheet(it);break}
 case 'takelook':{const l=LOOKS[+d.i];const mk=()=>l.pieces.filter(x=>P[x.pid]).map(x=>({pid:x.pid,c:x.c,size:sizeFor(P[x.pid])}));if(needSizes(()=>orderSheet(mk())))break;orderSheet(mk());break}
 case 'orderbag':{const mk=()=>{const it=bag.map(x=>({...x,size:x.size||sizeFor(P[x.pid])}));it.fromBag=1;return it};if(needSizes(()=>orderSheet(mk())))break;orderSheet(mk());break}
 case 'msize':{const dr=sizeSheet.draft;dr[d.g]=d.s;$$(`.sizes[data-g=${d.g}] button`,sc).forEach(b=>b.setAttribute('aria-pressed',b.dataset.s===d.s));break}
 case 'msave':{const dr=sizeSheet.draft;my={top:dr.top,waist:dr.waist,shoes:dr.shoes};if(!my.top&&!my.waist&&!my.shoes)my={help:true};store.set('my',my);const n=after;after=null;n?n():closeSheet();break}
 case 'mhelp':{my={help:true};store.set('my',my);const n=after;after=null;n?n():closeSheet();break}
 case 'rm':bag.splice(+d.i,1);saveBag();vBag();break;
 }});
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeSheet()});
(()=>{let y0=null,dy=0;sc.addEventListener('touchstart',e=>{if(sc.scrollTop<=0){y0=e.touches[0].clientY;dy=0}},{passive:true});
 sc.addEventListener('touchmove',e=>{if(y0==null)return;dy=e.touches[0].clientY-y0;if(dy>0){sc.style.transition='none';sc.style.transform=innerWidth>=760?`translate(-50%,${dy}px)`:`translateY(${dy}px)`}},{passive:true});
 sc.addEventListener('touchend',()=>{if(y0==null)return;sc.style.transition='';sc.style.transform='';if(dy>110)closeSheet();y0=null})})();

const go=h=>{if(location.hash===h)route();else location.hash=h};
function route(){const [r,arg]=location.hash.replace(/^#\/?/,'').split('/');closeSheet();
 const tab=r==='rail'?'rail':r==='bag'?'bag':r===''?'looks':'';$$('#tabs a').forEach(a=>a.classList.toggle('on',a.dataset.tab===tab));
 if(r==='rail')vRail();else if(r==='bag')vBag();else if(r==='club')vClub();else if(r==='thanks')vThanks(decodeURIComponent(arg||''));else if(r==='order')vOrder(decodeURIComponent(arg||''));else vLooks();app.focus({preventScroll:true})}
addEventListener('hashchange',route);
let started=false;function start(){if(started)return;started=true;words();saveBag();route()}
gate();
})();
