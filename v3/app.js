/* Old Money Club — shop app. Orders go to the same database the owner page reads (om_orders). */
(function(){
const D=window.OMC,COL=D.col;
const API={u:'https://tykflgxejfptzwlyumgk.supabase.co',k:'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InR5a2ZsZ3hlamZwdHp3bHl1bWdrIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTU4NzYwNTMsImV4cCI6MjExMTQ1MjA1M30.HN2Camrcl1kIKAot174CHO6dwMDqLAe6YaTB8EDcKDs',p:'om'};
const apiH=x=>Object.assign({apikey:API.k,Authorization:'Bearer '+API.k,'Content-Type':'application/json'},x||{});
const T={
uz:{nHome:'Asosiy',nCat:'Katalog',nLooks:'Obrazlar',nBout:'Butik',bag:'Savat',orders:'Buyurtmalarim',season:'Andijon butigi · Kuz — Qish 2026',seeAll:"Hammasini ko'rish",all:'Hammasi',
 looksH:'Obrazlar',looksP:"Butikda biz yig'gan to'liq obrazlar. Nuqtani bosing — buyum bilan tanishing.",inLook:'Bu obrazda',total:'Jami',addLook:"Obrazni savatga qo'shish",
 tableH:'Stol ustida',tableP:"Poyabzal, kamar, galstuk va ko'zoynak — obrazni tugatadigan narsalar.",boutH:'Butik',boutP:"Kiyimni qo'lda ushlab ko'rish uchun butikka keling — biz sizni kutamiz.",
 addrL:'Manzil',addr:"Andijon, Bananza kafesi yonida, shahar hokimiyati ro'parasida",telL:'Telefon',map:'Xaritada ochish',foot:'Old Money Club · Andijon',
 colour:'Rang',size:"O'lcham",add:"Savatga qo'shish",buyNow:'Hozir rasmiylashtirish',pick:"Avval o'lchamni tanlang",som:"so'm",ask:'Narxi — butikda',std:'Standart',
 added:"Savatga qo'shildi",goBag:"Savatga o'tish",inLooks:'Shu buyum obrazlarda',
 catH:'Katalog',items:n=>n+' ta mahsulot',sNew:'Tavsiya',sLo:'Arzonroq',sHi:'Qimmatroq',
 bagH:'Savat',emptyH:"Savat bo'sh",emptyP:"Kolleksiyadan o'zingizga yoqqanini tanlang.",toCat:"Katalogga o'tish",qty:'Soni',rm:"O'chirish",items2:'Mahsulotlar',delivery:'Yetkazib berish',delNote:"Narxini operator aytadi",checkout:'Rasmiylashtirish',bagNote:"Buyurtmadan so'ng operator qo'ng'iroq qilib, tasdiqlaydi.",
 toBag:'Savatga qaytish',ckH:'Rasmiylashtirish',ck1:"Siz bilan bog'lanish",ck2:'Qabul qilish usuli',ck3:'Tasdiqlash',fName:'Ismingiz',fPhone:'Telefon raqam',fAddr:'Manzil',fCom:"Izoh (ixtiyoriy)",
 eName:'Ismingizni yozing',ePhone:"Raqamni to'liq yozing: 9 ta raqam",eAddr:'Yetkazish uchun manzilni yozing',mDel:'Yetkazib berish',mDelS:"Andijon bo'ylab, uyingizgacha",mPick:'Olib ketish',mPickS:'Butikdan, tayyor bo‘lgach',
 payNote:"To'lov buyurtmani olganingizda — naqd yoki karta orqali. Operator qo'ng'iroq qilib, o'lcham va mavjudligini tasdiqlaydi.",send:'Buyurtma berish',sending:'Yuborilmoqda…',yourOrder:'Buyurtmangiz',
 eNet:"Internet bilan bog'lanib bo'lmadi. Qayta urinib ko'ring — buyurtma ikki marta tushmaydi.",eSold:"Ba'zi buyumlar tugab qoldi. Savatni tekshiring yoki butikka qo'ng'iroq qiling.",
 thanks:n=>'Rahmat'+(n?', '+n:'')+'!',doneP:"Buyurtmangiz butikka tushdi. Operator tez orada qo'ng'iroq qiladi.",refL:'Buyurtma raqami',myOrd:'Buyurtmalarim',cont:'Xaridni davom ettirish',
 ordH:'Buyurtmalarim',refresh:'Yangilash',noOrd:'Hali buyurtma yo‘q',noOrdP:"Buyurtma bergach, uning holatini shu yerda kuzatasiz.",
 tr_new:'Qabul qilindi',tr_called:'Tasdiqlandi',tr_packed:'Qadoqlandi',tr_shipped:"Yo'lda",tr_delivered:'Yetkazildi',tr_cancelled:'Bekor qilindi',tr_gone:'Topilmadi',tp_packed:'Olib ketishga tayyor',tp_delivered:'Olib ketildi',
 tHome:'Asosiy',tCat:'Katalog',tLooks:'Obrazlar',tBag:'Savat',tOrd:'Buyurtmalar',head:'Assalomu alaykum'},
ru:{nHome:'Главная',nCat:'Каталог',nLooks:'Образы',nBout:'Бутик',bag:'Корзина',orders:'Мои заказы',season:'Бутик в Андижане · Осень — Зима 2026',seeAll:'Смотреть всё',all:'Все',
 looksH:'Образы',looksP:'Полные образы, собранные в нашем бутике. Нажмите на точку — посмотрите вещь.',inLook:'В этом образе',total:'Итого',addLook:'Добавить образ в корзину',
 tableH:'На столе',tableP:'Обувь, ремни, галстуки и очки — то, что завершает образ.',boutH:'Бутик',boutP:'Приходите в бутик, чтобы примерить и потрогать ткань — мы ждём вас.',
 addrL:'Адрес',addr:'Андижан, рядом с кафе Bananza, напротив хокимията города',telL:'Телефон',map:'Открыть на карте',foot:'Old Money Club · Андижан',
 colour:'Цвет',size:'Размер',add:'В корзину',buyNow:'Оформить сейчас',pick:'Сначала выберите размер',som:'сум',ask:'Цена — в бутике',std:'Стандарт',
 added:'Добавлено в корзину',goBag:'В корзину',inLooks:'Эта вещь в образах',
 catH:'Каталог',items:n=>n+' товаров',sNew:'Рекомендуем',sLo:'Дешевле',sHi:'Дороже',
 bagH:'Корзина',emptyH:'Корзина пуста',emptyP:'Выберите то, что понравится, в коллекции.',toCat:'Перейти в каталог',qty:'Кол-во',rm:'Удалить',items2:'Товары',delivery:'Доставка',delNote:'Стоимость скажет оператор',checkout:'Оформить заказ',bagNote:'После заказа оператор позвонит и подтвердит.',
 toBag:'Вернуться в корзину',ckH:'Оформление',ck1:'Контакты',ck2:'Способ получения',ck3:'Подтверждение',fName:'Ваше имя',fPhone:'Номер телефона',fAddr:'Адрес',fCom:'Комментарий (необязательно)',
 eName:'Напишите имя',ePhone:'Введите номер полностью: 9 цифр',eAddr:'Укажите адрес доставки',mDel:'Доставка',mDelS:'По Андижану, до двери',mPick:'Самовывоз',mPickS:'Из бутика, когда будет готово',
 payNote:'Оплата при получении — наличными или картой. Оператор позвонит и подтвердит размер и наличие.',send:'Оформить заказ',sending:'Отправляем…',yourOrder:'Ваш заказ',
 eNet:'Нет связи. Попробуйте ещё раз — заказ не придёт дважды.',eSold:'Некоторые вещи закончились. Проверьте корзину или позвоните в бутик.',
 thanks:n=>'Спасибо'+(n?', '+n:'')+'!',doneP:'Ваш заказ уже в бутике. Оператор скоро позвонит.',refL:'Номер заказа',myOrd:'Мои заказы',cont:'Продолжить покупки',
 ordH:'Мои заказы',refresh:'Обновить',noOrd:'Заказов пока нет',noOrdP:'После заказа здесь будет видно, на каком он этапе.',
 tr_new:'Принят',tr_called:'Подтверждён',tr_packed:'Упакован',tr_shipped:'В пути',tr_delivered:'Доставлен',tr_cancelled:'Отменён',tr_gone:'Не найден',tp_packed:'Готов к выдаче',tp_delivered:'Выдан',
 tHome:'Главная',tCat:'Каталог',tLooks:'Образы',tBag:'Корзина',tOrd:'Заказы',head:'Здравствуйте'}};
const CATN={outer:['Ustki kiyim','Верхняя одежда'],kardigan:['Kardiganlar','Кардиганы'],knit:['Trikotaj','Трикотаж'],shirts:['Futbolkalar','Футболки'],pants:['Shimlar','Брюки'],shoes:['Poyabzal','Обувь'],acc:['Aksessuarlar','Аксессуары']};
const SLOT={outer:['Ustki kiyim','Верх'],knit:['Trikotaj','Трикотаж'],shirt:["Ko'ylak",'Рубашка'],bottom:['Shim','Брюки'],shoes:['Poyabzal','Обувь'],acc:['Aksessuar','Аксессуар'],layer:['Qatlam','Слой']};
const LS={get(k,d){try{const v=JSON.parse(localStorage.getItem('omc_'+k));return v==null?d:v}catch(e){return d}},set(k,v){try{localStorage.setItem('omc_'+k,JSON.stringify(v))}catch(e){}}};
let L=LS.get('l','uz');if(L!=='uz'&&L!=='ru')L='uz';
const t=(k,a)=>{const v=T[L][k];return typeof v==='function'?v(a):(v==null?k:v)},li=a=>a[L==='uz'?0:1];
const P={};D.p.forEach(p=>P[p.id]=p);
const NB='\u00a0',num=n=>String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g,NB);
const money=v=>v?num(v)+NB+t('som'):t('ask');
const $=id=>document.getElementById(id),esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const nm=p=>p[L];
const colOf=(p,c)=>p.cols.find(x=>x.c===c)||p.cols.find(x=>x.cut)||p.cols[0];
const img=(p,c)=>{const x=colOf(p,c);return x.cut?{src:x.cut,cut:1}:{src:x.ph,cut:0}};
const imgTag=(p,c,cls)=>{const i=img(p,c);return `<img class="${i.cut?'cut':'ph'} ${cls||''}" src="${i.src}" alt="${esc(nm(p))}" loading="lazy">`};
const sized=p=>p.sizes&&p.sizes.length>1;
const colName=c=>COL[c]?li(COL[c]):'';

/* ================= RAIL ================= */
const RAILCATS=['knit','kardigan','shirts','outer'];
const items=[];D.p.forEach(p=>{if(!RAILCATS.includes(p.cat))return;p.cols.forEach(c=>{if(c.cut)items.push({p,c})})});
const buckets={};items.forEach(it=>{(buckets[it.p.id]=buckets[it.p.id]||[]).push(it)});
const rail=[];let more=true;while(more){more=false;for(const k in buckets){const x=buckets[k].shift();if(x){rail.push(x);more=true}}}
const track=$('track');
const gh=()=>Math.round(Math.min(innerHeight*.44,innerWidth<820?innerHeight*.36:500));
rail.forEach((it,i)=>{const d=document.createElement('div');d.className='g';d.style.setProperty('--i',Math.min(i,16));d.dataset.cat=it.p.cat;
 d.innerHTML=`<div class="hgr"><img src="${it.c.cut}" alt="" draggable="false"></div><div class="lbl"><div class="n"></div><div class="pr"></div></div>`;
 it.el=d;it.a=0;it.v=0;track.appendChild(d)});
const setGH=()=>document.documentElement.style.setProperty('--gh',gh()+'px');setGH();
const F=$('filters');let curCat='all';
function drawFilters(){F.innerHTML='';['all',...RAILCATS].forEach(c=>{const b=document.createElement('button');b.className='chip cap'+(c===curCat?' on':'');b.textContent=c==='all'?t('all'):li(CATN[c]);b.onclick=()=>{curCat=c;drawFilters();rail.forEach(it=>it.el.classList.toggle('off',!(c==='all'||it.p.cat===c)));target=0;setTimeout(()=>{measure();kick(6)},60)};F.appendChild(b)})}
let x=0,target=0,maxX=0,vel=0,last=performance.now(),running=false;
function measure(){maxX=Math.max(0,track.scrollWidth-innerWidth);target=Math.min(Math.max(target,0),maxX)}
function kick(s){rail.forEach((it,i)=>{it.v+=s*(.6+((i*37)%10)/14)});run()}
function run(){if(!running){running=true;last=performance.now();requestAnimationFrame(step)}}
function step(now){const dt=Math.min(32,now-last)/16.67;last=now;const prev=x;x+=(target-x)*.12*dt;vel=(x-prev)/dt;
 track.style.transform=`translate3d(${-x}px,0,0)`;$('prog').style.width=(maxX?20+80*x/maxX:100)+'%';
 let moving=Math.abs(target-x)>.3;
 for(const it of rail){it.v+=(-it.a*.06+vel*.045)*dt;it.v*=Math.pow(.9,dt);it.a+=it.v*dt;if(Math.abs(it.a)>.02||Math.abs(it.v)>.02)moving=true;it.el.style.transform=`rotate(${it.a.toFixed(2)}deg)`}
 if(moving)requestAnimationFrame(step);else running=false}
$('rail').addEventListener('wheel',e=>{const d=Math.abs(e.deltaX)>Math.abs(e.deltaY)?e.deltaX:e.deltaY;if((d>0&&target<maxX)||(d<0&&target>0)){e.preventDefault();target=Math.min(maxX,Math.max(0,target+d*1.1));run()}},{passive:false});
let down=null,moved=0;
track.addEventListener('pointerdown',e=>{down={x:e.clientX,y:e.clientY,t:target};moved=0;track.classList.add('drag')});
addEventListener('pointermove',e=>{if(!down)return;const dx=e.clientX-down.x;if(Math.abs(dx)>Math.abs(e.clientY-down.y)||moved){moved=Math.max(moved,Math.abs(dx));target=Math.min(maxX,Math.max(0,down.t-dx*1.3));run()}});
addEventListener('pointerup',()=>{down=null;track.classList.remove('drag')});
rail.forEach(it=>{it.el.addEventListener('click',()=>{if(moved>6)return;openSheet(it.p.id,it.c.c)});it.el.addEventListener('mouseenter',()=>{it.v+=1.6;run()})});
addEventListener('resize',()=>{setGH();measure()});

/* ================= LOOKS ================= */
let cur=0;
const lookItems=l=>l.slots.map(s=>({s,p:P[s.pid]})).filter(x=>x.p);
function drawLook(i,first){cur=i;const l=D.l[i],plate=$('plate');
 const old=plate.querySelector('img');const im=new Image();im.src=l.img;im.alt=nm(l);im.className=first?'':'out';
 plate.appendChild(im);plate.querySelectorAll('.dot,.plateCap').forEach(d=>d.remove());
 requestAnimationFrame(()=>requestAnimationFrame(()=>{im.classList.remove('out');if(old&&old!==im){old.classList.add('out');setTimeout(()=>old.remove(),700)}}));
 const its=lookItems(l);
 its.forEach((x,k)=>{const h=l.hs[x.s.k];if(!h)return;const d=document.createElement('button');d.className='dot';d.textContent=k+1;d.style.left=h[0]+'%';d.style.top=h[1]+'%';d.style.animationDelay=(.25+k*.09)+'s';
  d.onmouseenter=()=>hot(k,1);d.onmouseleave=()=>hot(k,0);d.onclick=()=>openSheet(x.p.id,x.s.c);plate.appendChild(d)});
 const cap=document.createElement('div');cap.className='plateCap cap';cap.textContent=String(i+1).padStart(2,'0')+' / '+String(D.l.length).padStart(2,'0');plate.appendChild(cap);
 $('lookName').textContent=nm(l);
 const R=$('lookRows');R.innerHTML='';let tot=0;
 its.forEach((x,k)=>{tot+=x.p.price||0;const r=document.createElement('div');r.className='row';
  r.innerHTML=`<span class="k">${k+1}</span><div class="th">${imgTag(x.p,x.s.c)}</div><div><div class="nm">${esc(nm(x.p))}</div><div class="cl">${li(SLOT[x.s.k]||['',''])} · ${colName(x.s.c)}</div></div><span>${money(x.p.price)}</span>`;
  r.onmouseenter=()=>hot(k,1);r.onmouseleave=()=>hot(k,0);r.onclick=()=>openSheet(x.p.id,x.s.c);R.appendChild(r)});
 $('lookTot').textContent=money(tot);
 document.querySelectorAll('.lu').forEach((e,j)=>e.classList.toggle('on',j===i))}
function hot(k,on){document.querySelectorAll('#plate .dot')[k]?.classList.toggle('hot',!!on);document.querySelectorAll('#lookRows .row')[k]?.classList.toggle('hot',!!on)}
const LU=$('lineup');D.l.forEach((l,i)=>{const b=document.createElement('button');b.className='lu';b.innerHTML=`<img src="${l.img}" alt="" loading="lazy">`;b.onclick=()=>drawLook(i);LU.appendChild(b)});
$('lookAdd').onclick=()=>{lookItems(D.l[cur]).forEach(x=>addBag(x.p.id,x.s.c,null,1));toastGo(t('added'))};

/* ================= TABLE ================= */
const TT=$('tableTrack');
D.p.filter(p=>p.cat==='shoes'||p.cat==='acc').forEach(p=>p.cols.filter(c=>c.cut).slice(0,2).forEach(c=>{
 const d=document.createElement('div');d.className='ti';d.innerHTML=`<div class="obj"><img src="${c.cut}" alt="" loading="lazy"></div><div class="lbl2"><span class="n2"></span><span class="p2"></span></div>`;
 d.dataset.pid=p.id;d.onclick=()=>openSheet(p.id,c.c);TT.appendChild(d)}));

/* ================= CATALOGUE ================= */
let cCat='all',cSort='new';
const CATS=['outer','kardigan','knit','shirts','pants','shoes','acc'];
function drawCat(){const f=$('catF');f.innerHTML='';
 ['all',...CATS].forEach(c=>{const b=document.createElement('button');b.className='chip cap'+(c===cCat?' on':'');b.textContent=c==='all'?t('all'):li(CATN[c]);b.onclick=()=>{cCat=c;drawCat()};f.appendChild(b)});
 const s=$('sort');[...s.options].forEach(o=>o.textContent=t({new:'sNew',lo:'sLo',hi:'sHi'}[o.value]));s.value=cSort;
 let list=D.p.filter(p=>cCat==='all'||p.cat===cCat);
 if(cSort==='new')list=list.slice().sort((a,b)=>(b.cols.some(c=>c.cut)?1:0)-(a.cols.some(c=>c.cut)?1:0));
 if(cSort==='lo')list=list.slice().sort((a,b)=>(a.price||9e9)-(b.price||9e9));
 if(cSort==='hi')list=list.slice().sort((a,b)=>(b.price||0)-(a.price||0));
 $('catCount').textContent=t('items',list.length);
 const g=$('grid');g.innerHTML='';
 list.forEach(p=>{const first=colOf(p).c;const c=document.createElement('div');c.className='card';
  c.innerHTML=`<div class="pic">${imgTag(p,first,['shoes','acc'].includes(p.cat)?'':'hangc')}<span class="qa">+</span></div><div class="meta"><span class="n">${esc(nm(p))}</span><span class="pr">${money(p.price)}</span></div><div class="dots">${p.cols.filter(x=>x.c&&COL[x.c]).map(x=>`<i data-c="${x.c}" style="background:${COL[x.c][2]}"></i>`).join('')}</div>`;
  c.querySelectorAll('.dots i').forEach(d=>d.onmouseenter=()=>{const i=img(p,d.dataset.c);const im=c.querySelector('.pic img');im.src=i.src;im.className=(i.cut?'cut':'ph')+(i.cut&&!['shoes','acc'].includes(p.cat)?' hangc':'')});
  c.onclick=e=>{const dc=e.target.dataset&&e.target.dataset.c;openSheet(p.id,dc||first)};g.appendChild(c)})}
$('sort').onchange=e=>{cSort=e.target.value;drawCat()};

/* ================= PRODUCT SHEET ================= */
let sp=null,sc=null,ssz=null;
function openSheet(pid,c){sp=P[pid];if(!sp)return;sc=colOf(sp,c).c;ssz=sized(sp)?null:(sp.sizes[0]||t('std'));drawSheet();
 $('sheet').classList.add('on');$('veil').classList.add('on');$('sheet').setAttribute('aria-hidden','false')}
function drawSheet(){const p=sp;$('pCat').textContent=li(CATN[p.cat]);$('pName').textContent=nm(p);$('pPrice').textContent=money(p.price);$('pDesc').textContent=L==='uz'?p.du:p.dr;
 const im=img(p,sc),st=$('stImg'),hang=im.cut&&!['shoes','acc'].includes(p.cat);
 if(st.getAttribute('src')!==im.src){st.style.opacity=0;setTimeout(()=>{st.src=im.src;st.className=im.cut?(hang?'hang':''):'photo';$('wire2').style.display=hang?'':'none';st.onload=()=>{st.style.opacity=1;if(hang)swing(st)}},160)}
 const S=$('pSw');S.innerHTML='';const cols=p.cols.filter(x=>x.c&&COL[x.c]);$('colBlock').style.display=cols.length?'':'none';
 cols.forEach(x=>{const b=document.createElement('button');b.style.background=COL[x.c][2];b.title=colName(x.c);b.className=x.c===sc?'on':'';b.onclick=()=>{sc=x.c;drawSheet()};S.appendChild(b)});
 $('pCol').textContent=colName(sc);
 const Z=$('pSz');Z.innerHTML='';$('szBlock').style.display=sized(p)?'':'none';
 p.sizes.forEach(z=>{const b=document.createElement('button');b.textContent=z;b.className=z===ssz?'on':'';b.onclick=()=>{ssz=z;drawSheet()};Z.appendChild(b)});
 $('pSzL').textContent=ssz&&sized(p)?ssz:'';
 const ls=D.l.map((l,i)=>[l,i]).filter(([l])=>l.slots.some(s=>s.pid===p.id));const A=$('also');
 A.innerHTML=ls.length?`<span class="cap">${t('inLooks')}</span><div class="lk">${ls.map(([l,i])=>`<button data-i="${i}"><img src="${l.img}" alt=""></button>`).join('')}</div>`:'';
 A.querySelectorAll('button').forEach(b=>b.onclick=()=>{closeSheet();go('#/looks');setTimeout(()=>drawLook(+b.dataset.i),300)})}
function swing(el){let a=4,v=0;(function f(){v+=-a*.05;v*=.93;a+=v;el.style.transform=`rotate(${a}deg)`;if(Math.abs(a)>.03||Math.abs(v)>.03)requestAnimationFrame(f);else el.style.transform=''})()}
function closeSheet(){$('sheet').classList.remove('on');$('veil').classList.remove('on');$('sheet').setAttribute('aria-hidden','true')}
$('sx').onclick=closeSheet;$('veil').onclick=closeSheet;addEventListener('keydown',e=>{if(e.key==='Escape')closeSheet()});
$('pAdd').onclick=()=>{if(!ssz){toast(t('pick'));return}addBag(sp.id,sc,ssz,1);toastGo(t('added'))};
$('pBuy').onclick=()=>{if(!ssz){toast(t('pick'));return}addBag(sp.id,sc,ssz,1);closeSheet();go('#/checkout')};

/* ================= BAG ================= */
let bag=LS.get('bag',[]).filter(b=>b&&P[b.pid]);
function saveBag(){LS.set('bag',bag);const n=bag.reduce((a,b)=>a+b.q,0);document.querySelectorAll('.bagN').forEach(e=>e.textContent=n||(e.tagName==='I'?'0':''))}
function addBag(pid,c,z,q){const p=P[pid];z=z||(sized(p)?null:(p.sizes[0]||t('std')));const f=bag.find(b=>b.pid===pid&&b.c===c&&b.z===z);if(f)f.q=Math.min(9,f.q+q);else bag.push({pid,c,z,q});saveBag();bump()}
function bump(){document.querySelectorAll('.bagN').forEach(e=>{e.animate&&e.animate([{transform:'scale(1)'},{transform:'scale(1.35)'},{transform:'scale(1)'}],{duration:450})})}
const bagTotal=()=>bag.reduce((a,b)=>a+(P[b.pid].price||0)*b.q,0);
function drawBag(){const B=$('bagBody');const n=bag.reduce((a,b)=>a+b.q,0);$('bagCount').textContent=n?t('items',n):'';
 if(!bag.length){B.innerHTML=`<div class="emptyS"><h3>${t('emptyH')}</h3><p>${t('emptyP')}</p><a class="btn" href="#/catalog">${t('toCat')}</a></div>`;return}
 B.innerHTML=`<div class="two"><div id="lines"></div><aside class="summary"><div class="r"><span>${t('items2')} (${n})</span><span>${money(bagTotal())}</span></div><div class="r"><span>${t('delivery')}</span><span>${t('delNote')}</span></div><div class="r b"><span>${t('total')}</span><b>${money(bagTotal())}</b></div><a class="btn wide" href="#/checkout">${t('checkout')}</a><p class="note">${t('bagNote')}</p></aside></div>`;
 const W=$('lines');
 bag.forEach((b,i)=>{const p=P[b.pid];const r=document.createElement('div');r.className='line';
  r.innerHTML=`<div class="th">${imgTag(p,b.c)}</div><div><h4>${esc(nm(p))}</h4><div class="sub">${colName(b.c)}${colName(b.c)?' · ':''}${money(p.price)}</div><div class="ctl">${sized(p)?`<select class="mini" aria-label="${t('size')}">${p.sizes.map(z=>`<option ${z===b.z?'selected':''}>${z}</option>`).join('')}${b.z?'':`<option selected disabled value="">${t('size')}</option>`}</select>`:''}<span class="step"><button aria-label="-">−</button><span>${b.q}</span><button aria-label="+">+</button></span></div></div><div class="rt"><b>${money((p.price||0)*b.q)}</b><button class="rm">${t('rm')}</button></div>`;
  const [mi,pl]=r.querySelectorAll('.step button');mi.onclick=()=>{if(b.q>1){b.q--;saveBag();drawBag()}};pl.onclick=()=>{if(b.q<9){b.q++;saveBag();drawBag()}};
  const sel=r.querySelector('select');if(sel)sel.onchange=()=>{b.z=sel.value;saveBag()};
  r.querySelector('.rm').onclick=()=>{bag.splice(i,1);saveBag();drawBag()};r.querySelector('.th').onclick=()=>openSheet(b.pid,b.c);W.appendChild(r)})}

/* ================= CHECKOUT ================= */
let prof=LS.get('prof',{name:'',phone:'',address:'',method:'delivery'});let meth=prof.method==='pickup'?'pickup':'delivery';
function drawCk(){if(!bag.length){go('#/bag');return}
 $('iName').value=$('iName').value||prof.name||'';$('iPhone').value=$('iPhone').value||prof.phone||'';$('iAddr').value=$('iAddr').value||prof.address||'';
 document.querySelectorAll('.meth button').forEach(b=>b.classList.toggle('on',b.dataset.m===meth));$('fAddr').style.display=meth==='delivery'?'':'none';
 $('ckLines').innerHTML=bag.map(b=>{const p=P[b.pid];return `<div class="sl"><div class="th">${imgTag(p,b.c)}</div><div>${esc(nm(p))}<small>${[colName(b.c),b.z,'× '+b.q].filter(Boolean).join(' · ')}</small></div><span>${money((p.price||0)*b.q)}</span></div>`}).join('');
 $('ckTot').textContent=money(bagTotal());$('formErr').style.display='none'}
document.querySelectorAll('.meth button').forEach(b=>b.onclick=()=>{meth=b.dataset.m;drawCk()});
$('iPhone').addEventListener('input',e=>{let d=e.target.value.replace(/\D/g,'');if(d.startsWith('998')&&d.length>9)d=d.slice(3);d=d.slice(0,9);e.target.value=[d.slice(0,2),d.slice(2,5),d.slice(5,7),d.slice(7,9)].filter(Boolean).join(' ')});
const phoneShow=d=>'+998 '+d.slice(0,2)+' '+d.slice(2,5)+' '+d.slice(5,7)+' '+d.slice(7,9);
const uuid=()=>crypto.randomUUID?crypto.randomUUID():'10000000-1000-4000-8000-100000000000'.replace(/[018]/g,c=>(c^crypto.getRandomValues(new Uint8Array(1))[0]&15>>c/4).toString(16));
let busy=false;
$('ckForm').onsubmit=async e=>{e.preventDefault();if(busy)return;
 const name=$('iName').value.trim(),dig=$('iPhone').value.replace(/\D/g,''),addr=$('iAddr').value.trim(),com=$('iCom').value.trim();
 let ok=true;const mark=(id,bad)=>{$(id).classList.toggle('bad',bad);if(bad)ok=false};
 mark('fName',name.length<2);mark('fPhone',dig.length!==9);mark('fAddr',meth==='delivery'&&addr.length<5);
 const noSize=bag.find(b=>sized(P[b.pid])&&!b.z);if(noSize){go('#/bag');toast(t('pick'));return}
 if(!ok){document.querySelector('.fld.bad input,.fld.bad textarea')?.focus();return}
 prof={name,phone:$('iPhone').value,address:addr,method:meth};LS.set('prof',prof);
 const lines=bag.map(b=>({pid:b.pid,c:b.c,z:b.z,q:b.q}));
 const key=JSON.stringify([name,dig,meth,addr,com,lines]);
 let pend=LS.get('pend',null);if(!pend||pend.key!==key||Date.now()-pend.at>864e5)pend={key,id:uuid(),at:Date.now()};LS.set('pend',pend);
 const ref='OM-'+pend.id.replace(/-/g,'').slice(0,6).toUpperCase();
 const tot=bagTotal();
 const row={id:pend.id,ref,lang:L,name,phone:phoneShow(dig),method:meth,address:meth==='delivery'?addr:'',comment:com,pin:null,
  items:lines.map(l=>{const p=P[l.pid];return {pid:p.id,cv:l.c||'',n:p.uz,a:'',m:'',c:COL[l.c]?COL[l.c][0]:'',s:l.z||'',q:l.q,p:money((p.price||0)*l.q).replace(t('som'),"so'm")}}),
  total:num(tot)+NB+"so'm"};
 busy=true;const btn=$('send');btn.disabled=true;btn.textContent=t('sending');$('formErr').style.display='none';
 const c=new AbortController(),tm=setTimeout(()=>c.abort(),15000);
 try{const r=await fetch(API.u+'/rest/v1/'+API.p+'_orders',{method:'POST',signal:c.signal,headers:apiH({Prefer:'return=minimal'}),body:JSON.stringify(row)});
  if(!r.ok&&r.status!==409){const x=await r.text().catch(()=>'');throw Error(/sold_out/.test(x)?'sold':'net')}
  const rec={ref,ph4:dig.slice(-4),at:Date.now(),st:'new',method:meth,total:tot,name,lines};
  const os=LS.get('orders',[]);LS.set('orders',[rec,...os.filter(o=>o.ref!==ref)].slice(0,20));
  LS.set('pend',null);bag=[];saveBag();$('iCom').value='';go('#/done/'+ref);
 }catch(err){const fe=$('formErr');fe.textContent=t(err.message==='sold'?'eSold':'eNet');fe.style.display='block'}
 finally{clearTimeout(tm);busy=false;btn.disabled=false;btn.textContent=t('send')}};

/* ================= DONE + ORDERS ================= */
const STEPS=m=>m==='pickup'?['new','called','packed','delivered']:['new','called','packed','shipped','delivered'];
const stName=o=>t(o.method==='pickup'&&(o.st==='packed'||o.st==='delivered')?'tp_'+o.st:'tr_'+o.st);
function tracker(o){const s=STEPS(o.method),i=Math.max(0,s.indexOf(o.st==='accepted'?'called':o.st));
 if(o.st==='cancelled'||o.st==='gone')return '';
 return `<div class="track3"><span class="fill" style="left:${50/s.length}%;width:${s.length>1?(100-100/s.length)*i/(s.length-1):0}%"></span>${s.map((k,j)=>`<div class="${j<=i?'on':''}"><i></i>${t(o.method==='pickup'&&(k==='packed'||k==='delivered')?'tp_'+k:'tr_'+k)}</div>`).join('')}</div>`}
const when=at=>{const d=new Date(at),z=n=>String(n).padStart(2,'0');return z(d.getDate())+'.'+z(d.getMonth()+1)+'.'+d.getFullYear()+', '+z(d.getHours())+':'+z(d.getMinutes())};
function drawDone(ref){const o=LS.get('orders',[]).find(x=>x.ref===ref);if(!o){go('#/orders');return}
 $('doneBody').innerHTML=`<div class="tick"><svg viewBox="0 0 24 24" fill="none" stroke="#1C130D" stroke-width="1.4"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></div><h2>${esc(t('thanks',o.name))}</h2><p>${t('doneP')}</p><span class="cap" style="display:block;margin-top:26px;color:var(--mute)">${t('refL')}</span><div class="refbig">${o.ref}</div>${tracker(o)}<div class="btns"><a class="btn" href="#/orders">${t('myOrd')}</a><a class="btn ghost" href="#/catalog">${t('cont')}</a></div>`}
async function refreshOrders(){const os=LS.get('orders',[]);if(!os.length)return;
 await Promise.all(os.map(async o=>{if(['delivered','cancelled','gone'].includes(o.st))return;
  try{const r=await fetch(API.u+'/rest/v1/rpc/'+API.p+'_order_status',{method:'POST',headers:apiH(),body:JSON.stringify({p_ref:o.ref,p_phone4:o.ph4})});if(!r.ok)return;const a=await r.json();if(Array.isArray(a))o.st=a[0]?(a[0].status==='accepted'?'called':a[0].status):'gone'}catch(e){}}));
 LS.set('orders',os);if(route().v==='orders')drawOrders()}
function drawOrders(){const os=LS.get('orders',[]),B=$('ordBody');
 if(!os.length){B.innerHTML=`<div class="emptyS"><h3>${t('noOrd')}</h3><p>${t('noOrdP')}</p><a class="btn" href="#/catalog">${t('toCat')}</a></div>`;return}
 B.innerHTML=os.map(o=>`<div class="oc"><div class="top"><div><div class="ref">${o.ref}</div><small class="cap" style="color:var(--mute)">${when(o.at)} · ${t(o.method==='pickup'?'mPick':'mDel')}</small></div><span class="st ${o.st==='delivered'?'ok':o.st==='cancelled'||o.st==='gone'?'no':''}">${stName(o)}</span></div>${tracker(o)}<ul>${o.lines.map(l=>{const p=P[l.pid];return p?`<li>${esc(nm(p))}${l.c?' · '+colName(l.c):''}${l.z?' · '+l.z:''} × ${l.q}</li>`:''}).join('')}</ul><div class="tot" style="margin:14px 0 0"><span>${t('total')}</span><b>${money(o.total)}</b></div></div>`).join('')}
$('ordRef').onclick=()=>refreshOrders();

/* ================= ROUTER ================= */
const route=()=>{const h=location.hash.replace(/^#\/?/,'').split('/');return {v:h[0]||'',a:h[1]||''}};
const go=h=>{if(location.hash===h)onRoute();else location.hash=h};
const SCR={catalog:'scCat',bag:'scBag',checkout:'scCk',done:'scDone',orders:'scOrd'};
function onRoute(){const r=route();closeSheet();$('toast').classList.remove('on');
 Object.values(SCR).forEach(id=>$(id).classList.toggle('on',SCR[r.v]===id));
 const scr=SCR[r.v];document.body.style.overflow=scr?'hidden':'';document.body.classList.toggle('scr-on',!!scr);if(scr)$(scr).scrollTop=0;
 if(r.v==='catalog')drawCat();if(r.v==='bag')drawBag();if(r.v==='checkout')drawCk();if(r.v==='done')drawDone(r.a);if(r.v==='orders'){drawOrders();refreshOrders()}
 if(r.v==='looks'||r.v==='boutique')setTimeout(()=>$(r.v).scrollIntoView({behavior:'smooth'}),scr?0:60);
 document.querySelectorAll('#tabbar a').forEach(a=>a.classList.toggle('on',a.dataset.r===(r.v==='checkout'||r.v==='done'?'bag':r.v==='boutique'?'':r.v)));
 document.querySelectorAll('nav.cap a').forEach(a=>a.classList.toggle('on',a.getAttribute('href')==='#/'+r.v))}
addEventListener('hashchange',onRoute);

/* ================= UI ================= */
let tt;function toast(m,html){const e=$('toast');if(html)e.innerHTML=html;else e.textContent=m;e.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>e.classList.remove('on'),2800)}
function toastGo(m){toast(null,`${esc(m)}<button>${t('goBag')}</button>`);$('toast').querySelector('button').onclick=()=>{closeSheet();go('#/bag')}}
function lang(l){L=l;LS.set('l',l);document.documentElement.lang=l;
 document.querySelectorAll('[data-t]').forEach(e=>e.textContent=t(e.dataset.t));
 document.querySelectorAll('.lang button').forEach(b=>b.classList.toggle('on',b.dataset.l===l));
 rail.forEach(it=>{it.el.querySelector('.n').textContent=nm(it.p);it.el.querySelector('.pr').textContent=money(it.p.price)});
 TT.querySelectorAll('.ti').forEach(e=>{const p=P[e.dataset.pid];e.querySelector('.n2').textContent=nm(p);e.querySelector('.p2').textContent=money(p.price)});
 drawFilters();drawLook(cur,true);if(sp)drawSheet();onRoute()}
document.querySelectorAll('.lang button').forEach(b=>b.onclick=()=>lang(b.dataset.l));
const hd=$('hd');addEventListener('scroll',()=>hd.classList.toggle('solid',scrollY>innerHeight*.6),{passive:true});
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll('.reveal').forEach(e=>io.observe(e));
lang(L);saveBag();
const firstImgs=[...track.querySelectorAll('img')].slice(0,10);
Promise.all(firstImgs.map(i=>i.complete?1:new Promise(r=>{i.onload=i.onerror=r}))).then(()=>{document.body.classList.add('ready');measure();setTimeout(()=>kick(5),300)});
setTimeout(()=>{document.body.classList.add('ready');measure()},2500);
if('serviceWorker' in navigator&&location.protocol==='https:')navigator.serviceWorker.register('sw.js').catch(()=>{});
})();
