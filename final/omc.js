/* Old Money Club final demo.
   Three ways to look at the shop, one order sheet:
   - Devor (the wall): the shop's own display walls; tap a piece on the wall, or take the whole look.
   - Birma-bir (one by one): one piece at a time on the same rail, size and order on the same screen.
   - Garderob (the wardrobe): every piece in rows by kind, with "my size" at the top.
   The sheet asks the size once (with "I don't know"), then only name and phone; the shop calls to settle the rest.
   Orders go through the shared engine (post12/done12), so they reach the owner page like any other order.
   Uses the engine's helpers from app.js: S, P, LOOKS, by, lookBy, src, nm, lg, t, esc, money, num, colName, COL,
   GROUPS, sizesOf, noSize, save, normPhone, validName, post12, done12, OV, ACT, toast, cartAdd, updCounts, cardImgs. */
window.OMC=(()=>{
const VK='oldmoney-view',VIEWS=['wall','rail','ward'];
let view='wall';try{const v=localStorage.getItem(VK);if(VIEWS.includes(v))view=v}catch(e){}
const ev=(n,p)=>{try{window.posthog&&posthog.capture(n,Object.assign({lang:S.lang},p||{}))}catch(e){}};
const HELP='?';                                     /* "I don't know my size": the shop helps on the phone */
const HELPS=["do‘kon aniqlaydi",'уточнит магазин'];  /* reads after "O'lcham" / "Размер" on the order pages */
const helpTxt=()=>S.lang==='ru'?HELPS[1]:HELPS[0];
const pic=(p,c)=>((p.ph[c]||p.ph[p.colors[0]||'']||[])[0]);
const isCut=k=>typeof k==='string'&&k.indexOf('cut-')===0;
const mySize=(p,c)=>{const z=sizesOf(p,c),m=S.sizes[p.sz];return z.length===1?z[0]:m&&z.includes(m)?m:''};
const gName=id=>{const g=GROUPS.find(x=>x.id===id);return g?nm(g):''};
const chk='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.2 4.2L19 7"/></svg>';
const arrow=d=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d<0?'M15 4l-8 8 8 8':'M9 4l8 8-8 8'}"/></svg>`;

/* ================= 1. DEVOR: the shop's walls ================= */
/* walls shot on the shop's own walnut wall come first */
const W_ORDER=['malla-bomber','kok-bomber','pidjak-bej','kok-kurtka','zaytun-bomber','vetrovka-jinsi','dvoyka-obraz','qora-kurtka','kardigan-kok-shim','kardigan-shal-obraz'];
const walls=()=>{const ids=LOOKS.map(l=>l.id);return [...W_ORDER.filter(i=>ids.includes(i)),...ids.filter(i=>!W_ORDER.includes(i))].map(lookBy)};
const lookSum=l=>l.slots.reduce((n,s)=>n+(by(s.pid).price||0),0);
const wallHTML=()=>`<div class="wl-list">${walls().map((l,n)=>`<article class="wl" aria-labelledby="wl-${l.id}">
 <div class="wl-ph"><img src="${src(l.img,'l')}" alt="" width="720" height="960" ${n?'loading="lazy"':'fetchpriority="high"'} draggable="false">
  ${l.slots.map(s=>{const p=by(s.pid),h=l.hs&&l.hs[s.k];if(!h)return '';return `<button class="wl-dot" style="left:${h[0]}%;top:${h[1]}%" data-a="qpiece" data-id="${p.id}" data-c="${s.color}" aria-label="${esc(nm(p)+', '+money(p.price))}"><i></i></button>`}).join('')}
  <span class="wl-n">${n+1} / ${walls().length}</span></div>
 <div class="wl-in"><h3 id="wl-${l.id}">${esc(nm(l))}</h3>
  <ul>${l.slots.map(s=>{const p=by(s.pid),k=pic(p,s.color);return `<li><button data-a="qpiece" data-id="${p.id}" data-c="${s.color}"><span class="th${isCut(k)?' cut':''}"><img src="${src(k,'t')}" alt="" loading="lazy" width="120" height="160"></span><span class="nm"><em>${esc(nm(p))}</em><small>${esc(colName(s.color))}</small></span><b>${num(p.price)}</b>${arrow(1)}</button></li>`}).join('')}</ul>
  <button class="qbtn wl-all" data-a="qlook" data-look="${l.id}"><span>${lg('Butun obrazni olish','Взять весь образ')}</span><b>${money(lookSum(l))}</b></button></div>
</article>`).join('')}</div>`;

/* ================= 2. BIRMA-BIR: one piece at a time on one rail ================= */
const RAILCAT=['outer','kardigan','knit','shirts','pants','shoes','acc'];
const cutsOf=id=>(window.CUTS||[]).filter(k=>k.split('__')[0]===id).map(k=>k.split('__')[1]);
const railItems=()=>{const ids=[...new Set((window.CUTS||[]).map(k=>k.split('__')[0]))].filter(by);
 return ids.map(by).sort((a,b)=>RAILCAT.indexOf(a.cat)-RAILCAT.indexOf(b.cat))};
const RS={};                                        /* chosen colour and size per piece in this view */
const rsOf=p=>RS[p.id]||(RS[p.id]={c:cutsOf(p.id)[0]||p.colors[0]||'',size:''});
const szBtns=(p,c,cur,act,extra)=>{if(noSize(p))return '';const z=sizesOf(p,c);
 return `<div class="szs" role="group" aria-label="${esc(lg("O'lcham","Размер"))}">${z.map(v=>`<button data-a="${act}" ${extra} data-v="${esc(v)}" aria-pressed="${cur===v}">${esc(v)}</button>`).join('')}<button class="hlp" data-a="${act}" ${extra} data-v="${HELP}" aria-pressed="${cur===HELP}">${lg('Bilmayman','Не знаю')}</button></div>`};
const slideIn=p=>{const r=rsOf(p),k=pic(p,r.c),cut=isCut(k);if(!r.size)r.size=mySize(p,r.c);
 return `<div class="rl-h${cut?'':' ph'}"><img src="${src(k,cut?'m':'m')}" alt="${esc(nm(p)+', '+colName(r.c).toLowerCase())}" width="720" height="960" loading="lazy" draggable="false"></div>
 <div class="rl-in"><p class="rl-k">${esc(t('c_'+p.cat))}</p><h3>${esc(nm(p))}</h3><p class="rl-p">${money(p.price)}</p>
  ${p.colors.length>1?`<div class="cls" role="group" aria-label="${esc(lg('Rang','Цвет'))}">${p.colors.map(c=>`<button data-a="rlc" data-id="${p.id}" data-c="${c}" aria-pressed="${c===r.c}" aria-label="${esc(colName(c))}" style="--c:${COL[c].hex}"></button>`).join('')}<span>${esc(colName(r.c))}</span></div>`:`<p class="rl-c1">${esc(colName(r.c))}</p>`}
  ${szBtns(p,r.c,r.size,'rlz',`data-id="${p.id}"`)}
  <div class="rl-act"><button class="qbtn" data-a="qrail" data-id="${p.id}">${lg('Buyurtma berish','Заказать')}</button><a class="rl-more" href="#/p/${p.id}" data-a="omore" data-id="${p.id}">${lg('Batafsil','Подробнее')}</a></div></div>`};
const railHTML=()=>{const it=railItems();return `<div class="rl"><i class="rl-line" aria-hidden="true"></i>
 <div class="rl-t" id="rl-t">${it.map((p,i)=>`<section class="rl-s" data-id="${p.id}" aria-label="${esc((i+1)+' / '+it.length+': '+nm(p))}">${slideIn(p)}</section>`).join('')}</div>
 <div class="rl-nav"><button class="rl-ar" data-a="rlstep" data-d="-1" aria-label="${esc(lg('Oldingi','Предыдущая'))}">${arrow(-1)}</button><span id="rl-n" aria-live="polite">1 / ${it.length}</span><button class="rl-ar" data-a="rlstep" data-d="1" aria-label="${esc(lg('Keyingi','Следующая'))}">${arrow(1)}</button></div></div>`};
const rlIndex=()=>{const tr=$('#rl-t');return tr?Math.round(tr.scrollLeft/tr.clientWidth):0};
const rlCount=()=>{const tr=$('#rl-t'),n=$('#rl-n');if(tr&&n)n.textContent=(rlIndex()+1)+' / '+tr.children.length};
const rlRedraw=id=>{const s=$(`.rl-s[data-id="${id}"]`);if(s)s.innerHTML=slideIn(by(id))};

/* ================= 3. GARDEROB: rows by kind ================= */
const myLine=()=>GROUPS.map(g=>`<span><small>${esc(nm(g))}</small><b>${esc(S.sizes[g.id]||'—')}</b></span>`).join('');
const wardHTML=()=>`<div class="gd"><div class="gd-my"><p>${lg("Mening o'lchamim","Мой размер")}</p><div id="gd-my">${myLine()}</div><button class="gd-ch" data-a="sizes" data-tab="mine">${lg("O'zgartirish","Изменить")}</button></div>
 ${LIVE.map(c=>{const ps=P.filter(p=>p.cat===c);return `<section class="gd-r"><header><h3>${esc(t('c_'+c))}</h3><small>${ps.length}</small></header><div class="gd-t">${ps.map(p=>{const k=cardImgs(p)[0],m=mySize(p,p.colors[0]||'');return `<button class="gd-c" data-a="qpiece" data-id="${p.id}" data-c="${p.colors[0]||''}"><span class="gd-im"><img src="${src(k,'t')}" alt="" loading="lazy" width="360" height="480"></span><em>${esc(nm(p))}</em><b>${shortPrice(p)}</b>${p.colors.length>1?`<i class="gd-cs">${p.colors.slice(0,5).map(x=>`<s style="--c:${COL[x].hex}"></s>`).join('')}</i>`:''}</button>`}).join('')}</div></section>`}).join('')}</div>`;
const myRefresh=()=>{const e=$('#gd-my');if(e)e.innerHTML=myLine()};

/* ================= the switch between the three ================= */
const VN={wall:['Devor','Стена'],rail:['Birma-bir','По одной'],ward:['Garderob','Гардероб']};
const VH={wall:["Do'kon devoridagi obrazlar. Kiyimga bosing.","Образы со стены магазина. Нажмите на вещь."],rail:["Har bir kiyim alohida. Suring.","Каждая вещь отдельно. Листайте."],ward:["Hamma kiyim turi bo'yicha.","Все вещи по видам."]};
const body=()=>view==='rail'?railHTML():view==='ward'?wardHTML():wallHTML();
const html=()=>{acts();return `<section class="vw" id="vw" data-v="${view}">
 <p class="vw-k">${lg('Andijon butigi · Kuz — Qish 2026','Бутик в Андижане · Осень — Зима 2026')}</p>
 <div class="vw-sw"><div role="tablist" aria-label="${esc(lg("Ko'rinish","Вид"))}">${VIEWS.map(v=>`<button role="tab" data-a="vset" data-v="${v}" aria-selected="${v===view}">${lg(VN[v][0],VN[v][1])}</button>`).join('')}</div></div>
 <p class="vw-h" id="vw-h">${lg(VH[view][0],VH[view][1])}</p>
 <div class="vw-b" id="vw-b">${body()}</div></section>`};
function wire(){const tr=$('#rl-t');if(tr&&!tr.dataset.on){tr.dataset.on=1;let q=0;tr.addEventListener('scroll',()=>{if(q)return;q=requestAnimationFrame(()=>{q=0;rlCount()})},{passive:true})}
 const ov=$('#ov-size');if(ov&&!ov.dataset.omc){ov.dataset.omc=1;new MutationObserver(myRefresh).observe(ov,{attributes:true,attributeFilter:['hidden']})}}
function setView(v){if(!VIEWS.includes(v)||v===view)return;view=v;try{localStorage.setItem(VK,v)}catch(e){}ev('view_switch',{view:v});
 const b=$('#vw-b'),w=$('#vw');if(!b)return;w.dataset.v=v;b.innerHTML=body();$('#vw-h').textContent=lg(VH[v][0],VH[v][1]);
 $$('.vw-sw button').forEach(x=>x.setAttribute('aria-selected',x.dataset.v===v));wire();
 const top=w.getBoundingClientRect().top+scrollY-($('#hd')?$('#hd').offsetHeight:0);if(scrollY>top)scrollTo({top,behavior:'instant'});
 if(!RM()&&typeof gsap!=='undefined')gsap.from(b,{opacity:0,y:14,duration:.35,ease:'power2.out',clearProps:'all'})}

/* ================= THE ORDER SHEET ================= */
/* Q.lines: [{pid,c,on}] ; Q.sz: size per piece (single) or per size group (look) ; step: size | contact | done */
let Q=null;
const single=()=>Q.lines.length===1;
const onLines=()=>Q.lines.filter(l=>l.on);
const sizeFor=l=>{const p=by(l.pid);if(noSize(p))return sizesOf(p,l.c)[0];return single()?Q.sz.one:Q.sz[p.sz]};
const qTotal=()=>onLines().reduce((n,l)=>n+(by(l.pid).price||0),0);
const needGroups=()=>[...new Set(onLines().map(l=>by(l.pid)).filter(p=>!noSize(p)).map(p=>p.sz))];
function qOpen(lines,opts,opener){const look=opts&&opts.look||null;
 Q={lines:lines.map(l=>({pid:l.pid,c:l.c,on:true})),sz:{},step:'size',look,err:'',busy:false,rec:null,name:'',phone:''};
 if(single()){const l=Q.lines[0];Q.sz.one=opts&&opts.size||mySize(by(l.pid),l.c)}
 else needGroups().forEach(g=>{if(S.sizes[g])Q.sz[g]=S.sizes[g]});
 const d=S.draft||{},a=typeof acc13!=='undefined'&&acc13?acc13:null;Q.name=(a&&a.name)||d.name||'';Q.phone=(a&&a.phone)||d.phone||'';
 if(opts&&opts.step)Q.step=opts.step;
 qDraw();OV.open('ov-q',opener);ev('quick_sheet',{kind:look?'look':'piece',from:view,pieces:lines.map(l=>l.pid)})}
const qRow=l=>{const p=by(l.pid),k=pic(p,l.c),z=sizeFor(l);return `<span class="th${isCut(k)?' cut':''}"><img src="${src(k,'t')}" alt="" width="120" height="160"></span><span class="nm"><em>${esc(nm(p))}</em><small>${esc(colName(l.c))}${z&&!noSize(p)?' · '+esc(z===HELP?lg("o'lcham: do'kon yordam beradi","размер: поможет магазин"):z):''}</small></span><b>${num(p.price)}</b>`};
function qSizeHTML(){const one=single(),l0=Q.lines[0],p0=by(l0.pid),k0=pic(p0,l0.c);
 const head=`<header class="qs-hd"><h2 id="q-h">${esc(one?nm(p0):nm(Q.look))}</h2><button class="qs-x" data-a="ovclose" aria-label="${esc(t('close'))}"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2 2l12 12M14 2L2 14"/></svg></button></header>`;
 let mid='';
 if(one){mid=`<div class="qs-one"><span class="qs-im${isCut(k0)?' cut':''}"><img src="${src(k0,'m')}" alt="" width="720" height="960"></span><div><p class="qs-p">${money(p0.price)}</p>
  ${p0.colors.length>1?`<div class="cls" role="group" aria-label="${esc(lg('Rang','Цвет'))}">${p0.colors.map(c=>`<button data-a="qcol" data-c="${c}" aria-pressed="${c===l0.c}" aria-label="${esc(colName(c))}" style="--c:${COL[c].hex}"></button>`).join('')}</div>`:''}<p class="qs-cn">${esc(colName(l0.c))}</p></div></div>
  ${noSize(p0)?'':`<fieldset class="qs-f"><legend>${lg("O'lchamingiz","Ваш размер")}</legend>${szBtns(p0,l0.c,Q.sz.one,'qsz','data-g="one"')}</fieldset>`}`}
 else{mid=`<ul class="qs-ls">${Q.lines.map((l,i)=>`<li class="${l.on?'':'off'}">${qRow(l)}<button class="qs-tg" data-a="qtog" data-i="${i}" aria-pressed="${l.on}" aria-label="${esc((l.on?lg('Olib tashlash: ','Убрать: '):lg("Qo'shish: ",'Добавить: '))+nm(by(l.pid)))}">${l.on?chk:'+'}</button></li>`).join('')}</ul>
  ${needGroups().map(g=>{const ps=onLines().map(l=>by(l.pid)).filter(p=>p.sz===g),z=[...new Set(ps.flatMap(p=>sizesOf(p,'')))],gr=GROUPS.find(x=>x.id===g),list=gr?gr.list.filter(v=>z.includes(v)):z;
   return `<fieldset class="qs-f"><legend>${esc(gName(g))}</legend><div class="szs" role="group">${list.map(v=>`<button data-a="qsz" data-g="${g}" data-v="${esc(v)}" aria-pressed="${Q.sz[g]===v}">${esc(v)}</button>`).join('')}<button class="hlp" data-a="qsz" data-g="${g}" data-v="${HELP}" aria-pressed="${Q.sz[g]===HELP}">${lg('Bilmayman','Не знаю')}</button></div></fieldset>`}).join('')}`}
 const demo=STORE.demoSizes?`<p class="qs-note">${lg("O'lchamlar namuna uchun. Aniq o'lchamni do'kon aytadi.","Размеры для примера. Точный размер скажет магазин.")}</p>`:'';
 const n=onLines().length;
 return head+`<div class="qs-b">${mid}${demo}<p class="qs-err" role="alert"${Q.err?'':' hidden'}>${esc(Q.err)}</p></div>
 <div class="qs-ft"><button class="qbtn wide" data-a="qnext"${n?'':' disabled'}><span>${lg('Buyurtma berish','Заказать')}</span><b>${money(qTotal())}</b></button>
 <p class="qs-sub"><button class="lnk" data-a="qcart">${lg("Savatga qo'shish","В корзину")}</button>${one?`<a class="lnk" href="#/p/${p0.id}" data-a="omore" data-id="${p0.id}">${lg("Batafsil ko'rish","Подробнее")}</a>`:''}</p></div>`}
function qContactHTML(){return `<header class="qs-hd"><button class="qs-bk" data-a="qback" aria-label="${esc(lg('Orqaga','Назад'))}">${arrow(-1)}</button><h2 id="q-h">${lg('Buyurtmangiz','Ваш заказ')}</h2><button class="qs-x" data-a="ovclose" aria-label="${esc(t('close'))}"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2 2l12 12M14 2L2 14"/></svg></button></header>
 <div class="qs-b"><ul class="qs-ls sm">${onLines().map(l=>`<li>${qRow(l)}</li>`).join('')}</ul>
  <p class="qs-tot"><span>${lg('Jami','Итого')}</span><b>${money(qTotal())}</b></p>
  <label class="qs-in"><span>${lg('Ismingiz','Ваше имя')}</span><input id="q-name" type="text" autocomplete="given-name" enterkeyhint="next" value="${esc(Q.name)}"></label>
  <label class="qs-in"><span>${lg('Telefon raqamingiz','Ваш телефон')}</span><input id="q-ph" type="tel" inputmode="tel" autocomplete="tel" enterkeyhint="send" placeholder="+998 __ ___ __ __" value="${esc(Q.phone)}"></label>
  <p class="qs-help">${lg("Do'kondan sizga qo'ng'iroq qilib, o'lcham, manzil va to'lovni kelishib olamiz. Hozir hech narsa to'lamaysiz.","Магазин вам позвонит и уточнит размер, адрес и оплату. Сейчас платить ничего не нужно.")}</p>
  <p class="qs-err" role="alert"${Q.err?'':' hidden'}>${esc(Q.err)}</p></div>
 <div class="qs-ft"><button class="qbtn wide" data-a="qsend"${Q.busy?' disabled':''}><span>${Q.busy?lg('Yuborilmoqda…','Отправляем…'):lg('Buyurtmani tasdiqlash','Подтвердить заказ')}</span></button></div>`}
function qDoneHTML(){const r=Q.rec;return `<div class="qs-ok"><span class="qs-ck">${chk}</span><h2 id="q-h">${lg('Rahmat','Спасибо')}, ${esc(Q.name.trim())}!</h2>
 <p>${lg("Buyurtmangiz do'konga yetib bordi.","Ваш заказ получен магазином.")}<br>${lg('Raqami','Номер')}: <b>${esc(r.ref)}</b></p>
 <p class="qs-help">${lg("Do'kondan sizga qo'ng'iroq qilib, o'lcham, manzil va to'lovni kelishib olamiz.","Магазин вам позвонит и уточнит размер, адрес и оплату.")}</p>
 <button class="qbtn wide" data-a="qtrack"><span>${lg('Buyurtmani kuzatish','Следить за заказом')}</span></button><button class="lnk" data-a="ovclose">${lg('Xaridni davom ettirish','Продолжить покупки')}</button></div>`}
function qDraw(focus){const e=$('#qs');if(!e||!Q)return;e.dataset.step=Q.step;e.innerHTML=Q.step==='done'?qDoneHTML():Q.step==='contact'?qContactHTML():qSizeHTML();
 if(Q.step==='contact'){const n=$('#q-name'),ph=$('#q-ph');
  n.addEventListener('input',()=>{Q.name=n.value;if(S.draft)S.draft.name=n.value});ph.addEventListener('input',()=>{Q.phone=ph.value;if(S.draft)S.draft.phone=ph.value});
  n.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();ph.focus()}});ph.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();qSend()}})}
 if(Q.err){const r=$('.qs-err',e);if(r)requestAnimationFrame(()=>r.scrollIntoView({block:'nearest'}))}
 if(focus){const f=$(focus,e)||$('h2',e);if(f){if(f.tagName==='H2')f.tabIndex=-1;f.focus({preventScroll:true})}}}
function qNext(){const miss=single()?(!noSize(by(Q.lines[0].pid))&&!Q.sz.one):needGroups().some(g=>!Q.sz[g]);
 if(miss){Q.err=lg("O'lchamni tanlang yoki «Bilmayman»ni bosing.","Выберите размер или нажмите «Не знаю».");qDraw('.szs button');return}
 Q.err='';Q.step='contact';qDraw(Q.name?'#q-ph':'#q-name');ev('quick_sheet_next',{pieces:onLines().length})}
async function qSend(){if(Q.busy)return;const ne=validName(Q.name),p=normPhone(Q.phone);
 if(ne){Q.err=lg('Ismingizni yozing.','Напишите ваше имя.');qDraw('#q-name');return}
 if(!p.ok){Q.err=lg("Telefon raqamini to'liq yozing, masalan +998 90 123 45 67.","Напишите телефон полностью, например +998 90 123 45 67.");qDraw('#q-ph');return}
 const lines=onLines().map(l=>{const z=sizeFor(l);return {pid:l.pid,vid:'',color:l.c,size:z===HELP?helpTxt():z,qty:1}});
 const help=onLines().some(l=>sizeFor(l)===HELP);
 const o={method:'delivery',name:Q.name.trim(),phoneShow:p.show,phone:p.e164,address:'',
  comment:lg("Tezkor buyurtma: do'kon qo'ng'iroq qilib o'lcham, manzil va to'lovni kelishadi.","Быстрый заказ: магазин позвонит и уточнит размер, адрес и оплату.")+(help?' '+lg("Mijoz o'lchamini bilmaydi.","Клиент не знает размер."):''),lines};
 Q.busy=true;Q.err='';qDraw();
 try{const rec=await post12(o);done12(rec);if(S.draft){S.draft.name=o.name;S.draft.phone=o.phoneShow}save();Q.rec=rec;Q.busy=false;Q.step='done';qDraw('h2');ev('quick_order_placed',{ref:rec.ref,pieces:lines.length,help})}
 catch(x){Q.busy=false;Q.err=x&&x.message==='sold'?lg("Kechirasiz, bu kiyim hozir qolmagan. Do'konga yozing.","Извините, этой вещи сейчас нет. Напишите в магазин."):lg("Yuborilmadi. Internetni tekshirib, qayta bosing.","Не отправилось. Проверьте интернет и нажмите ещё раз.");qDraw()}}
function qCart(){const lines=onLines().map(l=>({pid:l.pid,vid:'',color:l.c,size:sizeFor(l),qty:1}));
 if(lines.some(l=>!l.size||l.size===HELP)){Q.err=lg("Savat uchun o'lchamni tanlang. Bilmasangiz, «Buyurtma berish»ni bosing — do'kon yordam beradi.","Для корзины выберите размер. Если не знаете, нажмите «Заказать» — магазин поможет.");qDraw('.szs button');return}
 if(!cartAdd(lines)){Q.err=lg("Savatga qo'shilmadi.","Не добавилось в корзину.");qDraw();return}
 updCounts();OV.close('ov-q');toast(lg("Savatga qo'shildi","Добавлено в корзину"),{a:'cart',l:lg('Savat','Корзина')})}

/* ================= actions (the engine calls ACT[data-a](el)) ================= */
const acts=()=>Object.assign(ACT,{
 vset(el){setView(el.dataset.v)},
 qpiece(el){qOpen([{pid:el.dataset.id,c:el.dataset.c||''}],null,el)},
 qlook(el){const l=lookBy(el.dataset.look);qOpen(l.slots.map(s=>({pid:s.pid,c:s.color||''})),{look:l},el)},
 qrail(el){const p=by(el.dataset.id),r=rsOf(p);qOpen([{pid:p.id,c:r.c}],{size:r.size,step:(r.size||noSize(p))?'contact':'size'},el)},
 qcol(el){Q.lines[0].c=el.dataset.c;const p=by(Q.lines[0].pid);if(Q.sz.one&&Q.sz.one!==HELP&&!sizesOf(p,el.dataset.c).includes(Q.sz.one))Q.sz.one='';qDraw()},
 qsz(el){const g=el.dataset.g,v=el.dataset.v;Q.sz[g]=v;Q.err='';
  if(v!==HELP){const gid=g==='one'?by(Q.lines[0].pid).sz:g;if(gid&&S.sizes[gid]!==v){S.sizes[gid]=v;save();myRefresh()}}
  $$(`#qs [data-a="qsz"][data-g="${g}"]`).forEach(b=>b.setAttribute('aria-pressed',b.dataset.v===v));const e=$('#qs .qs-err');if(e)e.hidden=true;
  if(!single())$$('#qs .qs-ls li').forEach((li,i)=>{const s=li.querySelector('.nm small');if(s){const l=Q.lines[i],z=sizeFor(l),p=by(l.pid);s.textContent=colName(l.c)+(z&&!noSize(p)?' · '+(z===HELP?lg("o'lcham: do'kon yordam beradi","размер: поможет магазин"):z):'')}})},
 qtog(el){const l=Q.lines[+el.dataset.i];l.on=!l.on;qDraw(`[data-a="qtog"][data-i="${el.dataset.i}"]`)},
 qnext:qNext,qsend:qSend,qcart:qCart,
 qback(){Q.step='size';Q.err='';qDraw('h2')},
 qtrack(){const r=Q&&Q.rec;OV.close('ov-q');if(r)setTimeout(()=>{location.hash='#/order/'+r.ref},420)},
 omore(el){const id=el.dataset.id,r=RS[id];const c=(Q&&Q.lines.length===1&&Q.lines[0].pid===id)?Q.lines[0].c:r?r.c:'';if(c)S.sel[id]={color:c,vid:'',size:'',err:''};if(OV.stack.includes('ov-q'))OV.close('ov-q',true)},
 rlc(el){const p=by(el.dataset.id),r=rsOf(p);r.c=el.dataset.c;if(r.size&&r.size!==HELP&&!sizesOf(p,r.c).includes(r.size))r.size='';rlRedraw(p.id);const b=$(`.rl-s[data-id="${p.id}"] [data-a="rlc"][data-c="${r.c}"]`);if(b)b.focus({preventScroll:true})},
 rlz(el){const p=by(el.dataset.id),r=rsOf(p),v=el.dataset.v;r.size=v;if(v!==HELP&&p.sz&&S.sizes[p.sz]!==v){S.sizes[p.sz]=v;save()}
  $$(`.rl-s[data-id="${p.id}"] [data-a="rlz"]`).forEach(b=>b.setAttribute('aria-pressed',b.dataset.v===v))},
 rlstep(el){const tr=$('#rl-t');if(!tr)return;const n=tr.children.length,i=(rlIndex()+ +el.dataset.d+n)%n;tr.scrollTo({left:i*tr.clientWidth,behavior:RM()?'instant':'smooth'})}
});
return {html,wire,refresh:myRefresh,isHelp:v=>HELPS.includes(v)}})();
