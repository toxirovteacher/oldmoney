/* Old Money Club, owner page (v4). Plain JavaScript, no libraries.
   Everything about the shop comes from store.js and photos.js. Orders, stock and "tell me" requests come from the
   server and are read with the owner's code, which is kept only in this tab (sessionStorage), never in a file.
   Every piece of customer text (name, address, comment, item lines) is escaped before it is shown.
   Big screen (the shop's 27-inch): the queue on the left, the open order in the middle, the customer on the right.
   Keys: Up/Down choose an order, Enter does the next step, / search, P print, N open the new order, Z undo, 1-5 tabs.
   Two looks share everything but the order screen: "a" is the panel (queue, order, customer), "c" is the board
   (one column per status, the open order in a side panel). The switch is in the header; ?look=panel|board sets it. */
(function(){
'use strict';
const STORE=window.STORE,PHOTOS=window.PHOTOS||{},SV=STORE.server||null,NAME=STORE.name,OKEY=STORE.id+'-owner',SKEY=STORE.id+'-owner-snd',LKEY=STORE.id+'-owner-look',ONE='Standart';
const $=(s,r)=>(r||document).querySelector(s),$$=(s,r)=>[...(r||document).querySelectorAll(s)];
const app=$('#app');
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const uq=t=>String(t||'').replace(/([oOgG])['`’]/g,'$1‘').replace(/'/g,'’');
const wide=()=>matchMedia('(min-width:1000px)').matches;
const AC=window.AudioContext||window.webkitAudioContext;
let look='a';try{const m=/[?&]look=(panel|board|a|c)\b/.exec(location.search);if(m){look=/^(board|c)$/.test(m[1])?'c':'a';localStorage.setItem(LKEY,look)}else if(localStorage.getItem(LKEY)==='c')look='c'}catch(e){}
const board=()=>look==='c'&&wide();
/* icons: one stroke, drawn in the text colour */
const IC={bag:'<path d="M6 8h12l1 12H5L6 8z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/>',box:'<path d="M3 8l9-5 9 5v8l-9 5-9-5V8z"/><path d="M3 8l9 5 9-5M12 13v8"/>',bell:'<path d="M6 16v-5a6 6 0 0 1 12 0v5l2 2H4l2-2z"/><path d="M10 20a2 2 0 0 0 4 0"/>',chart:'<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',send:'<path d="M21 3L3 10l7 3 3 7 8-17z"/><path d="M10 13l5-5"/>',copy:'<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V6a2 2 0 0 1 2-2h9"/>',printer:'<path d="M7 9V4h10v5"/><rect x="4" y="9" width="16" height="8" rx="2"/><path d="M7 14h10v6H7z"/>',pin:'<path d="M12 21s7-6 7-11a7 7 0 0 0-14 0c0 5 7 11 7 11z"/><circle cx="12" cy="10" r="2.5"/>',check:'<path d="M5 12l5 5 9-10"/>',volume:'<path d="M4 10v4h4l5 4V6L8 10H4z"/><path d="M17 9a4 4 0 0 1 0 6"/>',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',cash:'<rect x="3" y="6" width="18" height="12" rx="2"/><circle cx="12" cy="12" r="3"/>',alert:'<path d="M12 4l9 16H3L12 4z"/><path d="M12 10v5M12 18v.5"/>',arrow:'<path d="M5 12h14M13 6l6 6-6 6"/>'};
const ic=(n,z)=>`<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"${z?` style="width:${z}px;height:${z}px"`:''}>${IC[n]}</svg>`;

/* ---------- the catalogue: names, order, colours, sizes, photos ---------- */
const P={},COL=STORE.colors||{},SZ=[];
(STORE.products||[]).forEach(p=>{P[p.id]=p;(p.sizes||[]).forEach(z=>{z=String(z);if(!SZ.includes(z))SZ.push(z)})});
const PO=(STORE.order||[]).concat((STORE.products||[]).map(p=>p.id).filter(id=>!(STORE.order||[]).includes(id)));
const bn=pid=>P[pid]&&P[pid].brand?`<small class="brn">${esc(P[pid].brand.replace(/'/g,'’'))}</small>`:''; /* the brand, as on the label */
const hasQ=(pid,q)=>[pName(pid),P[pid]&&P[pid].ru,P[pid]&&P[pid].brand].some(x=>String(x||'').toLowerCase().includes(q));
const pName=pid=>P[pid]?uq(P[pid].uz):String(pid||'');
function vName(v,pid){const p=P[pid];if(p&&p.models){const i=p.models.findIndex(m=>m.id===v);return i<0?String(v||''):'№ '+(i+1)+' — '+uq(p.models[i].uz)}return COL[v]?uq(COL[v].uz):String(v||'')}
const vOrder=p=>p.models?p.models.map(m=>m.id):(p.colors||[]);
function photoId(pid,v){const p=P[pid];if(!p)return '';if(p.models){const m=p.models.find(x=>x.id===v)||p.models[0];return m?m.img:''}
 const a=(p.ph&&(p.ph[v]||p.ph[(p.colors||[])[0]]))||[];return a[0]||''}
const thumb=(pid,v)=>{const a=PHOTOS[photoId(pid,v)];return a?`<img src="${esc(a[1]||a[0])}" alt="" width="400" height="533" loading="lazy" decoding="async">`:''};
const swatch=(pid,v)=>{const p=P[pid];return p&&!p.models&&COL[v]?`<i class="sw" style="background:${esc(COL[v].hex)}"></i>`:''};
const hasSizes=p=>!!(p&&p.sizes&&p.sizes.length);
/* the stock table: which sizes are the columns of which pieces */
const SG=(STORE.sizeGroups||[]).map(g=>({id:g.id,uz:uq(g.uz),list:(g.list||[]).map(String)}));
const noSz=(STORE.products||[]).filter(p=>!hasSizes(p)),oneCat=noSz.length&&noSz.every(p=>p.cat===noSz[0].cat)&&(STORE.cats||[]).find(c=>c.id===noSz[0].cat);
const ONE_T=oneCat?uq(oneCat.uz):'O‘lchamsiz';
/* the customer did not know the size: the site sends words instead of a size */
const sizeUnknown=it=>{const p=P[it.pid];return hasSizes(p)&&!p.sizes.map(String).includes(String(it.s))};

/* ---------- state ---------- */
let code='',tab='orders',D={orders:null,stock:null,notify:null,sale:null},ok=true,timer=0,busy=false,known=null,last={},fresh={},hold=0,drawn=0,pushed=false,listY=0;
/* unseen: orders that arrived while the page was open and nobody has opened yet. shown: the order drawn now.
   wr, wAt: a change is being saved / when the last one finished, so an older answer from the server is not drawn over it. */
let unseen={},undo=null,stAt=0,shown=null,dirty=false,wr=0,wAt=0,base='',ringT=0,rings=0,flashT=0,blocked=false,alertH='',snd=true;
try{snd=localStorage.getItem(SKEY)!=='0'}catch(e){}
const S={f:'all',q:'',open:null,sf:'all',sq:'',sure:null,armed:false,canc:false};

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
function qty(pid,v,s){const r=(D.stock||[]).find(r=>r.pid===pid&&r.color===v&&r.size===s);return r&&r.qty>=0?r.qty:null}
const waiting=()=>(D.notify||[]).filter(n=>n.status==='waiting');
const waitingFor=(pid,v,s)=>waiting().filter(n=>n.pid===pid&&n.color===v&&n.size===s).length;

/* ---------- server ---------- */
/* a request that gets no answer in 15 seconds is given up, so a save can never hang for ever */
function rpc(fn,body){const ac=window.AbortController?new AbortController():null,tm=ac?setTimeout(()=>ac.abort(),15000):0;
 return fetch(SV.u+'/rest/v1/rpc/'+SV.p+'_'+fn,{method:'POST',headers:{apikey:SV.k,Authorization:'Bearer '+SV.k,'Content-Type':'application/json'},body:JSON.stringify(body),signal:ac?ac.signal:undefined})
 .then(r=>{if(r.status===401||r.status===403)throw new Error('forbidden');if(!r.ok)return r.text().then(x=>{throw new Error(/forbidden|42501/.test(x)?'forbidden':'net')});return r.status===204?null:r.json()})
 .finally(()=>clearTimeout(tm))}
const wrpc=(fn,body)=>{wr++;return rpc(fn,body).finally(()=>{wr--;wAt=Date.now()})};
/* u: the step that can be put back (the toast then carries a "Qaytarish" button) */
let toastT=0;function toast(t,u){const n=$('#toast');n.innerHTML=esc(t)+(u?'<button data-a="undo">Qaytarish</button>':'');n.hidden=false;clearTimeout(toastT);toastT=setTimeout(()=>{n.hidden=true;if(u&&undo===u)undo=null},u?7000:2800)}
/* sound: three rising notes for a new order, two soft ones for a "tell me" request. A browser plays sound only after
   the first click or key on the page; until then the button in the header says so. */
let actx=null;
function chime(soft){if(!snd||!AC)return;try{actx=actx||new AC();if(actx.state==='suspended')actx.resume();
  if(actx.state!=='running'){if(!blocked){blocked=true;chrome()}return}
  const t0=actx.currentTime,vol=soft?.12:.35;(soft?[[880,0],[1318.51,.12]]:[[880,0],[1108.73,.17],[1318.51,.34]]).forEach(x=>{const o=actx.createOscillator(),g=actx.createGain();o.type='sine';o.frequency.value=x[0];
   g.gain.setValueAtTime(.0001,t0+x[1]);g.gain.exponentialRampToValueAtTime(vol,t0+x[1]+.02);g.gain.exponentialRampToValueAtTime(.0001,t0+x[1]+.6);o.connect(g);g.connect(actx.destination);o.start(t0+x[1]);o.stop(t0+x[1]+.65)})}catch(e){}}
function unlock(){if(!AC)return;try{actx=actx||new AC();if(actx.state==='suspended'){const p=actx.resume();if(p&&p.then)p.then(()=>{if(blocked){blocked=false;chrome()}})}}catch(e){}}
/* a new order: the band stays, the sound repeats (at most ten times) and the tab title flashes until it is opened */
const unseenList=()=>(D.orders||[]).filter(o=>unseen[o.id]).sort((a,b)=>new Date(a.created_at)-new Date(b.created_at));
function stopRing(){clearInterval(ringT);ringT=0;if(flashT){clearInterval(flashT);flashT=0;document.title=base}}
function ringStart(){chime();rings=0;clearInterval(ringT);ringT=setInterval(()=>{if(!Object.keys(unseen).length||++rings>10){clearInterval(ringT);ringT=0;return}chime()},12000);
 if(!flashT){let on=false;flashT=setInterval(()=>{on=!on;document.title=on?'● Yangi buyurtma':base},900)}}
function alertDraw(came){const a=unseenList(),n=$('#alert');if(!a.length){if(alertH){alertH='';n.innerHTML='';n.hidden=true}stopRing();return}
 const o=a[0],h=`<button class="al" data-a="seenew"><span class="al-k"><i class="al-dot"></i>Yangi buyurtma</span><b>${esc(o.ref)}</b><span class="al-who">${esc(o.name)} · ${esc(o.total)}</span>${a.length>1?`<span class="al-n">${a.length} ta yangi</span>`:''}<span class="al-go">Ochish</span></button>`;
 if(h!==alertH){alertH=h;n.innerHTML=h}n.hidden=false;if(came){n.classList.remove('in');void n.offsetWidth;n.classList.add('in')}}
function copy(t){const done=()=>toast('Nusxa olindi'),old=()=>{const a=document.createElement('textarea');a.value=t;a.style.cssText='position:fixed;opacity:0';document.body.appendChild(a);a.select();try{document.execCommand('copy');done()}catch(e){}a.remove()};
 if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(t).then(done,old);else old()}
function setStatus(o,s,noUndo){const prev=o.status;if(prev===s)return;o.status=s;S.sure=null;hold=0;stAt=Date.now();delete unseen[o.id];alertDraw();draw();
 wrpc('owner_set_status',{p_key:code,p_id:o.id,p_status:s}).then(()=>{undo=noUndo?null:{id:o.id,prev};toast(o.ref+': '+stName(o),undo);last={};poll(true)}).catch(()=>{o.status=prev;draw();toast('Saqlanmadi, qayta urining')})}
/* the table is corrected cell by cell, so the cell being typed in keeps its cursor; the phone list is drawn again */
const stockDraw=()=>{if($('table.stk',app))patchStock();else draw()};
/* the catalogue decides the rows: rows of pieces no longer in store.js are left out, and a size the shop has not
   counted yet gets an empty cell (qty NaN: not sold out, not low; typing a number saves it) */
function fillStock(rows){const a=rows.filter(r=>P[r.pid]&&vOrder(P[r.pid]).includes(r.color)),has=new Set(a.map(r=>r.pid+'|'+r.color+'|'+r.size));
 PO.forEach(pid=>{const p=P[pid];vOrder(p).forEach(v=>(hasSizes(p)?p.sizes.map(String):[ONE]).forEach(z=>{if(!has.has(pid+'|'+v+'|'+z))a.push({pid,color:v,size:z,qty:NaN})}))});return a}
const qn=r=>r.qty>=0?r.qty:'';
function setQty(r,q){q=Math.max(0,Math.min(999,q||0));const prev=r.qty;if(q===prev){stockDraw();return}r.qty=q;stockDraw();
 wrpc('owner_set_stock',{p_key:code,p_pid:r.pid,p_color:r.color,p_size:r.size,p_qty:q}).then(()=>{last.stock='';const n=waitingFor(r.pid,r.color,r.size);if(prev===0&&q>0&&n)toast(n+' kishi shu o‘lchamni kutmoqda: «Kutayotganlar»da xabar bering')})
 .catch(()=>{r.qty=prev;stockDraw();toast('Saqlanmadi, qayta urining')})}

/* ---------- header: live dot and tabs ---------- */
let navH='',sndH='',lookH='';
function chrome(){const nn=(D.orders||[]).filter(o=>o.status==='new').length,nw=waiting().length;
 base=(nn?'('+nn+') ':'')+NAME+' · Admin';if(!flashT)document.title=base;
 $('#tools').hidden=false;const l=$('#live');$('.dot',l).className='dot '+(ok?'on':'off');$('span',l).textContent=ok?'Jonli · har 3 soniyada':'Aloqa yo‘q, qayta urinilmoqda';
 /* written only when something changed, so a focused tab keeps its focus */
 const nav=$('#tabs'),h=[['orders','Buyurtmalar',nn,'bag'],['stock','Qoldiq',0,'box'],['wait','Kutayotganlar',nw,'bell'],['prices','Narxlar',0,'cash'],['today','Bugun',0,'chart'],['rv','Sharhlar',(D.reviews||[]).filter(r=>r.status==='new').length,'star']].map(x=>`<button role="tab" data-a="tab" data-t="${x[0]}" aria-selected="${tab===x[0]}">${ic(x[3],22)}<span>${x[1]}</span>${x[2]?`<i>${x[2]}</i>`:''}</button>`).join('');
 nav.hidden=false;if(h!==navH){navH=h;nav.innerHTML=h}
 const lh='<span>Ko‘rinish</span>'+[['a','Panel'],['c','Doska']].map(x=>`<button data-a="look" data-l="${x[0]}" aria-pressed="${look===x[0]}">${x[1]}</button>`).join('');if(lh!==lookH){lookH=lh;$('#look').innerHTML=lh}
 const sb=$('#snd'),t=snd?(blocked?'Ovozni yoqish uchun bosing':'Ovoz yoqilgan'):'Ovoz o‘chirilgan',sh=`${ic('volume')}<span class="lg">${t}</span><span class="sh">Ovoz</span><i class="dot ${snd&&!blocked?'on':'off'}"></i>`;
 sb.hidden=!AC;sb.setAttribute('aria-pressed',snd?'true':'false');sb.setAttribute('aria-label',t);if(sh!==sndH){sndH=sh;sb.innerHTML=sh}}
const title=t=>`<h1 class="pt">${t}</h1>`;
const filters=(a,cur,act)=>`<div class="flt" role="group">${a.map(x=>`<button data-a="${act}" data-f="${x[0]}" aria-pressed="${cur===x[0]}">${x[1]} <i>${x[2]}</i></button>`).join('')}</div>`;
/* the barcode of a piece as it stands on the shop's own price tag (BILLZ), printed with the order: the seller scans it
   into BILLZ. Code 128, drawn as lines, so every printer prints it sharp. The numbers come from the server (om_billz). */
const C128='212222222122222221121223121322131222122213122312132212221213221312231212112232122132122231113222123122123221223211221132221231213212223112312131311222321122321221312212322112322211212123212321232121111323131123131321112313132113132311211313231113231311112133112331132131113123113321133121313121211331231131213113213311213131311123311321331121312113312311332111314111221411431111111224111422121124121421141122141221112214112412122114122411142112142211241211221114413111241112134111111242121142121241114212124112124211411212421112421211212141214121412121111143111341131141114113114311411113411311113141114131311141411131211412211214211232'.match(/\d{6}/g);
function bars(t){t=String(t||'');if(!/^[ -~]{3,24}$/.test(t))return '';const L=t.length,v=/^\d{4,}$/.test(t)?[105].concat(t.match(/\d\d/g).map(Number),L%2?[100,t.charCodeAt(L-1)-32]:[]):[104].concat(Array.from(t).map(c=>c.charCodeAt(0)-32));v.push(v.reduce((a,x,i)=>a+x*(i||1),0)%103);
 let x=0,d='';Array.from(v.map(i=>C128[i]).join('')+'2331112').forEach((w,i)=>{if(i%2<1)d+=`M${x} 0h${w}v10h-${w}z`;x+=+w});
 return `<p class="bcd" aria-hidden="true"><svg viewBox="0 0 ${x} 10" preserveAspectRatio="none"><path d="${d}"/></svg><span>${esc(t)}</span></p>`}
/* the exact size first, then the one code of a model that has no sizes in BILLZ. null = the list is not loaded yet */
function billz(it){if(!D.codes)return null;const a=D.codes.filter(r=>r.pid===it.pid&&r.color===(it.cv||'')),z=r=>r.size===String(it.s);return {r:a.find(z)||a.find(r=>!r.size)||null,any:a.length>0}}
function billzHtml(it){const b=billz(it);if(!b||!P[it.pid])return '';const r=b.r;
 if(!r)return `<p class="bz no">${ic('alert',16)}<span>${b.any?sizeUnknown(it)?'BILLZ kodi: avval o‘lchamni aniqlang':'BILLZ’da '+esc(it.s)+' o‘lchami yo‘q':'BILLZ’da topilmadi'}</span></p>`;
 return `<div class="bz"><p>BILLZ: <b>${esc(r.article)}</b><span class="bz-n"> · ${esc(r.barcode)}</span>${r.sure?'':'<em>Yorliq bilan solishtiring</em>'}</p>${bars(r.barcode)}</div>`}
const search=(id,val,ph)=>`<input class="srch" id="${id}" type="search" value="${esc(val)}" placeholder="${ph}" aria-label="Qidirish" autocomplete="off">`;
const empty=(h,t)=>`<div class="empty"><b>${h}</b>${t||''}</div>`;

/* ---------- Orders: list + one order in detail ---------- */
function orderList(){const q=S.q.trim().toLowerCase(),qd=digits(q);
 return (D.orders||[]).slice().sort((a,b)=>new Date(b.created_at)-new Date(a.created_at)).filter(o=>S.f==='all'||GROUP[S.f].includes(o.status))
  .filter(o=>!q||String(o.ref||'').toLowerCase().includes(q)||String(o.name||'').toLowerCase().includes(q)||(qd.length>2&&digits(o.phone).includes(qd)))}
function current(list){const o=S.open&&(D.orders||[]).find(x=>x.id===S.open);if(!wide())return o||null;return o&&list.includes(o)?o:list[0]||null}
function row(o,cur){const its=o.items||[],on=cur&&cur.id===o.id;
 return `<button class="or${on?' on':''}${fresh[o.id]?' fresh':''}${unseen[o.id]?' unseen':''}" data-a="open" data-id="${esc(o.id)}"${on?' aria-current="true"':''}>
  <span class="or-a"><span class="or-1"><b>${esc(o.ref)}</b><span>${esc(o.total)}</span></span>
  <span class="or-2">${pill(o)}<span class="or-n"><b>${esc(o.name)}</b>${waitHtml(o)}</span><span class="or-h">${esc(timeOf(o))}</span></span></span>
  <span class="or-th">${its.slice(0,2).map(it=>`<i>${thumb(it.pid,it.cv)}</i>`).join('')}${its.length>2?`<em>+${its.length-2}</em>`:''}</span></button>`}
/* a card on the board: the same face, plus one button that does the next step */
function bcard(o,cur){const nx=nextOf(o),on=cur&&cur.id===o.id;
 return `<article class="bc${on?' on':''}">${row(o,cur)}${nx?`<button class="bn" data-a="st" data-id="${esc(o.id)}" data-s="${nx[1]}">${o.status==='new'?'Tasdiqlash':esc(stName({status:nx[1],method:o.method}))}${ic('arrow',16)}</button>`:''}</article>`}
function steps(o){if(o.status==='cancelled')return '';const a=o.method==='pickup'?['new','called','packed','delivered']:['new','called','packed','shipped','delivered'],at=a.indexOf(o.status==='accepted'?'called':o.status);
 return `<ol class="steps">${a.map((s,i)=>`<li class="${i<at?'was':i===at?'now':''}"${i===at?' aria-current="step"':''}>${esc(stName({status:s,method:o.method}))}</li>`).join('')}</ol>`}
/* what the shop's Telegram bot would say about this order */
function botText(o){const a=['Yangi buyurtma '+o.ref,''];(o.items||[]).forEach((it,i)=>a.push((i+1)+'. '+(it.n||'')+[it.m,it.c,it.s===ONE?'':it.s].filter(Boolean).map(x=>', '+x).join('')+(it.q>1?' × '+it.q:'')+' — '+(it.p||'')));
 a.push('','Jami: '+o.total,'Mijoz: '+o.name+', '+o.phone,o.method==='pickup'?'Do‘kondan olib ketadi':'Yetkazib berish: '+(o.address||'manzil ko‘rsatilmagan'));if(o.comment)a.push('Izoh: '+o.comment);return a.join('\n')}
function item(it){const p=P[it.pid],v=it.cv||'',un=sizeUnknown(it),bits=[it.m,it.c].filter(Boolean).join(', ');let st='';
 if(p&&un)st=`<span class="it-st">Omborda: ${p.sizes.map(String).map(s=>{const q=qty(p.id,v,s);return q==null?'':`<span class="${q>0?'':'no'}">${esc(s)} · ${q}</span>`}).join('')}</span>`;
 else if(p){const q=qty(p.id,v,hasSizes(p)?String(it.s):ONE);if(q!=null)st=`<span class="it-st">${q>0?'Omborda qoldi: '+q+' dona':'<b>Omborda tugagan</b>'}</span>`}
 const link=p&&vOrder(p).includes(v)?`./#/p/${encodeURIComponent(p.id)}/${encodeURIComponent(v)}`:p?`./#/p/${encodeURIComponent(p.id)}`:'';
 return `<li class="it"><span class="it-ph">${thumb(it.pid,v)}</span><div class="it-t"><p class="it-1"><b>${bn(it.pid)}${esc(it.n||pName(it.pid))}</b><span>${it.q>1?esc(it.q)+' × ':''}${esc(it.p)}</span></p>
  <p class="it-2">${swatch(it.pid,v)}${esc(bits)}${bits&&hasSizes(p)?' · ':''}${hasSizes(p)?(un?'<b class="flag">O‘lcham aniqlanmagan</b>':'O‘lcham: <b>'+esc(it.s)+'</b>'):''}</p>${st}${billzHtml(it)}
  ${link?`<a class="lnk" href="${link}" target="_blank" rel="noopener">Saytda ko‘rish</a>`:''}</div></li>`}
function detail(o){const its=o.items||[],nx=nextOf(o),reg=regOf(o),tg=tgPhone(o.phone),n=its.reduce((a,it)=>a+(+it.q||1),0);
 const others=(D.orders||[]).filter(x=>x.id!==o.id&&sameWho(x,o)).sort((a,b)=>new Date(b.created_at)-new Date(a.created_at)).slice(0,5);
 const names=a=>[...new Set(a.map(it=>String(it.n||pName(it.pid))))].join(', ');
 const unk=its.filter(sizeUnknown),ask=its.filter(it=>{const p=P[it.pid];return p&&!/\d/.test(String(it.p||''))});
 const sure=S.sure===o.id;
 const nxb=nx?`data-a="st" data-id="${esc(o.id)}" data-s="${nx[1]}">${nx[0]}</button>`:'';
 const ini=String(o.name||'').trim().split(/\s+/).slice(0,2).map(w=>Array.from(w)[0]||'').join('').toUpperCase();
 return `<article class="od">
  <div class="od-main">
  <button class="backl" data-a="back">‹ Buyurtmalar</button>
  <header class="od-h"><div class="od-top"><div><p class="lab">Buyurtma</p><h2 class="od-ref">${esc(o.ref)}</h2></div><p class="od-st">${pill(o)}${waitHtml(o)}</p></div>
   <p class="od-meta">${esc(fullTime(o.created_at))} · Mijoz tili: ${o.lang==='ru'?'ruscha':'o‘zbekcha'}</p>${steps(o)}
   <div class="acts">${nx?`<button class="btn nx" ${nxb}`:''}
    ${o.status!=='cancelled'&&o.status!=='delivered'?`<button class="btn ghost" data-a="st" data-id="${esc(o.id)}" data-s="cancelled">${sure?'Aniqmi? Yana bosing':'Bekor qilish'}</button>`:''}
    ${o.status==='cancelled'?`<button class="btn ghost" data-a="st" data-id="${esc(o.id)}" data-s="new">Qayta ochish</button>`:''}
    <button class="btn ghost pr" data-a="print">${ic('printer')}Chop etish</button></div></header>
  <section class="od-s s-its"><h3>Buyurtma tarkibi</h3><ul class="its${its.length>2?' two':''}">${its.map(item).join('')}</ul><p class="sum"><span>Jami · ${n} ta</span><b>${esc(o.total)}</b></p></section>
  </div>
  <aside class="od-side">
  ${o.status==='new'?`<section class="od-s call"><h3>Qo‘ng‘iroqda aniqlang</h3><ul>${unk.length?`<li>${ic('check',18)}<span>O‘lcham: <b>${esc(names(unk))}</b></span></li>`:''}${ask.length?`<li>${ic('check',18)}<span>Aniq narx: <b>${esc(names(ask))}</b></span></li>`:''}<li>${ic('check',18)}<span>${o.method==='pickup'?'To‘lov':'Manzil va to‘lov'}</span></li></ul></section>`:''}
  <section class="od-s s-who"><h3>Mijoz</h3><div class="who-r"><span class="av" aria-hidden="true">${esc(ini)}</span><div><p class="who">${esc(o.name)}</p>${reg?`<span class="reg">${esc(reg)}</span>`:''}</div></div>
   <p><a class="tel" href="${esc(telHref(o.phone))}">${esc(o.phone)}</a></p>
   <p class="row">${tg?`<a class="lb tg" href="${esc(tg)}" target="_blank" rel="noopener">${ic('send',18)}Telegram</a>`:''}<button class="lb" data-a="copy" data-k="phone" data-id="${esc(o.id)}">${ic('copy',18)}Raqamni nusxalash</button></p>
   ${others.length?`<h4>Boshqa buyurtmalari</h4><ul class="hist">${others.map(x=>`<li><button data-a="open" data-id="${esc(x.id)}" data-all="1"><b>${esc(x.ref)}</b>${pill(x)}<span>${esc(x.total)}</span></button></li>`).join('')}</ul>`:''}</section>
  <section class="od-s s-del"><h3>${o.method==='pickup'?'Olib ketish':'Yetkazib berish'}</h3>
   ${o.method==='pickup'?`<p class="addr">${ic('pin')}<span>Do‘kondan olib ketadi</span></p>`:`<p class="addr">${ic('pin')}<span>${o.address?esc(o.address):'Manzil ko‘rsatilmagan'}</span></p>${o.address?`<p class="row"><button class="lnk" data-a="copy" data-k="addr" data-id="${esc(o.id)}">${ic('copy',18)}Manzilni nusxalash</button></p>`:''}`}
   ${o.comment?`<h4>Izoh</h4><p class="cmt">${esc(o.comment)}</p>`:''}</section>
  <section class="od-s tgm"><h3>Telegram xabari</h3><pre>${esc(botText(o))}</pre><p class="row"><button class="lnk" data-a="copy" data-k="msg" data-id="${esc(o.id)}">${ic('copy',18)}Xabarni nusxalash</button></p></section>
  </aside>
  <div class="mbar"><a class="btn ghost" href="${esc(telHref(o.phone))}">Qo‘ng‘iroq qilish</a>${nx?`<button class="btn" ${nxb}`:''}</div></article>`}
const cnt=k=>(D.orders||[]).filter(o=>GROUP[k].includes(o.status)).length;
function kpis(){const os=(D.orders||[]).filter(o=>o.status!=='cancelled'&&isToday(o.created_at)),sum=os.reduce((a,o)=>a+sumOf(o),0),outN=(D.stock||[]).filter(r=>r.qty<=0).length;
 return `<div class="kp4">${[['bag','Yangi buyurtma',cnt('new'),'new',''],['clock','Jarayonda',cnt('prog'),'called',''],['cash','Bugungi savdo',num(sum),'delivered','so‘m'],['alert','Tugagan o‘lcham',outN,'packed','']].map(x=>`<div class="kp ${x[3]}"><span class="kp-i">${ic(x[0],26)}</span><div><p>${x[1]}</p><p class="kp-v"><b>${x[2]}</b>${x[4]?` <small>${x[4]}</small>`:''}</p></div></div>`).join('')}</div>`}
function ordersBar(){const has=D.orders&&D.orders.length;
 return `<div class="tb">${title('Buyurtmalar')}${has&&board()?`<button class="cx" data-a="canc" aria-pressed="${S.canc}">Bekor qilingan <i>${cnt('canc')}</i></button>`:''}${has?search('q',S.q,'Raqam, ism yoki telefon'):''}</div>${has&&look==='a'?kpis():''}`}
const KEYS=b=>`<p class="keys"><span>${b?'<kbd>←</kbd><kbd>→</kbd>':''}<kbd>↑</kbd><kbd>↓</kbd> buyurtma</span><span><kbd>Enter</kbd> keyingi qadam</span><span><kbd>/</kbd> qidirish</span><span><kbd>P</kbd> chop etish</span><span><kbd>N</kbd> yangi buyurtma</span><span><kbd>Z</kbd> qaytarish</span></p>`;
function ordersBody(){const all=D.orders||[];
 if(!all.length)return empty('Hozircha buyurtma yo‘q','Mijoz saytda «Buyurtmani yuborish»ni bosishi bilan buyurtma shu yerda paydo bo‘ladi.');
 if(board())return boardBody();
 /* on the big screen the open order is pinned: a new order arriving must not replace the one being read */
 const list=orderList(),cur=current(list);if(wide()&&cur)S.open=cur.id;shown=cur?cur.id:null;
 return `<div class="og"><section class="qc">${filters([['all','Hammasi',all.length],['new','Yangi',cnt('new')],['prog','Jarayonda',cnt('prog')],['done','Yakunlangan',cnt('done')],['canc','Bekor qilingan',cnt('canc')]],S.f,'f')}<div class="ol" id="ol">${list.length?list.map(o=>row(o,wide()?cur:null)).join(''):'<p class="none">Hech narsa topilmadi</p>'}</div>${KEYS(0)}</section><div class="od-w">${cur?detail(cur):''}</div></div>`}
/* the board: one column per step. Cancelled orders have a column only when asked for */
const BCOL=['new','called','packed','shipped','delivered'],colOf=o=>o.status==='accepted'?'called':o.status;
function boardCols(){const q=S.q.trim().toLowerCase(),qd=digits(q);
 const list=(D.orders||[]).slice().sort((a,b)=>new Date(b.created_at)-new Date(a.created_at)).filter(o=>!q||String(o.ref||'').toLowerCase().includes(q)||String(o.name||'').toLowerCase().includes(q)||(qd.length>2&&digits(o.phone).includes(qd)));
 return BCOL.concat(S.canc?['cancelled']:[]).map(st=>({st,list:list.filter(o=>colOf(o)===st)}))}
function boardBody(){const cols=boardCols(),flat=[].concat.apply([],cols.map(c=>c.list)),cur=(S.open&&flat.find(o=>o.id===S.open))||flat[0]||null;if(cur)S.open=cur.id;shown=cur?cur.id:null;
 return `<div class="bd"><div class="cols" id="cols">${cols.map(c=>`<section class="col" data-st="${c.st}"><h2 class="ch ${c.st}">${ST[c.st]}<i>${c.list.length}</i></h2><div class="cl">${c.list.map(o=>bcard(o,cur)).join('')}</div></section>`).join('')}</div><aside class="od-w dr">${cur?detail(cur):'<p class="none">Hech narsa topilmadi</p>'}</aside>${KEYS(1)}</div>`}

/* ---------- Stock: stands in for the CRM ---------- */
function stockBar(){const st=D.stock||[];return `<div class="tb">${title('Qoldiq')}${search('sq',S.sq,'Mahsulot nomi')}</div>
 <p class="banner">Qoldiqni o‘zgartirsangiz, mijoz ilovasida bir necha soniyada yangilanadi.</p>
 ${filters([['all','Hammasi',st.length],['out','Tugagan',st.filter(r=>r.qty<=0).length],['low','Kam qolgan',st.filter(r=>r.qty>0&&r.qty<=2).length]],S.sf,'sf')}`}
const PO_OPEN={};document.addEventListener('toggle',e=>{const d=e.target;if(d&&d.matches&&d.matches('details.prod'))PO_OPEN[d.dataset.pid]=d.open},true);
function stockBody(){if(!D.stock)return empty('Yuklanmoqda…');if(wide())return stockTable();const by={},q=S.sq.trim().toLowerCase(),hit=r=>S.sf==='all'||(S.sf==='out'?r.qty<=0:r.qty>0&&r.qty<=2);
 D.stock.forEach(r=>{((by[r.pid]=by[r.pid]||{})[r.color]=by[r.pid][r.color]||[]).push(r)});
 const h=PO.concat(Object.keys(by).filter(k=>!PO.includes(k))).filter(pid=>by[pid]&&(!q||hasQ(pid,q))).map(pid=>{
  const p=P[pid],vs=(p?vOrder(p).filter(v=>by[pid][v]):[]).concat(Object.keys(by[pid]).filter(v=>!p||!vOrder(p).includes(v))).filter(v=>by[pid][v].some(hit));if(!vs.length)return '';
  const all=[].concat(...vs.map(v=>by[pid][v])),nOut=all.filter(r=>r.qty<=0&&r.qty!==null&&r.qty>-1).length,op=q||S.sf!=='all'||PO_OPEN[pid];
  return `<details class="prod" data-pid="${esc(pid)}"${op?' open':''}><summary><h2>${bn(pid)}${esc(pName(pid))}</h2><span class="pc">${vs.length} rang${nOut?` · <b>${nOut} tugagan</b>`:''}</span></summary>${vs.map(v=>`<div class="vrow"><span class="it-ph">${thumb(pid,v)}</span><div><p class="vn">${swatch(pid,v)}${esc(vName(v,pid))}</p><div class="sizes">${by[pid][v].slice().sort((a,b)=>SZ.indexOf(a.size)-SZ.indexOf(b.size)).map(r=>{const n=waitingFor(pid,v,r.size),lab=esc(pName(pid)+', '+vName(v,pid)+', '+r.size),d=`data-a="qty" data-pid="${esc(pid)}" data-v="${esc(v)}" data-z="${esc(r.size)}"`;
   return `<div class="sz${r.qty<=0?' out':r.qty<=2?' low':''}"><span class="l">${esc(r.size)}</span><button ${d} data-d="-1" aria-label="${lab}: bittaga kamaytirish"${r.qty>0?'':' disabled'}>−</button><span class="q">${r.qty>=0?r.qty:"–"}</span><button ${d} data-d="1" aria-label="${lab}: bittaga ko‘paytirish">+</button>${n?`<span class="w">${n} kishi kutmoqda</span>`:''}</div>`}).join('')}</div></div></div>`).join('')}</details>`}).join('');
 return h||'<p class="none">Hech narsa topilmadi</p>'}

/* the big screen: one table. Rows are pieces and colours, columns are sizes; each group of sizes has its own heading row */
const srow=d=>(D.stock||[]).find(r=>r.pid===d.pid&&r.color===d.v&&r.size===d.z);
const cls=r=>'c'+(r.qty<=0?' out':r.qty<=2?' low':'');
function cell(pid,v,z,r,ci){if(!r)return `<td class="c na" data-ci="${ci}"></td>`;
 const n=waitingFor(pid,v,z),lab=esc(pName(pid)+', '+vName(v,pid)+(z===ONE?'':', '+z)),d=`data-pid="${esc(pid)}" data-v="${esc(v)}" data-z="${esc(z)}"`;
 return `<td class="${cls(r)}" data-ci="${ci}"><span class="cw"><button class="cm" tabindex="-1" data-a="qty" ${d} data-d="-1" aria-label="${lab}: bittaga kamaytirish"${r.qty>0?'':' disabled'}>−</button><input class="cq" ${d} value="${qn(r)}" inputmode="numeric" maxlength="3" autocomplete="off" aria-label="${lab}: soni"><button class="cp" tabindex="-1" data-a="qty" ${d} data-d="1" aria-label="${lab}: bittaga ko‘paytirish">+</button></span>${n?`<small class="w">${n} kishi kutmoqda</small>`:''}</td>`}
function stockTable(){const by={},q=S.sq.trim().toLowerCase(),hit=r=>S.sf==='all'||(S.sf==='out'?r.qty<=0:r.qty>0&&r.qty<=2);
 D.stock.forEach(r=>{((by[r.pid]=by[r.pid]||{})[r.color]=by[r.pid][r.color]||{})[r.size]=r});
 const G=[],grp=(id,title,cols)=>{let g=G.find(x=>x.id===id);if(!g){g={id,title,cols:cols.slice(),prods:[]};G.push(g)}return g};
 SG.forEach(g=>grp(g.id,g.uz,g.list));
 PO.concat(Object.keys(by).filter(k=>!PO.includes(k))).forEach(pid=>{if(!by[pid])return;const p=P[pid];
  if(q&&!hasQ(pid,q))return;
  const vs=(p?vOrder(p).filter(v=>by[pid][v]):[]).concat(Object.keys(by[pid]).filter(v=>!p||!vOrder(p).includes(v))).filter(v=>Object.values(by[pid][v]).some(hit));if(!vs.length)return;
  let g;if(!p){g=grp('?','Katalogda yo‘q',[]);vs.forEach(v=>Object.keys(by[pid][v]).forEach(z=>{if(!g.cols.includes(z))g.cols.push(z)}))}
  else if(!hasSizes(p))g=grp('one',ONE_T,[ONE]);
  else{const k=p.sizes.map(String),sg=SG.find(x=>k.every(z=>x.list.includes(z)));g=sg?grp(sg.id,sg.uz,sg.list):grp('x'+k.join('|'),'Boshqa o‘lchamlar',k)}
  g.prods.push({pid,vs})});
 const live=G.filter(g=>g.prods.length);if(!live.length)return '<p class="none">Hech narsa topilmadi</p>';
 const n=Math.max.apply(null,live.map(g=>g.cols.length));
 return `<p class="tip">Katakka son yozing yoki <kbd>+</kbd> <kbd>−</kbd> ni bosing. <kbd>↑</kbd> <kbd>↓</kbd> <kbd>←</kbd> <kbd>→</kbd> kataklar orasida yuradi, <kbd>Enter</kbd> saqlab pastga tushadi.</p>
 <table class="stk"><colgroup><col class="k1"><col class="k2">${'<col>'.repeat(n)}</colgroup>${live.map(g=>`<tbody><tr class="gh"><th colspan="2" scope="colgroup">${esc(g.title)}</th>${g.cols.map(c=>`<th class="sc" scope="col">${g.id==='one'?'Soni':esc(c)}</th>`).join('')}${'<th></th>'.repeat(n-g.cols.length)}</tr>${g.prods.map(pr=>pr.vs.map((v,i)=>`<tr class="v${i===pr.vs.length-1?' last':''}">${i?'':`<th class="pn" scope="rowgroup" rowspan="${pr.vs.length}">${bn(pr.pid)}${esc(pName(pr.pid))}</th>`}<th class="vn" scope="row"><span class="vw"><span class="it-ph">${thumb(pr.pid,v)}</span>${swatch(pr.pid,v)}<span>${esc(vName(v,pr.pid))}</span></span></th>${g.cols.map((z,ci)=>cell(pr.pid,v,z,by[pr.pid][v][z],ci)).join('')}${'<td></td>'.repeat(n-g.cols.length)}</tr>`).join('')).join('')}</tbody>`).join('')}</table>`}
function patchStock(){const ae=document.activeElement,st=D.stock||[];
 $$('input.cq',app).forEach(i=>{const r=srow(i.dataset);if(!r)return;const td=i.closest('td');td.className=cls(r);if(!(i===ae&&i.dataset.dirty))i.value=qn(r);$('.cm',td).disabled=!(r.qty>0);
  const n=waitingFor(r.pid,r.color,r.size);let w=$('.w',td);if(n){if(!w){w=document.createElement('small');w.className='w';td.appendChild(w)}w.textContent=n+' kishi kutmoqda'}else if(w)w.remove()});
 const c={all:st.length,out:st.filter(r=>r.qty<=0).length,low:st.filter(r=>r.qty>0&&r.qty<=2).length};$$('.flt [data-a=sf]').forEach(b=>{const i=$('i',b);if(i)i.textContent=c[b.dataset.f]})}
function commitCell(el){const r=srow(el.dataset);if(!r)return;const t=el.value.trim();delete el.dataset.dirty;if(!/^\d{1,3}$/.test(t)){el.value=qn(r);return}if(+t!==r.qty)setQty(r,+t);else el.value=qn(r)}
function neighbour(el,dr,dc){const td=el.closest('td'),tr=td.parentNode;
 if(dc){let t=td;while((t=dc>0?t.nextElementSibling:t.previousElementSibling)){const i=$('input.cq',t);if(i)return i}return null}
 const rows=$$('tr.v',tr.closest('table'));let i=rows.indexOf(tr);while((i+=dr)>=0&&i<rows.length){const n=$(`td[data-ci="${td.dataset.ci}"] input.cq`,rows[i]);if(n)return n}return null}
function cellKey(e,el){const k=e.key,c=e.code;
 if(k==='Escape'){e.preventDefault();const r=srow(el.dataset);if(el.dataset.dirty&&r){el.value=qn(r);delete el.dataset.dirty;el.select()}else el.blur();return}
 if(e.ctrlKey||e.metaKey||e.altKey)return;
 const plus=k==='+'||c==='NumpadAdd'||c==='Equal',minus=k==='-'||c==='NumpadSubtract'||c==='Minus';
 if(plus||minus){e.preventDefault();const r=srow(el.dataset);if(!r)return;const t=el.value.trim(),b=/^\d{1,3}$/.test(t)?+t:(r.qty||0);delete el.dataset.dirty;setQty(r,b+(plus?1:-1));el.value=qn(r);el.select();return}
 const dir={ArrowLeft:[0,-1],ArrowRight:[0,1],ArrowUp:[-1,0],ArrowDown:[1,0],Enter:[1,0]}[k];
 if(dir){e.preventDefault();commitCell(el);const n=neighbour(el,dir[0],dir[1]);if(n)n.focus();else el.select();return}
 /* the first digit typed replaces the old number, wherever the cursor is; letters never get in */
 if(k.length===1){if(!/\d/.test(k))e.preventDefault();else if(!el.dataset.dirty)el.select()}}

/* ---------- Waiting list: "Kelganda xabar bering" ---------- */
function waitBody(){const list=D.notify||[];
 if(!list.length)return empty('Hech kim kutmayapti','Mijoz tugagan o‘lchamda «Kelganda xabar berish»ni bossa, shu yerda chiqadi.');
 return `<div class="wl">${list.slice().sort((a,b)=>(a.status==='told')-(b.status==='told')||new Date(b.created_at)-new Date(a.created_at)).map(n=>{const q=qty(n.pid,n.color,n.size),ready=n.status==='waiting'&&q>0,tgc=/^@/.test(String(n.contact));
  return `<div class="wt${ready?' ready':''}${n.status==='told'?' told':''}"><span class="it-ph">${thumb(n.pid,n.color)}</span><div><p class="it-1"><b>${esc(pName(n.pid))}</b><span>${esc(timeOf(n))}</span></p>
   <p class="it-2">${swatch(n.pid,n.color)}${esc([vName(n.color,n.pid),n.size===ONE?'':n.size].filter(Boolean).join(' · '))}</p>
   <p>${esc(n.name||'Mijoz')}, <a class="tel" href="${esc(contactHref(n.contact))}"${tgc?' target="_blank" rel="noopener"':''}>${esc(n.contact)}</a></p>
   <p class="ok">${n.status==='told'?'Xabar berilgan':ready?'<b>Hozir bor: '+q+' dona. Mijozga xabar bering</b>':'Hali tugagan'}</p>
   ${n.status==='waiting'?`<button class="btn sm${ready?'':' ghost'}" data-a="told" data-id="${esc(n.id)}">Xabar berildi</button>`:''}</div></div>`}).join('')}</div>`}

/* ---------- Prices: the sale and its switch. The original prices live in store.js; the switch only says which ones the shop shows ---------- */
const SALE=STORE.sale||null,saleP=p=>SALE?(SALE.pid&&SALE.pid[p.id])||(SALE.by&&SALE.by[p.cat])||0:0;
const fullP=(p,v)=>p.ask&&p.ask.includes(v)?0:(p.pc&&p.pc[v])||p.price||0;
const som=n=>n?num(n)+' so‘m':'<i class="nop">aniq emas</i>';
function pricesBody(){if(!SALE)return empty('Chegirma sozlanmagan');const on=D.sale,cats=STORE.cats||[],q=[];
 const by={};cats.forEach(c=>{const s=SALE.by&&SALE.by[c.id];if(s)(by[s]=by[s]||[]).push(uq(c.uz).toLowerCase())});
 const card=on==null?`<section class="sale"><div><h2>Chegirma</h2><p>Yuklanmoqda…</p></div></section>`:`<section class="sale${on?' on':''}"><div><h2>${on?'Chegirma yoqilgan':'Chegirma o‘chirilgan'}</h2><p>${on?Object.keys(by).sort((a,b)=>b-a).map(s=>`<b>${num(+s)} so‘m</b>: ${esc(by[s].join(', '))}`).join('<br>')+'<br>Eski narx yonida chizib ko‘rsatiladi.':'Do‘konda asl narxlar ko‘rinyapti.'}</p></div>
  <button class="btn${on?' ghost':''}" data-a="sale">${S.sureS?'Aniqmi? Yana bosing':on?'Chegirmani tugatish':'Chegirmani yoqish'}</button></section>`;
 return card+`<table class="prc"><thead><tr><th>Mahsulot</th><th>Asl narxi</th><th>Chegirma narxi</th><th>Hozir do‘konda</th></tr></thead>${cats.map(c=>{const a=(STORE.products||[]).filter(p=>p.cat===c.id);return a.length?`<tbody><tr class="gh"><th colspan="4">${esc(uq(c.uz))}</th></tr>${a.map(p=>{const vs=vOrder(p),g=[];
  vs.forEach(v=>{const f=fullP(p,v),x=g.find(y=>y.f===f);if(x)x.v.push(v);else g.push({f,v:[v]})});
  return g.map(x=>{const s=saleP(p),low=s&&(!x.f||s<x.f)?s:0,now=on&&low?low:x.f;return `<tr><td><span class="vw"><span class="it-ph">${thumb(p.id,x.v[0])}</span><span>${bn(p.id)}<b>${esc(pName(p.id))}</b>${g.length>1?`<small>${esc(x.v.map(v=>vName(v,p.id)).join(', '))}</small>`:''}</span></span></td><td>${som(x.f)}</td><td>${low?som(low):'chegirmasiz'}</td><td><b>${now?som(now):'Narxi so‘raladi'}</b></td></tr>`}).join('')}).join('')}</tbody>`:''}).join('')}</table>`}

/* ---------- Reviews: what customers wrote after delivery; the shop decides which ones the shop page shows ---------- */
IC.star='<path d="M12 3.6l2.6 5.3 5.8.8-4.2 4.1 1 5.8L12 16.9l-5.2 2.7 1-5.8-4.2-4.1 5.8-.8z"/>';
const rvPic=n=>/^[\w-]+\/[\w-]+\.jpg$/.test(n)?SV.u+'/storage/v1/object/public/om-reviews/'+n:'';
function loadRv(){const k=code;if(!k)return;rpc('owner_reviews',{p_key:k}).then(r=>{if(code!==k||!Array.isArray(r))return;const j=JSON.stringify(r);if(j===last.rv)return;last.rv=j;D.reviews=r;if(D.orders)draw(tab!=='rv')}).catch(()=>{})}
setInterval(()=>{if(code&&!document.hidden)loadRv()},20000);
function rvBody(){const list=D.reviews||[];
 if(!list.length)return empty('Hali sharh yo‘q','Buyurtma yetkazilgach, mijoz ilovada baho, fikr va rasm yuboradi. Ular shu yerda chiqadi.');
 return `<div class="wl">${list.map(r=>{const ph=(r.photos||[]).map(rvPic).filter(Boolean),pid=(r.pids||[])[0];
  return `<div class="wt rvw${r.status==='new'?' ready':''}"><span class="it-ph">${pid?thumb(pid,''):''}</span><div><p class="it-1"><b>${esc(r.name||'Mijoz')}</b><span>${esc(r.ref)} · ${esc(timeOf(r))}</span></p>
   <p class="rv-s" aria-label="${r.stars} / 5">${[1,2,3,4,5].map(i=>`<i${i<=r.stars?' class="on"':''}>${ic('star',20)}</i>`).join('')}</p>
   <p class="it-2">${esc((r.pids||[]).map(pName).join(', '))}</p>${r.body?`<p class="rv-b">${esc(r.body)}</p>`:''}
   ${ph.length?`<p class="rv-p">${ph.map(u=>`<a href="${esc(u)}" target="_blank" rel="noopener"><img src="${esc(u)}" alt="Mijoz rasmi" loading="lazy"></a>`).join('')}</p>`:''}
   <p class="ok">${r.status==='shown'?'<b>Saytda ko‘rinmoqda</b>':r.status==='hidden'?'Yashirilgan':'Yangi: saytda hali ko‘rinmaydi'}</p>
   ${r.status==='shown'?`<button class="btn ghost" data-a="rvset" data-id="${esc(r.id)}" data-s="hidden">Yashirish</button>`:`<button class="btn" data-a="rvset" data-id="${esc(r.id)}" data-s="shown">Saytda ko‘rsatish</button>${r.status==='new'?` <button class="btn ghost" data-a="rvset" data-id="${esc(r.id)}" data-s="hidden">Yashirish</button>`:''}`}</div></div>`}).join('')}</div>`}

/* ---------- Today ---------- */
function todayBody(){const all=D.orders||[],live=all.filter(o=>o.status!=='cancelled'),os=live.filter(o=>isToday(o.created_at)),sum=os.reduce((a,o)=>a+sumOf(o),0),outN=(D.stock||[]).filter(r=>r.qty<=0).length;
 const kp=[[os.length,'bugungi buyurtma'],[num(sum),'so‘m, bugungi savdo'],[os.length?num(sum/os.length):'0','so‘m, o‘rtacha buyurtma'],[outN,'o‘lcham tugagan'],[waiting().length,'mijoz kutmoqda']];
 const tod=all.filter(o=>isToday(o.created_at)),byS=['new','called','packed','shipped','delivered','cancelled'].map(s=>[ST[s],tod.filter(o=>(o.status==='accepted'?'called':o.status)===s).length]);
 const WD=['Yak','Dush','Sesh','Chor','Pay','Jum','Shan'],days=[];for(let i=6;i>=0;i--){const d=new Date();d.setHours(0,0,0,0);d.setDate(d.getDate()-i);const a=live.filter(o=>new Date(o.created_at).toDateString()===d.toDateString());days.push({d,n:a.length,s:a.reduce((x,o)=>x+sumOf(o),0)})}
 const mx=Math.max(1,...days.map(x=>x.s)),cnt={};os.forEach(o=>(o.items||[]).forEach(it=>{const k=it.pid+'|'+(it.cv||'');cnt[k]=cnt[k]||{pid:it.pid,v:it.cv||'',n:it.n,q:0};cnt[k].q+=(+it.q||1)}));
 const top=Object.values(cnt).sort((a,b)=>b.q-a.q).slice(0,5),shop=new URL('../',location.href).href;
 return `<div class="kpis">${kp.map(x=>`<div class="kpi"><b>${x[0]}</b><span>${x[1]}</span></div>`).join('')}</div>
 <div class="blks"><section class="blk"><h2>Bugun holat bo‘yicha</h2><ul class="sts">${byS.map(x=>`<li><span>${x[0]}</span><b>${x[1]}</b></li>`).join('')}</ul></section>
 <section class="blk"><h2>Oxirgi 7 kun</h2><ul class="days">${days.map(x=>`<li><span>${WD[x.d.getDay()]}, ${ddmm(x.d)}</span><i><u style="width:${Math.round(x.s/mx*100)}%"></u></i><span>${x.n} ta</span><b>${num(x.s)} so‘m</b></li>`).join('')}</ul>${all.length>=60?'<p class="hint">Faqat oxirgi 60 ta buyurtma hisobga olingan.</p>':''}</section>
 <section class="blk"><h2>Eng ko‘p olinganlar</h2>${top.length?`<ul class="tops">${top.map(x=>`<li><span class="it-ph">${thumb(x.pid,x.v)}</span><span><b>${esc(x.n||pName(x.pid))}</b><small>${swatch(x.pid,x.v)}${esc(P[x.pid]?vName(x.v,x.pid):'')}</small></span><b>${x.q} ta</b></li>`).join('')}</ul>`:'<p>Bugun hali buyurtma yo‘q.</p>'}</section></div>

 <p class="note">Mijoz sayti: <a class="lnk" href="${esc(shop)}" target="_blank" rel="noopener">${esc(shop.replace(/^https?:\/\//,''))}</a></p>`}

/* ---------- draw and poll ---------- */
const bar=()=>tab==='orders'?ordersBar():tab==='stock'?stockBar():`<div class="tb">${title(tab==='wait'?'Kutayotganlar':tab==='rv'?'Sharhlar':tab==='prices'?'Narxlar':'Bugun')}</div>`;
const body=()=>tab==='orders'?ordersBody():tab==='stock'?stockBody():tab==='wait'?waitBody():tab==='rv'?rvBody():tab==='prices'?pricesBody():todayBody();
const foot=()=>'';
function keyOf(e){if(!e||!app.contains(e))return null;if(e.id)return '#'+CSS.escape(e.id);const d=e.dataset;if(!d.a)return null;
 return `[data-a="${d.a}"]`+['id','t','f','s','k','pid','v','z','d'].filter(k=>d[k]!=null).map(k=>`[data-${k}="${CSS.escape(d[k])}"]`).join('')}
const PANES=['#ol','.od-main','.od-side','.od-w','#cols'];
/* part: only the list is drawn again, so a search box being typed in is never replaced.
   Each pane keeps its scroll; the order panes go back to the top when another order is opened. */
function draw(part){const a=document.activeElement,k=keyOf(a),sc={},was=shown,cl=$$('.cl',app).map(e=>e.scrollTop),cx=$('#cols',app)?$('#cols',app).scrollLeft:0;PANES.forEach(x=>{const e=$(x,app);if(e)sc[x]=e.scrollTop});drawn=Date.now();dirty=false;chrome();
 document.body.className='t-'+tab+' l'+look;shown=null;
 if(part&&$('#rg'))$('#rg').innerHTML=body();else app.innerHTML=bar()+`<div id="rg">${body()}</div>`+foot();
 app.className=tab+(tab==='orders'&&S.open&&(D.orders||[]).some(o=>o.id===S.open)?' detail':'');
 PANES.forEach(x=>{if(sc[x]&&(x==='#ol'||x==='#cols'||shown===was)){const e=$(x,app);if(e)e.scrollTop=sc[x]}});
 const c2=$$('.cl',app);if(c2.length===cl.length)c2.forEach((e,i)=>{e.scrollTop=cl[i]});if(cx&&$('#cols',app))$('#cols',app).scrollLeft=cx;
 if(k&&!part){const e=$(k,app);if(e&&!e.disabled)e.focus({preventScroll:true})}}
function poll(force){if(busy&&!force)return;busy=true;clearTimeout(timer);const t0=Date.now();let soon=false;
 Promise.all([rpc('owner_orders',{p_key:code}),rpc('owner_stock',{p_key:code}),rpc('owner_notify',{p_key:code}),rpc('site',{}).catch(()=>null)]).then(r=>{
  /* this answer was asked for before the last change was saved: it is out of date, ask again */
  if(wr>0||t0<wAt){soon=true;return}
  ok=true;const jo=JSON.stringify(r[0]),js=JSON.stringify(r[1]),jn=JSON.stringify(r[2]),sl=r[3]&&typeof r[3].sale==='boolean'?r[3].sale:D.sale,ch=jo!==last.orders||js!==last.stock||jn!==last.notify||sl!==D.sale;
  fresh={};let came=0;if(known)(r[0]||[]).forEach(o=>{if(!known[o.id]){fresh[o.id]=1;if(o.status==='new'){unseen[o.id]=1;came++}}});
  Object.keys(unseen).forEach(id=>{const o=(r[0]||[]).find(x=>x.id===id);if(!o||o.status!=='new')delete unseen[id]});
  const nW=(r[2]||[]).filter(n=>n.status==='waiting').length,oW=waiting().length,first=!known;
  known={};(r[0]||[]).forEach(o=>{known[o.id]=1});
  D.orders=r[0]||[];D.stock=fillStock(r[1]||[]);D.notify=r[2]||[];D.sale=sl;last.orders=jo;last.stock=js;last.notify=jn;
  if(came){if(navigator.vibrate)try{navigator.vibrate([120,60,120])}catch(e){}ringStart()}
  else if(!first&&nW>oW){if(navigator.vibrate)try{navigator.vibrate(80)}catch(e){}chime(true);toast('Yangi «Kelganda xabar bering» so‘rovi')}
  alertDraw(came);
  const ae=document.activeElement,typing=ae&&ae.tagName==='INPUT'&&app.contains(ae),inStock=ae&&ae.closest&&ae.closest('.stk,.sz');
  /* a change that arrives while the page is held still (the "are you sure" seconds) is drawn as soon as the hold ends */
  if(ch)dirty=true;
  if(!(dirty||Date.now()-drawn>30000)||Date.now()<=hold)chrome();else if(inStock){dirty=false;if($('table.stk',app))patchStock();chrome()}else draw(typing)})
 .catch(e=>{if(e.message==='forbidden'){try{sessionStorage.removeItem(OKEY)}catch(x){}code='';gate('Kod noto‘g‘ri.');return}ok=false;if(!D.orders){D={orders:[],stock:null,notify:[],codes:D.codes};draw()}else chrome()})
 .then(()=>{busy=false;if(code)timer=setTimeout(poll,soon?(wr>0?1000:250):document.hidden?8000:3000)})}
/* the barcodes change rarely: read once, again after a minute when there was no answer */
function codes(){const k=code;rpc('owner_codes',{p_key:k}).then(r=>{if(code===k&&Array.isArray(r)){D.codes=r;if(D.orders&&tab==='orders')draw(true)}}).catch(()=>{setTimeout(()=>{if(code===k&&code&&!D.codes)codes()},60000)})}
function start(){known=null;last={};unseen={};undo=null;D={orders:null,stock:null,notify:null,sale:null,codes:null};app.innerHTML='';codes();poll(true);loadRv()}

/* ---------- the door: the owner's code ---------- */
function readCode(){const m=/[#&]k=([A-Za-z0-9]{6,40})/.exec(location.hash);if(m){try{sessionStorage.setItem(OKEY,m[1])}catch(e){}history.replaceState(null,'',location.pathname);return m[1]}try{return sessionStorage.getItem(OKEY)||''}catch(e){return ''}}
function gate(msg){clearTimeout(timer);unseen={};alertDraw();$('#tabs').hidden=true;$('#tools').hidden=true;app.className='';document.body.className='';
 app.innerHTML=`<form class="gate" id="gate"><h2>Admin sahifasi</h2><p>Kirish kodini kiriting.</p><input id="code" type="password" autocomplete="off" aria-label="Kirish kodi"><button class="btn full" type="submit">Kirish</button><p class="err" role="alert">${esc(msg||'')}</p></form>`}

/* ---------- what a tap or a key does ---------- */
const byId=id=>(D.orders||[]).find(o=>o.id===id);
function go(t){tab=t;if(!wide())S.open=null;S.sure=null;draw();scrollTo(0,0)}
/* o.all: show it whatever the filter and the search say. o.focus: the keyboard is choosing, so focus follows */
function openId(id,o){o=o||{};if(o.all){S.f='all';S.q=''}const was=S.open;S.open=id;S.sure=null;if(unseen[id]){delete unseen[id];alertDraw()}
 if(!wide()){if(!was){listY=scrollY;history.pushState({o:1},'');pushed=true}draw();scrollTo(0,0);return}
 draw();const r=$('.or.on',app);if(r){if(o.focus)r.focus({preventScroll:true});r.scrollIntoView({block:'nearest'})}}
function moveBoard(dx,dy){const cols=boardCols().filter(c=>c.list.length);if(!cols.length)return;let ci=cols.findIndex(c=>c.list.some(o=>o.id===shown)),ri=ci<0?0:cols[ci].list.findIndex(o=>o.id===shown);if(ci<0)ci=0;
 if(dx){ci=Math.max(0,Math.min(cols.length-1,ci+dx));ri=Math.min(ri,cols[ci].list.length-1)}else ri=Math.max(0,Math.min(cols[ci].list.length-1,ri+dy));
 const o=cols[ci].list[ri];if(o.id===shown){const r=$('.or.on',app);if(r)r.focus({preventScroll:true});return}openId(o.id,{focus:1})}
function move(d){const list=orderList();if(!list.length)return;const cur=current(list);let i=list.indexOf(cur);i=Math.max(0,Math.min(list.length-1,(i<0?0:i)+d));
 if(cur&&list[i].id===cur.id){const r=$('.or.on',app);if(r)r.focus({preventScroll:true});return}openId(list[i].id,{focus:1})}
const A={
 tab(el){go(el.dataset.t)},
 rvset(el){const r=(D.reviews||[]).find(x=>x.id===el.dataset.id);if(!r)return;const prev=r.status;r.status=el.dataset.s;draw();wrpc('owner_review_set',{p_key:code,p_id:r.id,p_status:r.status}).then(()=>{toast(r.status==='shown'?'Sharh saytda ko‘rinadi':'Sharh yashirildi');last.rv='';loadRv()}).catch(()=>{r.status=prev;draw();toast('Saqlanmadi, qayta urining')})},
 f(el){S.f=el.dataset.f;if(!wide())S.open=null;draw()},
 sf(el){S.sf=el.dataset.f;draw()},
 look(el){look=el.dataset.l==='c'?'c':'a';try{localStorage.setItem(LKEY,look)}catch(e){}S.sure=null;draw()},
 canc(){S.canc=!S.canc;draw()},
 open(el){openId(el.dataset.id,{all:!!el.dataset.all})},
 seenew(){const a=unseenList();if(!a.length)return;tab='orders';openId(a[0].id,{all:1,focus:1})},
 back(){if(pushed)history.back();else{S.open=null;draw()}},
 st(el){const o=byId(el.dataset.id),s=el.dataset.s;if(!o)return;
  /* cancelling asks for a second tap */
  if(s==='cancelled'&&S.sure!==o.id){S.sure=o.id;hold=Date.now()+4000;draw();setTimeout(()=>{if(S.sure===o.id){S.sure=null;draw()}},4000);return}
  /* the button changes its words after a step: a double click must not also do the step after it */
  if(s!=='cancelled'&&Date.now()-stAt<500)return;
  setStatus(o,s)},
 undo(){const u=undo;undo=null;$('#toast').hidden=true;const o=u&&byId(u.id);if(o)setStatus(o,u.prev,true)},
 /* the sale: asks for a second tap, then every open app changes its prices within half a minute */
 sale(){if(D.sale==null)return;if(!S.sureS){S.sureS=true;hold=Date.now()+4000;draw();setTimeout(()=>{if(S.sureS){S.sureS=false;if(tab==='prices')draw()}},4000);return}
  S.sureS=false;hold=0;const to=!D.sale;D.sale=to;draw();wrpc('owner_set_sale',{p_key:code,p_on:to}).then(()=>toast(to?'Chegirma yoqildi':'Chegirma tugadi, asl narxlar qaytdi')).catch(()=>{D.sale=!to;draw();toast('Saqlanmadi, qayta urining')})},
 sound(){snd=!snd;try{localStorage.setItem(SKEY,snd?'1':'0')}catch(e){}blocked=false;chrome();if(snd)chime()},
 copy(el){const o=byId(el.dataset.id);if(!o)return;copy(el.dataset.k==='phone'?String(o.phone):el.dataset.k==='addr'?String(o.address||''):botText(o))},
 print(){window.print()},
 qty(el){const i=$('input.cq',el.parentNode);if(i)delete i.dataset.dirty;const r=srow(el.dataset);if(r)setQty(r,(r.qty||0)+(+el.dataset.d))},
 told(el){const n=(D.notify||[]).find(x=>x.id===el.dataset.id);if(!n)return;n.status='told';draw();wrpc('owner_notify_done',{p_key:code,p_id:n.id}).then(()=>{last.notify=''}).catch(()=>{n.status='waiting';draw()})},
};
document.addEventListener('click',e=>{const c=e.target.closest&&e.target.closest('input.cq');if(c){/* after the browser has placed its cursor */setTimeout(()=>{if(document.activeElement===c&&!c.dataset.dirty)c.select()},0);return}const el=e.target.closest('[data-a]');if(el&&A[el.dataset.a]&&!el.disabled)A[el.dataset.a](el)});
document.addEventListener('input',e=>{const f=e.target;if(f.id==='q'){S.q=f.value;if(!wide())S.open=null;draw(true)}else if(f.id==='sq'){S.sq=f.value;draw(true)}
 else if(f.classList.contains('cq')){const v=f.value.replace(/\D/g,'').slice(0,3);if(v!==f.value)f.value=v;f.dataset.dirty='1'}});
document.addEventListener('focusin',e=>{if(e.target.classList&&e.target.classList.contains('cq'))e.target.select()});
document.addEventListener('focusout',e=>{if(e.target.classList&&e.target.classList.contains('cq')&&e.target.isConnected)commitCell(e.target)});
/* the shop's barcode scanner works like a very fast keyboard that presses Enter at the end. When this page is in front
   instead of BILLZ, its keys must not act as shortcuts (a digit changes the tab, Enter does the next step of an order),
   so a run of keys less than 70 ms apart is kept back, and the page says which piece was scanned. */
let sb='',sAt=0,dgT=0;
function scan(e){if(e.ctrlKey||e.metaKey||e.altKey||e.repeat||/^(Shift|CapsLock)/.test(e.key))return false;
 const m=/^(?:Key([A-Z])|(?:Digit|Numpad)(\d))$/.exec(e.code),ch=m?m[1]||m[2]:/^(Minus|NumpadSubtract)$/.test(e.code)?'-':'';
 if(e.timeStamp-sAt>70)sb='';sAt=e.timeStamp;
 if(e.key==='Enter'||e.key==='Tab'){const s=sb;sb='';if(s.length<5)return false;e.preventDefault();scanned(s);return true}
 if(!ch)return false;sb+=ch;if(sb.length>1)clearTimeout(dgT);
 const t=e.target,inp=t&&(t.tagName==='INPUT'||t.tagName==='TEXTAREA');
 if(sb.length<(inp?6:3))return false;e.preventDefault();return true}
function scanned(s){const a=document.activeElement;if(a&&a.classList.contains('cq')){const r=srow(a.dataset);delete a.dataset.dirty;if(r)a.value=qn(r)}
 else if(a&&a.id==='q'&&s.startsWith(a.value.toUpperCase())){S.q=a.value='';draw(true)}
 const c=(D.codes||[]).find(r=>r.barcode===s);toast((c?pName(c.pid)+', '+vName(c.color,c.pid)+(c.size?', '+c.size:''):s)+': buni BILLZ oynasida skanerlang')}
/* keys. Letters are read by their place on the keyboard (e.code), so they work in the Russian layout too */
document.addEventListener('keydown',e=>{unlock();if(!code||!D.orders||scan(e))return;const t=e.target,c=e.code;
 if(t&&(t.tagName==='INPUT'||t.tagName==='TEXTAREA'||t.isContentEditable)){
  if(t.classList.contains('cq'))cellKey(e,t);
  else if(e.key==='Escape'||(t.id==='q'&&wide()&&(e.key==='ArrowDown'||e.key==='Enter'))){e.preventDefault();t.blur()}
  return}
 if(e.ctrlKey||e.metaKey||e.altKey)return;
 if(e.key==='/'||c==='Slash'||c==='NumpadDivide'){const f=$(tab==='stock'?'#sq':'#q',app);if(f){e.preventDefault();f.focus();f.select()}return}
 const dg=/^(Digit|Numpad)([1-5])$/.exec(c);if(dg){e.preventDefault();clearTimeout(dgT);dgT=setTimeout(()=>go(['orders','stock','wait','prices','today'][dg[2]-1]),80);return}
 if(c==='KeyN'){if(unseenList().length){e.preventDefault();A.seenew()}return}
 if(c==='KeyZ'){if(undo){e.preventDefault();A.undo()}return}
 if(tab!=='orders'||!wide())return;
 const ar={ArrowDown:[0,1],ArrowUp:[0,-1],ArrowLeft:[-1,0],ArrowRight:[1,0]}[e.key];
 if(ar&&(board()||!ar[0])){e.preventDefault();if(board())moveBoard(ar[0],ar[1]);else move(ar[1]);return}
 if(c==='KeyP'){e.preventDefault();window.print();return}
 if(e.key==='Enter'){const b=t&&t.closest&&t.closest('button,a');if(b&&!b.classList.contains('or'))return;e.preventDefault();
  if(e.repeat||Date.now()-stAt<500)return;const o=byId(shown),nx=o&&nextOf(o);if(nx)setStatus(o,nx[1])}});
addEventListener('pointerdown',unlock,{passive:true});
document.addEventListener('submit',e=>{e.preventDefault();if(e.target.id==='gate'){const v=$('#code').value.trim();if(!v)return;code=v;try{sessionStorage.setItem(OKEY,v)}catch(x){}start()}});
addEventListener('popstate',()=>{if(S.open&&pushed){pushed=false;S.open=null;draw();scrollTo(0,listY)}});
let rz=0;addEventListener('resize',()=>{clearTimeout(rz);rz=setTimeout(()=>{const a=document.activeElement;if(code&&D.orders&&!(a&&a.classList.contains('cq')))draw()},150)});
/* the header grows when the new-order band shows: things that stick under it follow its real height */
if(window.ResizeObserver)new ResizeObserver(()=>document.documentElement.style.setProperty('--hdh',$('#hd').offsetHeight+'px')).observe($('#hd'));
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&code){clearTimeout(timer);poll(true)}});
addEventListener('hashchange',()=>{if(/[#&]k=/.test(location.hash)){const c=readCode();if(c){code=c;start()}}});
code=readCode();if(!SV)app.innerHTML=empty('Ma’lumotlar bazasi hali ulanmagan.');else if(code)start();else gate('');
})();
