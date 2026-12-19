/* Old Money Club, owner page (v4). Plain JavaScript, no libraries.
   Everything about the shop comes from store.js and photos.js. Orders, stock and "tell me" requests come from the
   server and are read with the owner's code, which is kept only in this tab (sessionStorage), never in a file.
   Every piece of customer text (name, address, comment, item lines) is escaped before it is shown. */
(function(){
'use strict';
const STORE=window.STORE,PHOTOS=window.PHOTOS||{},SV=STORE.server||null,NAME=STORE.name,OKEY=STORE.id+'-owner',ONE='Standart';
const $=(s,r)=>(r||document).querySelector(s),$$=(s,r)=>[...(r||document).querySelectorAll(s)];
const app=$('#app');
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const uq=t=>String(t||'').replace(/([oOgG])['`’]/g,'$1‘').replace(/'/g,'’');
const wide=()=>matchMedia('(min-width:1000px)').matches;

/* ---------- the catalogue: names, order, colours, sizes, photos ---------- */
const P={},COL=STORE.colors||{},SZ=[];
(STORE.products||[]).forEach(p=>{P[p.id]=p;(p.sizes||[]).forEach(z=>{z=String(z);if(!SZ.includes(z))SZ.push(z)})});
const PO=(STORE.order||[]).concat((STORE.products||[]).map(p=>p.id).filter(id=>!(STORE.order||[]).includes(id)));
const pName=pid=>P[pid]?uq(P[pid].uz):String(pid||'');
function vName(v,pid){const p=P[pid];if(p&&p.models){const i=p.models.findIndex(m=>m.id===v);return i<0?String(v||''):'№ '+(i+1)+' — '+uq(p.models[i].uz)}return COL[v]?uq(COL[v].uz):String(v||'')}
const vOrder=p=>p.models?p.models.map(m=>m.id):(p.colors||[]);
function photoId(pid,v){const p=P[pid];if(!p)return '';if(p.models){const m=p.models.find(x=>x.id===v)||p.models[0];return m?m.img:''}
 const a=(p.ph&&(p.ph[v]||p.ph[(p.colors||[])[0]]))||[];return a[0]||''}
const thumb=(pid,v)=>{const a=PHOTOS[photoId(pid,v)];return a?`<img src="${esc(a[1]||a[0])}" alt="" width="400" height="533" loading="lazy" decoding="async">`:''};
const swatch=(pid,v)=>{const p=P[pid];return p&&!p.models&&COL[v]?`<i class="sw" style="background:${esc(COL[v].hex)}"></i>`:''};
const hasSizes=p=>!!(p&&p.sizes&&p.sizes.length);
/* the customer did not know the size: the site sends words instead of a size */
const sizeUnknown=it=>{const p=P[it.pid];return hasSizes(p)&&!p.sizes.map(String).includes(String(it.s))};

/* ---------- state ---------- */
let code='',tab='orders',D={orders:null,stock:null,notify:null},ok=true,timer=0,busy=false,known=null,last={},fresh={},hold=0,drawn=0,pushed=false,listY=0;
const S={f:'all',q:'',open:null,sf:'all',sq:'',sure:null,armed:false};

/* ---------- orders: words and rules (the same steps as before) ---------- */
const ST={new:'Yangi',accepted:'Tasdiqlandi',called:'Tasdiqlandi',packed:'Qadoqlandi',shipped:'Yetkazishga berildi',delivered:'Yetkazildi',cancelled:'Bekor qilindi'};
/* pick-up orders have their own words and skip the delivery step */
function stName(o){if(o.method==='pickup'){if(o.status==='packed')return 'Olib ketishga tayyor';if(o.status==='delivered')return 'Olib ketildi'}return ST[o.status]||String(o.status||'')}
function nextOf(o){const p=o.method==='pickup',pk=[p?'Olib ketishga tayyor deb belgilash':'Qadoqlandi deb belgilash','packed'];
 return {new:['Tasdiqlash','called'],called:pk,accepted:pk,packed:p?['Olib ketildi deb belgilash','delivered']:['Yetkazishga berildi deb belgilash','shipped'],shipped:['Yetkazildi deb belgilash','delivered']}[o.status]}
const GROUP={new:['new'],prog:['called','accepted','packed','shipped'],done:['delivered'],canc:['cancelled']};
const digits=s=>String(s||'').replace(/\D/g,'');
const sameWho=(a,b)=>digits(a.phone)&&digits(a.phone)===digits(b.phone);
/* the phone number is the customer: which order of theirs is this (cancelled ones do not count).
   The page gets only the latest 60 orders, so with a full list the exact number is not known and is not shown. */
function nthOf(o){if(o.status==='cancelled')return 0;const at=new Date(o.created_at);return (D.orders||[]).filter(x=>x.status!=='cancelled'&&sameWho(x,o)&&new Date(x.created_at)<=at).length}
function regOf(o){const n=nthOf(o);return n>1?'Doimiy mijoz'+((D.orders||[]).length<60?' · '+n+'-buyurtmasi':''):''}
const z2=n=>('0'+n).slice(-2);
const hhmm=s=>{const d=new Date(s);return z2(d.getHours())+':'+z2(d.getMinutes())};
const ddmm=d=>z2(d.getDate())+'.'+z2(d.getMonth()+1);
const isToday=s=>new Date(s).toDateString()===new Date().toDateString();
const timeOf=o=>(isToday(o.created_at)?'':ddmm(new Date(o.created_at))+' ')+hhmm(o.created_at);
const fullTime=s=>{const d=new Date(s);return ddmm(d)+'.'+d.getFullYear()+', '+hhmm(s)};
/* a new order: how long it has been waiting for the call */
function waitHtml(o){if(o.status!=='new')return '';const m=Math.max(0,Math.floor((Date.now()-new Date(o.created_at))/60000));
 const t=m<1?'hozir keldi':m<60?m+' daqiqa kutmoqda':m<1440?Math.floor(m/60)+' soat kutmoqda':Math.floor(m/1440)+' kun kutmoqda';return `<span class="wait${m>=10?' late':''}">${t}</span>`}
const pill=o=>`<span class="pill ${esc(o.status)}">${esc(stName(o))}</span>`;
const num=n=>String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g,'\u00a0');
const sumOf=o=>{const m=String(o.total||'').replace(/\s/g,'').match(/\d+/);return m?+m[0]:0};
const telHref=c=>'tel:'+String(c||'').replace(/[^+\d]/g,'');
const tgPhone=c=>{const d=digits(c);return d.length>=9?'https://t.me/+'+d:''};
const contactHref=c=>{c=String(c||'');return /^@/.test(c)?'https://t.me/'+c.slice(1).replace(/[^A-Za-z0-9_]/g,''):telHref(c)};
function qty(pid,v,s){const r=(D.stock||[]).find(r=>r.pid===pid&&r.color===v&&r.size===s);return r?r.qty:null}
const waiting=()=>(D.notify||[]).filter(n=>n.status==='waiting');
const waitingFor=(pid,v,s)=>waiting().filter(n=>n.pid===pid&&n.color===v&&n.size===s).length;

/* ---------- server ---------- */
function rpc(fn,body){return fetch(SV.u+'/rest/v1/rpc/'+SV.p+'_'+fn,{method:'POST',headers:{apikey:SV.k,Authorization:'Bearer '+SV.k,'Content-Type':'application/json'},body:JSON.stringify(body)})
 .then(r=>{if(r.status===401||r.status===403)throw new Error('forbidden');if(!r.ok)return r.text().then(x=>{throw new Error(/forbidden|42501/.test(x)?'forbidden':'net')});return r.status===204?null:r.json()})}
let toastT=0;function toast(t){const n=$('#toast');n.textContent=t;n.hidden=false;clearTimeout(toastT);toastT=setTimeout(()=>{n.hidden=true},2800)}
let actx=null;function ding(){try{actx=actx||new (window.AudioContext||window.webkitAudioContext)();const o=actx.createOscillator(),g=actx.createGain();o.frequency.value=880;g.gain.value=.08;o.connect(g);g.connect(actx.destination);o.start();o.frequency.setValueAtTime(1320,actx.currentTime+.09);o.stop(actx.currentTime+.2)}catch(e){}}
function copy(t){const done=()=>toast('Nusxa olindi'),old=()=>{const a=document.createElement('textarea');a.value=t;a.style.cssText='position:fixed;opacity:0';document.body.appendChild(a);a.select();try{document.execCommand('copy');done()}catch(e){}a.remove()};
 if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(t).then(done,old);else old()}
function setStatus(o,s){const prev=o.status;o.status=s;S.sure=null;draw();
 rpc('owner_set_status',{p_key:code,p_id:o.id,p_status:s}).then(()=>{toast(o.ref+': '+stName(o));last={};poll(true)}).catch(()=>{o.status=prev;draw();toast('Saqlanmadi, qayta urining')})}
function setQty(r,q){q=Math.max(0,Math.min(999,q));const prev=r.qty;r.qty=q;draw();
 rpc('owner_set_stock',{p_key:code,p_pid:r.pid,p_color:r.color,p_size:r.size,p_qty:q}).then(()=>{last.stock='';const n=waitingFor(r.pid,r.color,r.size);if(prev===0&&q>0&&n)toast(n+' kishi shu o‘lchamni kutmoqda: «Kutayotganlar»da xabar bering')})
 .catch(()=>{r.qty=prev;draw();toast('Saqlanmadi, qayta urining')})}

/* ---------- header: live dot and tabs ---------- */
function chrome(){const nn=(D.orders||[]).filter(o=>o.status==='new').length,nw=waiting().length;
 document.title=(nn?'('+nn+') ':'')+NAME+' · Admin';
 const l=$('#live');l.hidden=false;$('.dot',l).className='dot '+(ok?'on':'off');$('span',l).textContent=ok?'Jonli · har 3 soniyada yangilanadi':'Aloqa yo‘q, qayta urinilmoqda';
 const nav=$('#tabs');nav.hidden=false;
 nav.innerHTML=[['orders','Buyurtmalar',nn],['stock','Qoldiq',0],['wait','Kutayotganlar',nw],['today','Bugun',0]].map(x=>`<button role="tab" data-a="tab" data-t="${x[0]}" aria-selected="${tab===x[0]}">${x[1]}${x[2]?` <i>${x[2]}</i>`:''}</button>`).join('')}
const filters=(a,cur,act)=>`<div class="flt" role="group">${a.map(x=>`<button data-a="${act}" data-f="${x[0]}" aria-pressed="${cur===x[0]}">${x[1]} <i>${x[2]}</i></button>`).join('')}</div>`;
const search=(id,val,ph)=>`<input class="srch" id="${id}" type="search" value="${esc(val)}" placeholder="${ph}" aria-label="Qidirish" autocomplete="off">`;
const empty=(h,t)=>`<div class="empty"><b>${h}</b>${t||''}</div>`;

/* ---------- Orders: list + one order in detail ---------- */
function orderList(){const q=S.q.trim().toLowerCase(),qd=digits(q);
 return (D.orders||[]).slice().sort((a,b)=>new Date(b.created_at)-new Date(a.created_at)).filter(o=>S.f==='all'||GROUP[S.f].includes(o.status))
  .filter(o=>!q||String(o.ref||'').toLowerCase().includes(q)||String(o.name||'').toLowerCase().includes(q)||(qd.length>2&&digits(o.phone).includes(qd)))}
function current(list){const o=S.open&&(D.orders||[]).find(x=>x.id===S.open);if(!wide())return o||null;return o&&list.includes(o)?o:list[0]||null}
function row(o,cur){const its=o.items||[],on=cur&&cur.id===o.id;
 return `<button class="or${on?' on':''}${fresh[o.id]?' fresh':''}" data-a="open" data-id="${esc(o.id)}"${on?' aria-current="true"':''}>
  <span class="or-1"><b>${esc(o.ref)}</b><span>${esc(timeOf(o))}</span></span>
  <span class="or-2"><span>${esc(o.name)}</span><span>${esc(o.total)}</span></span>
  <span class="or-3">${pill(o)}${waitHtml(o)}<span class="or-th">${its.slice(0,4).map(it=>`<i>${thumb(it.pid,it.cv)}</i>`).join('')}${its.length>4?`<em>+${its.length-4}</em>`:''}</span></span></button>`}
function steps(o){if(o.status==='cancelled')return '';const a=o.method==='pickup'?['new','called','packed','delivered']:['new','called','packed','shipped','delivered'],at=a.indexOf(o.status==='accepted'?'called':o.status);
 return `<ol class="steps">${a.map((s,i)=>`<li class="${i<at?'was':i===at?'now':''}"${i===at?' aria-current="step"':''}>${esc(stName({status:s,method:o.method}))}</li>`).join('')}</ol>`}
/* what the shop's Telegram bot would say about this order */
function botText(o){const a=['Yangi buyurtma '+o.ref,''];(o.items||[]).forEach((it,i)=>a.push((i+1)+'. '+(it.n||'')+[it.m,it.c,it.s===ONE?'':it.s].filter(Boolean).map(x=>', '+x).join('')+(it.q>1?' × '+it.q:'')+' — '+(it.p||'')));
 a.push('','Jami: '+o.total,'Mijoz: '+o.name+', '+o.phone,o.method==='pickup'?'Do‘kondan olib ketadi':'Yetkazib berish: '+(o.address||'manzil ko‘rsatilmagan'));if(o.comment)a.push('Izoh: '+o.comment);return a.join('\n')}
function item(it){const p=P[it.pid],v=it.cv||'',un=sizeUnknown(it),bits=[it.m,it.c].filter(Boolean).join(', ');let st='';
 if(p&&un)st=`<span class="it-st">Omborda: ${p.sizes.map(String).map(s=>{const q=qty(p.id,v,s);return q==null?'':`<span class="${q>0?'':'no'}">${esc(s)} · ${q}</span>`}).join('')}</span>`;
 else if(p){const q=qty(p.id,v,hasSizes(p)?String(it.s):ONE);if(q!=null)st=`<span class="it-st">${q>0?'Omborda qoldi: '+q+' dona':'<b>Omborda tugagan</b>'}</span>`}
 const link=p&&vOrder(p).includes(v)?`./#/p/${encodeURIComponent(p.id)}/${encodeURIComponent(v)}`:p?`./#/p/${encodeURIComponent(p.id)}`:'';
 return `<li class="it"><span class="it-ph">${thumb(it.pid,v)}</span><div class="it-t"><p class="it-1"><b>${esc(it.n||pName(it.pid))}</b><span>${it.q>1?esc(it.q)+' × ':''}${esc(it.p)}</span></p>
  <p class="it-2">${swatch(it.pid,v)}${esc(bits)}${bits&&hasSizes(p)?' · ':''}${hasSizes(p)?(un?'<b class="flag">O‘lcham aniqlanmagan</b>':'O‘lcham: <b>'+esc(it.s)+'</b>'):''}</p>${st}
  ${link?`<a class="lnk" href="${link}" target="_blank" rel="noopener">Saytda ko‘rish</a>`:''}</div></li>`}
function detail(o){const its=o.items||[],nx=nextOf(o),reg=regOf(o),tg=tgPhone(o.phone),n=its.reduce((a,it)=>a+(+it.q||1),0);
 const others=(D.orders||[]).filter(x=>x.id!==o.id&&sameWho(x,o)).sort((a,b)=>new Date(b.created_at)-new Date(a.created_at)).slice(0,5);
 const names=a=>[...new Set(a.map(it=>String(it.n||pName(it.pid))))].join(', ');
 const unk=its.filter(sizeUnknown),ask=its.filter(it=>{const p=P[it.pid];return p&&(!p.price||p.priceTo)});
 const sure=S.sure===o.id;
 return `<article class="od">
  <button class="backl" data-a="back">‹ Buyurtmalar</button>
  <header class="od-h"><div class="od-top"><h2 class="od-ref">${esc(o.ref)}</h2><p>${pill(o)}${waitHtml(o)}</p></div>
   <p class="od-meta">${esc(fullTime(o.created_at))} · Mijoz tili: ${o.lang==='ru'?'ruscha':'o‘zbekcha'}</p>${steps(o)}
   <div class="acts">${nx?`<button class="btn" data-a="st" data-id="${esc(o.id)}" data-s="${nx[1]}">${nx[0]}</button>`:''}
    ${o.status==='new'?`<a class="btn ghost" href="${esc(telHref(o.phone))}">Qo‘ng‘iroq qilish</a>`:''}
    ${o.status!=='cancelled'&&o.status!=='delivered'?`<button class="btn ghost" data-a="st" data-id="${esc(o.id)}" data-s="cancelled">${sure?'Aniqmi? Yana bosing':'Bekor qilish'}</button>`:''}
    ${o.status==='cancelled'?`<button class="btn ghost" data-a="st" data-id="${esc(o.id)}" data-s="new">Qayta ochish</button>`:''}</div></header>
  ${o.status==='new'?`<section class="od-s call"><h3>Qo‘ng‘iroqda aniqlang</h3><ul>${unk.length?`<li>O‘lcham: <b>${esc(names(unk))}</b></li>`:''}${ask.length?`<li>Aniq narx: <b>${esc(names(ask))}</b></li>`:''}<li>${o.method==='pickup'?'To‘lov':'Manzil va to‘lov'}</li></ul></section>`:''}
  <section class="od-s"><h3>Mijoz</h3><p class="who">${esc(o.name)}</p><p><a class="tel" href="${esc(telHref(o.phone))}">${esc(o.phone)}</a>${reg?` <span class="reg">${esc(reg)}</span>`:''}</p>
   <p class="row">${tg?`<a class="lnk" href="${esc(tg)}" target="_blank" rel="noopener">Telegramda yozish</a>`:''}<button class="lnk" data-a="copy" data-k="phone" data-id="${esc(o.id)}">Raqamni nusxalash</button></p>
   ${others.length?`<h4>Boshqa buyurtmalari</h4><ul class="hist">${others.map(x=>`<li><button data-a="open" data-id="${esc(x.id)}" data-all="1"><b>${esc(x.ref)}</b><span>${esc(ddmm(new Date(x.created_at)))} · ${esc(stName(x))}</span><span>${esc(x.total)}</span></button></li>`).join('')}</ul>`:''}</section>
  <section class="od-s"><h3>${o.method==='pickup'?'Olib ketish':'Yetkazib berish'}</h3>
   ${o.method==='pickup'?'<p>Do‘kondan olib ketadi</p>':`<p>${o.address?esc(o.address):'Manzil ko‘rsatilmagan'}</p>${o.address?`<p class="row"><button class="lnk" data-a="copy" data-k="addr" data-id="${esc(o.id)}">Manzilni nusxalash</button></p>`:''}`}
   ${o.comment?`<h4>Izoh</h4><p class="cmt">${esc(o.comment)}</p>`:''}</section>
  <section class="od-s"><h3>Buyurtma tarkibi</h3><ul class="its">${its.map(item).join('')}</ul><p class="sum"><span>Jami · ${n} ta</span><b>${esc(o.total)}</b></p></section>
  <section class="od-s tgm"><h3>Telegram xabari</h3><pre>${esc(botText(o))}</pre><p class="row"><button class="lnk" data-a="copy" data-k="msg" data-id="${esc(o.id)}">Xabarni nusxalash</button><button class="lnk" data-a="print">Chop etish</button></p></section></article>`}
function ordersBar(){const all=D.orders||[],c=k=>all.filter(o=>GROUP[k].includes(o.status)).length;
 return `<div class="tb">${filters([['all','Hammasi',all.length],['new','Yangi',c('new')],['prog','Jarayonda',c('prog')],['done','Yakunlangan',c('done')],['canc','Bekor qilingan',c('canc')]],S.f,'f')}${search('q',S.q,'Raqam, ism yoki telefon')}</div>`}
function ordersBody(){const all=D.orders||[];
 if(!all.length)return empty('Hozircha buyurtma yo‘q','Mijoz saytda «Buyurtmani yuborish»ni bosishi bilan buyurtma shu yerda paydo bo‘ladi.');
 const list=orderList(),cur=current(list);
 return `<div class="og"><div class="ol" id="ol">${list.length?list.map(o=>row(o,wide()?cur:null)).join(''):'<p class="none">Hech narsa topilmadi</p>'}</div><div class="od-w">${cur?detail(cur):''}</div></div>`}

/* ---------- Stock: stands in for the CRM ---------- */
function stockBar(){const st=D.stock||[];return `<p class="banner">Bu CRM o‘rnidagi namoyish: qoldiqni o‘zgartirsangiz, mijoz saytida bir necha soniyada yangilanadi. Haqiqiy tizimda qoldiq CRMdan avtomatik keladi.</p>
 <div class="tb">${filters([['all','Hammasi',st.length],['out','Tugagan',st.filter(r=>r.qty<=0).length],['low','Kam qolgan',st.filter(r=>r.qty>0&&r.qty<=2).length]],S.sf,'sf')}${search('sq',S.sq,'Mahsulot nomi')}</div>`}
function stockBody(){if(!D.stock)return empty('Yuklanmoqda…');const by={},q=S.sq.trim().toLowerCase(),hit=r=>S.sf==='all'||(S.sf==='out'?r.qty<=0:r.qty>0&&r.qty<=2);
 D.stock.forEach(r=>{((by[r.pid]=by[r.pid]||{})[r.color]=by[r.pid][r.color]||[]).push(r)});
 const h=PO.concat(Object.keys(by).filter(k=>!PO.includes(k))).filter(pid=>by[pid]&&(!q||pName(pid).toLowerCase().includes(q)||(P[pid]&&String(P[pid].ru||'').toLowerCase().includes(q)))).map(pid=>{
  const p=P[pid],vs=(p?vOrder(p).filter(v=>by[pid][v]):[]).concat(Object.keys(by[pid]).filter(v=>!p||!vOrder(p).includes(v))).filter(v=>by[pid][v].some(hit));if(!vs.length)return '';
  return `<section class="prod"><h2>${esc(pName(pid))}</h2>${vs.map(v=>`<div class="vrow"><span class="it-ph">${thumb(pid,v)}</span><div><p class="vn">${swatch(pid,v)}${esc(vName(v,pid))}</p><div class="sizes">${by[pid][v].slice().sort((a,b)=>SZ.indexOf(a.size)-SZ.indexOf(b.size)).map(r=>{const n=waitingFor(pid,v,r.size),lab=esc(pName(pid)+', '+vName(v,pid)+', '+r.size),d=`data-a="qty" data-pid="${esc(pid)}" data-v="${esc(v)}" data-z="${esc(r.size)}"`;
   return `<div class="sz${r.qty<=0?' out':r.qty<=2?' low':''}"><span class="l">${esc(r.size)}</span><button ${d} data-d="-1" aria-label="${lab}: bittaga kamaytirish"${r.qty<=0?' disabled':''}>−</button><span class="q">${r.qty}</span><button ${d} data-d="1" aria-label="${lab}: bittaga ko‘paytirish">+</button>${n?`<span class="w">${n} kishi kutmoqda</span>`:''}</div>`}).join('')}</div></div></div>`).join('')}</section>`}).join('');
 return h||'<p class="none">Hech narsa topilmadi</p>'}

/* ---------- Waiting list: "Kelganda xabar bering" ---------- */
function waitBody(){const list=D.notify||[];
 if(!list.length)return empty('Hech kim kutmayapti','Mijoz tugagan o‘lchamda «Kelganda xabar berish»ni bossa, shu yerda chiqadi.');
 return `<div class="wl">${list.slice().sort((a,b)=>(a.status==='told')-(b.status==='told')||new Date(b.created_at)-new Date(a.created_at)).map(n=>{const q=qty(n.pid,n.color,n.size),ready=n.status==='waiting'&&q>0,tgc=/^@/.test(String(n.contact));
  return `<div class="wt${ready?' ready':''}${n.status==='told'?' told':''}"><span class="it-ph">${thumb(n.pid,n.color)}</span><div><p class="it-1"><b>${esc(pName(n.pid))}</b><span>${esc(timeOf(n))}</span></p>
   <p class="it-2">${swatch(n.pid,n.color)}${esc([vName(n.color,n.pid),n.size===ONE?'':n.size].filter(Boolean).join(' · '))}</p>
   <p>${esc(n.name||'Mijoz')}, <a class="tel" href="${esc(contactHref(n.contact))}"${tgc?' target="_blank" rel="noopener"':''}>${esc(n.contact)}</a></p>
   <p class="ok">${n.status==='told'?'Xabar berilgan':ready?'<b>Hozir bor: '+q+' dona. Mijozga xabar bering</b>':'Hali tugagan'}</p>
   ${n.status==='waiting'?`<button class="btn sm${ready?'':' ghost'}" data-a="told" data-id="${esc(n.id)}">Xabar berildi</button>`:''}</div></div>`}).join('')}</div>`}

/* ---------- Today ---------- */
function todayBody(){const all=D.orders||[],live=all.filter(o=>o.status!=='cancelled'),os=live.filter(o=>isToday(o.created_at)),sum=os.reduce((a,o)=>a+sumOf(o),0),outN=(D.stock||[]).filter(r=>r.qty<=0).length;
 const kp=[[os.length,'bugungi buyurtma'],[num(sum),'so‘m, bugungi savdo'],[os.length?num(sum/os.length):'0','so‘m, o‘rtacha buyurtma'],[outN,'o‘lcham tugagan'],[waiting().length,'mijoz kutmoqda']];
 const tod=all.filter(o=>isToday(o.created_at)),byS=['new','called','packed','shipped','delivered','cancelled'].map(s=>[ST[s],tod.filter(o=>(o.status==='accepted'?'called':o.status)===s).length]);
 const WD=['Yak','Dush','Sesh','Chor','Pay','Jum','Shan'],days=[];for(let i=6;i>=0;i--){const d=new Date();d.setHours(0,0,0,0);d.setDate(d.getDate()-i);const a=live.filter(o=>new Date(o.created_at).toDateString()===d.toDateString());days.push({d,n:a.length,s:a.reduce((x,o)=>x+sumOf(o),0)})}
 const mx=Math.max(1,...days.map(x=>x.s)),cnt={};os.forEach(o=>(o.items||[]).forEach(it=>{const k=it.pid+'|'+(it.cv||'');cnt[k]=cnt[k]||{pid:it.pid,v:it.cv||'',n:it.n,q:0};cnt[k].q+=(+it.q||1)}));
 const top=Object.values(cnt).sort((a,b)=>b.q-a.q).slice(0,5),shop=location.href.replace(/owner\.html.*$/,'');
 return `<div class="kpis">${kp.map(x=>`<div class="kpi"><b>${x[0]}</b><span>${x[1]}</span></div>`).join('')}</div>
 <section class="blk"><h2>Bugun holat bo‘yicha</h2><ul class="sts">${byS.map(x=>`<li><span>${x[0]}</span><b>${x[1]}</b></li>`).join('')}</ul></section>
 <section class="blk"><h2>Oxirgi 7 kun</h2><ul class="days">${days.map(x=>`<li><span>${WD[x.d.getDay()]}, ${ddmm(x.d)}</span><i><u style="width:${Math.round(x.s/mx*100)}%"></u></i><span>${x.n} ta</span><b>${num(x.s)} so‘m</b></li>`).join('')}</ul>${all.length>=60?'<p class="hint">Faqat oxirgi 60 ta buyurtma hisobga olingan.</p>':''}</section>
 <section class="blk"><h2>Eng ko‘p olinganlar</h2>${top.length?`<ul class="tops">${top.map(x=>`<li><span class="it-ph">${thumb(x.pid,x.v)}</span><span><b>${esc(x.n||pName(x.pid))}</b><small>${swatch(x.pid,x.v)}${esc(P[x.pid]?vName(x.v,x.pid):'')}</small></span><b>${x.q} ta</b></li>`).join('')}</ul>`:'<p>Bugun hali buyurtma yo‘q.</p>'}</section>
 <button class="btn ghost full" data-a="reset">${S.armed?'Barcha buyurtma va so‘rovlar o‘chadi, qoldiq qaytadi. Yana bosing':'Demo holatga qaytarish'}</button>
 <p class="note">Mijoz sayti: <a class="lnk" href="${esc(shop)}" target="_blank" rel="noopener">${esc(shop.replace(/^https?:\/\//,''))}</a></p>`}

/* ---------- draw and poll ---------- */
const bar=()=>tab==='orders'?(D.orders&&D.orders.length?ordersBar():''):tab==='stock'?stockBar():'';
const body=()=>tab==='orders'?ordersBody():tab==='stock'?stockBody():tab==='wait'?waitBody():todayBody();
function keyOf(e){if(!e||!app.contains(e))return null;if(e.id)return '#'+CSS.escape(e.id);const d=e.dataset;if(!d.a)return null;
 return `[data-a="${d.a}"]`+['id','t','f','s','k','pid','v','z','d'].filter(k=>d[k]!=null).map(k=>`[data-${k}="${CSS.escape(d[k])}"]`).join('')}
/* part: only the list is drawn again, so a search box being typed in is never replaced */
function draw(part){const a=document.activeElement,k=keyOf(a),ls=$('#ol')?$('#ol').scrollTop:0;drawn=Date.now();chrome();
 if(part&&$('#rg'))$('#rg').innerHTML=body();else app.innerHTML=bar()+`<div id="rg">${body()}</div><p class="note">Namoyish sahifasi. ${esc(NAME)} do‘konining rasmiy tizimi emas.</p>`;
 app.className=tab+(tab==='orders'&&S.open&&(D.orders||[]).some(o=>o.id===S.open)?' detail':'');
 const l=$('#ol');if(l)l.scrollTop=ls;if(k&&!part){const e=$(k,app);if(e&&!e.disabled)e.focus({preventScroll:true})}}
function poll(force){if(busy&&!force)return;busy=true;clearTimeout(timer);
 Promise.all([rpc('owner_orders',{p_key:code}),rpc('owner_stock',{p_key:code}),rpc('owner_notify',{p_key:code})]).then(r=>{
  ok=true;const jo=JSON.stringify(r[0]),js=JSON.stringify(r[1]),jn=JSON.stringify(r[2]),ch=jo!==last.orders||js!==last.stock||jn!==last.notify;
  fresh={};if(known)(r[0]||[]).forEach(o=>{if(!known[o.id])fresh[o.id]=1});
  const nNew=Object.keys(fresh).length,nW=(r[2]||[]).filter(n=>n.status==='waiting').length,oW=waiting().length;
  if(known&&(nNew||nW>oW)){if(navigator.vibrate)try{navigator.vibrate(nNew?[120,60,120]:80)}catch(e){}ding();toast(nNew?'Yangi buyurtma keldi':'Yangi «Kelganda xabar bering» so‘rovi')}
  known={};(r[0]||[]).forEach(o=>{known[o.id]=1});
  D.orders=r[0]||[];D.stock=r[1]||[];D.notify=r[2]||[];last.orders=jo;last.stock=js;last.notify=jn;
  const ae=document.activeElement,typing=ae&&ae.tagName==='INPUT'&&app.contains(ae);
  if((ch||Date.now()-drawn>30000)&&Date.now()>hold&&!(ae&&ae.closest&&ae.closest('.sz')))draw(typing);else chrome()})
 .catch(e=>{if(e.message==='forbidden'){try{sessionStorage.removeItem(OKEY)}catch(x){}code='';gate('Kod noto‘g‘ri.');return}ok=false;if(!D.orders){D={orders:[],stock:null,notify:[]};draw()}else chrome()})
 .then(()=>{busy=false;if(code)timer=setTimeout(poll,document.hidden?8000:3000)})}
function start(){known=null;last={};D={orders:null,stock:null,notify:null};app.innerHTML='';poll(true)}

/* ---------- the door: the owner's code ---------- */
function readCode(){const m=/[#&]k=([A-Za-z0-9]{6,40})/.exec(location.hash);if(m){try{sessionStorage.setItem(OKEY,m[1])}catch(e){}history.replaceState(null,'',location.pathname);return m[1]}try{return sessionStorage.getItem(OKEY)||''}catch(e){return ''}}
function gate(msg){clearTimeout(timer);$('#tabs').hidden=true;$('#live').hidden=true;app.className='';
 app.innerHTML=`<form class="gate" id="gate"><h2>Admin sahifasi</h2><p>Kirish kodini kiriting.</p><input id="code" type="password" autocomplete="off" aria-label="Kirish kodi"><button class="btn full" type="submit">Kirish</button><p class="err" role="alert">${esc(msg||'')}</p></form>`}

/* ---------- what a tap does ---------- */
const byId=id=>(D.orders||[]).find(o=>o.id===id);
const A={
 tab(el){tab=el.dataset.t;S.open=null;S.sure=null;draw();scrollTo(0,0)},
 f(el){S.f=el.dataset.f;if(!wide())S.open=null;draw()},
 sf(el){S.sf=el.dataset.f;draw()},
 open(el){if(el.dataset.all){S.f='all';S.q=''}const was=S.open;S.open=el.dataset.id;S.sure=null;
  if(!wide()){if(!was){listY=scrollY;history.pushState({o:1},'');pushed=true}draw();scrollTo(0,0)}else{draw();const w=$('.od-w');if(w&&el.dataset.all)w.scrollIntoView({block:'nearest'})}},
 back(){if(pushed)history.back();else{S.open=null;draw()}},
 st(el){const o=byId(el.dataset.id),s=el.dataset.s;if(!o)return;
  /* cancelling asks for a second tap */
  if(s==='cancelled'&&S.sure!==o.id){S.sure=o.id;hold=Date.now()+4000;draw();setTimeout(()=>{if(S.sure===o.id){S.sure=null;draw()}},4000);return}
  setStatus(o,s)},
 copy(el){const o=byId(el.dataset.id);if(!o)return;copy(el.dataset.k==='phone'?String(o.phone):el.dataset.k==='addr'?String(o.address||''):botText(o))},
 print(){window.print()},
 qty(el){const d=el.dataset,r=(D.stock||[]).find(r=>r.pid===d.pid&&r.color===d.v&&r.size===d.z);if(r)setQty(r,r.qty+(+d.d))},
 told(el){const n=(D.notify||[]).find(x=>x.id===el.dataset.id);if(!n)return;n.status='told';draw();rpc('owner_notify_done',{p_key:code,p_id:n.id}).then(()=>{last.notify=''}).catch(()=>{n.status='waiting';draw()})},
 reset(){if(!S.armed){S.armed=true;draw();setTimeout(()=>{if(S.armed){S.armed=false;if(tab==='today')draw()}},4000);return}S.armed=false;
  rpc('owner_demo_reset',{p_key:code}).then(()=>{last={};known=null;S.open=null;toast('Demo boshlang‘ich holatga qaytdi');poll(true)}).catch(()=>{toast('Bajarilmadi');draw()})}
};
document.addEventListener('click',e=>{const el=e.target.closest('[data-a]');if(el&&A[el.dataset.a]&&!el.disabled)A[el.dataset.a](el)});
document.addEventListener('input',e=>{const f=e.target;if(f.id==='q'){S.q=f.value;if(!wide())S.open=null;draw(true)}else if(f.id==='sq'){S.sq=f.value;draw(true)}});
document.addEventListener('submit',e=>{e.preventDefault();if(e.target.id==='gate'){const v=$('#code').value.trim();if(!v)return;code=v;try{sessionStorage.setItem(OKEY,v)}catch(x){}start()}});
addEventListener('popstate',()=>{if(S.open&&pushed){pushed=false;S.open=null;draw();scrollTo(0,listY)}});
let rz=0;addEventListener('resize',()=>{clearTimeout(rz);rz=setTimeout(()=>{if(code&&D.orders)draw()},150)});
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&code){clearTimeout(timer);poll(true)}});
addEventListener('hashchange',()=>{if(/[#&]k=/.test(location.hash)){const c=readCode();if(c){code=c;start()}}});
code=readCode();if(!SV)app.innerHTML=empty('Ma’lumotlar bazasi hali ulanmagan.');else if(code)start();else gate('');
})();
