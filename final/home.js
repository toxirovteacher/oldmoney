window.MYHOME=(()=>{
let cur=[2,1,2],yc='navy',bk='outer';
const R=[['kurtka:black','vetrovka:beige','bomber:tan','pidjak:navy','finka-zamok:burgundy','vetrovka-chontak:olive','kurtka:navy','kardigan-shal:navy','bomber-yung:olive','bomber:navy','kardigan-trim:beige','poluzamok-yol:navy','vetrovka:brown'],
 ['shim:navy','shim-kamar:graphite','shim-bej:beige','shim:grey','jinsi:navy'],['tufli:brown','krossovka-yung:navy','lofer-metal:brown','krossovka:brown','lofer-zamsha:navy','lofer-metal:navy']].map(r=>r.map(x=>x.split(':')));
const items=()=>R.map(r=>r.map(([id,c])=>({p:by(id),c})).filter(x=>x.p&&(x.p.ph[x.c]||[]).length));
const sum=()=>items().reduce((n,r,i)=>n+r[cur[i]].p.price,0);
const row=k=>$$('.o-r')[k];
const seat=(k,i,smooth)=>{const r=row(k),c=r&&r.children[i];if(c)r.scrollTo({left:c.offsetLeft+c.offsetWidth/2-r.clientWidth/2,behavior:smooth&&!RM()?'smooth':'instant'})};
let shownSum=0,st=null;
const paint=first=>{$$('.o-r').forEach((r,k)=>[...r.children].forEach((c,i)=>{c.classList.toggle('on',i===cur[k]);c.tabIndex=i===cur[k]?0:-1}));const v=sum(),e=$('#o-sum');if(!e)return;if(st)st.kill();if(first||RM()||typeof gsap==='undefined'){shownSum=v;e.textContent=money(v);return}
 const o={v:shownSum};st=gsap.to(o,{v,duration:.45,ease:'power2.out',onUpdate(){shownSum=o.v;e.textContent=money(Math.round(o.v/5000)*5000)},onComplete(){shownSum=v;e.textContent=money(v)}})};
/* the piece nearest to the middle of its row belongs to the outfit */
const watch=()=>$$('.o-r').forEach((r,k)=>{if(r.dataset.on)return;r.dataset.on=1;let q=0;r.addEventListener('scroll',()=>{if(q)return;q=requestAnimationFrame(()=>{q=0;const m=r.scrollLeft+r.clientWidth/2;let b=0,bd=1e9;[...r.children].forEach((c,i)=>{const d=Math.abs(c.offsetLeft+c.offsetWidth/2-m);if(d<bd){bd=d;b=i}});if(b!==cur[k]){cur[k]=b;paint()}})},{passive:true})});
const tap=el=>{const k=+el.dataset.k,i=+el.dataset.i;if(i!==cur[k])return seat(k,i,true);const x=items()[k][i];S.sel[x.p.id]={color:x.c,vid:'',size:'',err:''};location.hash='#/p/'+x.p.id};
const step=el=>{const k=+el.dataset.k,n=items()[k].length;seat(k,(cur[k]+ +el.dataset.d+n)%n,true)};
const mix=()=>items().forEach((r,k)=>{let i=cur[k];while(i===cur[k])i=Math.floor(Math.random()*r.length);setTimeout(()=>seat(k,i,true),k*140)});
addEventListener('resize',()=>{if($('.o-r'))cur.slice().forEach((i,k)=>seat(k,i))});
const YC=['navy','burgundy','brown','olive','graphite','grey','beige','black','white'];
const yarn=()=>P.filter(p=>['kardigan','knit','shirts'].includes(p.cat)&&(p.ph[yc]||[]).length);
const wall=()=>yarn().map(p=>`<a href="#/p/${p.id}" data-a="oyp" data-id="${p.id}"><img src="${src(p.ph[yc][0],'t')}" alt="" loading="lazy" width="360" height="480"><span>${esc(nm(p))}</span><b>${shortPrice(p)}</b></a>`).join('');
const colr=el=>{yc=el.dataset.c;$$('.o-yn button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.c===yc));$('#o-w').innerHTML=wall();$('#o-w').scrollLeft=0;$('#o-cn').textContent=colName(yc);if(!RM())gsap.from('#o-w a',{opacity:0,x:40,duration:.5,stagger:.04,ease:'power2.out'})};
const book=()=>P.filter(p=>p.cat===bk).map(p=>`<li><a href="#/p/${p.id}"><img src="${src(cardImgs(p)[0],'t')}" alt="" loading="lazy" width="360" height="480"><span>${esc(nm(p))}</span><i></i><b>${shortPrice(p)}</b></a></li>`).join('');
const page=el=>{bk=el.dataset.c;$$('.o-tb button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.c===bk));$('#o-bk').innerHTML=book()};

/* ===== V3 HANGING RAIL: the shop's own clothes, backgrounds removed, hanging on one wire ===== */
const RL=()=>(window.CUTS||[]).map(k=>k.split('__')).filter(([id,c])=>{const p=by(id);return p&&['knit','kardigan','shirts','outer'].includes(p.cat)});
const RK={beige:0,white:1,grey:2,burgundy:3,brown:4,olive:5,graphite:6,navy:7,black:8};
const railOrder=()=>{const b={};RL().sort((a,c)=>(RK[a[1]]??5)-(RK[c[1]]??5)).forEach(x=>{(b[x[0]]=b[x[0]]||[]).push(x)});const o=[];let m=true;while(m){m=false;for(const k in b){const x=b[k].shift();if(x){o.push(x);m=true}}}return o};
let rx=0,rt=0,rmax=0,rv=0,rlast=0,rrun=false,rdown=null,rmoved=0,rsw=[];
const rTrack=()=>$('#r3t');
function rMeasure(){const t=rTrack();if(!t)return;rmax=Math.max(0,t.scrollWidth-innerWidth);rt=Math.min(Math.max(rt,0),rmax)}
function rRun(){if(!rrun){rrun=true;rlast=performance.now();requestAnimationFrame(rStep)}}
function rStep(now){const t=rTrack();if(!t){rrun=false;return}const dt=Math.min(32,now-rlast)/16.67;rlast=now;const p=rx;rx+=(rt-rx)*.12*dt;rv=(rx-p)/dt;
 t.style.transform=`translate3d(${-rx}px,0,0)`;const pr=$('#r3p');if(pr)pr.style.width=(rmax?16+84*rx/rmax:100)+'%';
 let mv=Math.abs(rt-rx)>.3;const gs=t.children;for(let i=0;i<gs.length;i++){const s=rsw[i]||(rsw[i]={a:0,v:0});s.v+=(-s.a*.06+rv*.045)*dt;s.v*=Math.pow(.9,dt);s.a+=s.v*dt;if(Math.abs(s.a)>.02||Math.abs(s.v)>.02)mv=true;gs[i].style.transform=`rotate(${s.a.toFixed(2)}deg)`}
 if(mv&&!RM())requestAnimationFrame(rStep);else rrun=false}
function rKick(f){const t=rTrack();if(!t)return;[...t.children].forEach((g,i)=>{const s=rsw[i]||(rsw[i]={a:0,v:0});s.v+=f*(.6+((i*37)%10)/14)});rRun()}
function rWire(){const box=$('#r3'),t=rTrack();if(!box||box.dataset.on)return;box.dataset.on=1;rx=rt=0;rsw=[];
 box.addEventListener('wheel',e=>{const d=Math.abs(e.deltaX)>Math.abs(e.deltaY)?e.deltaX:e.deltaY;if((d>0&&rt<rmax)||(d<0&&rt>0)){e.preventDefault();rt=Math.min(rmax,Math.max(0,rt+d*1.1));rRun()}},{passive:false});
 t.addEventListener('pointerdown',e=>{rdown={x:e.clientX,y:e.clientY,t:rt};rmoved=0});
 addEventListener('pointermove',e=>{if(!rdown)return;const dx=e.clientX-rdown.x;if(Math.abs(dx)>Math.abs(e.clientY-rdown.y)||rmoved){rmoved=Math.max(rmoved,Math.abs(dx));rt=Math.min(rmax,Math.max(0,rdown.t-dx*1.3));rRun()}});
 addEventListener('pointerup',()=>{rdown=null});
 [...t.children].forEach((g,i)=>{g.addEventListener('mouseenter',()=>{const s=rsw[i]||(rsw[i]={a:0,v:0});s.v+=1.6;rRun()});
  g.addEventListener('click',e=>{e.preventDefault();if(rmoved>6)return;S.sel[g.dataset.id]={color:g.dataset.c,vid:'',size:'',err:''};location.hash='#/p/'+g.dataset.id})});
 const imgs=[...t.querySelectorAll('img')].slice(0,8);Promise.all(imgs.map(i=>i.complete?1:new Promise(r=>{i.onload=i.onerror=r}))).then(()=>{box.classList.add('in');rMeasure();setTimeout(()=>rKick(5),350)});
 setTimeout(()=>{box.classList.add('in');rMeasure()},2200)}
addEventListener('resize',rMeasure);
const railHTML=()=>`<section class="r3" id="r3" aria-label="${esc(lg('Kolleksiya','Коллекция'))}"><div class="r3m"><h1><span>Old</span> <span>Money</span> <span>Club</span></h1><p>${lg('Andijon butigi · Kuz — Qish 2026','Бутик в Андижане · Осень — Зима 2026')}</p></div>
 <div class="r3w"><i class="r3l"></i><div class="r3t" id="r3t">${railOrder().map(([id,c],i)=>{const p=by(id);return `<a class="r3g" href="#/p/${id}" data-id="${id}" data-c="${c}" style="--i:${Math.min(i,14)}" aria-label="${esc(nm(p)+', '+colName(c).toLowerCase()+', '+shortPrice(p))}"><span class="r3h"><img src="c/${id}__${c}.webp" alt="" draggable="false"></span><span class="r3n"><em>${esc(nm(p))}</em><b>${shortPrice(p)}</b></span></a>`}).join('')}</div></div>
 <div class="r3b"><a class="btn" href="#/catalog">${t('heroB1')}</a><a class="r3a" href="#/looks">${t('heroB2')}</a><div class="r3pg"><i id="r3p"></i></div></div></section>`;
return {
html(){Object.assign(ACT,{otap:tap,ostep:step,omix:mix,oyc:colr,obk:page,oyp(el){S.sel[el.dataset.id]={color:yc,vid:'',size:'',err:''}}});
setTimeout(()=>{OMC.wire();if(!$('.o-r'))return;cur.slice().forEach((i,k)=>seat(k,i));watch();paint(true)},0);
const nmR=[lg('Ustki kiyim','Верх'),lg('Shim','Брюки'),lg('Poyabzal','Обувь')],ar=(k,d)=>`<button class="o-ar ${d<0?'l':'r'}" data-a="ostep" data-k="${k}" data-d="${d}" aria-label="${esc(nmR[k]+': '+(d<0?lg('oldingi','назад'):lg('keyingi','дальше')))}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d<0?'M15 4l-8 8 8 8':'M9 4l8 8-8 8'}"/></svg></button>`;
return OMC.html()+`<section class="o-war"><div class="o-hd"><h1>${lg("O'zingiz kiyintiring","Соберите образ сами")}</h1></div>
 <div class="o-st">${items().map((r,k)=>`<div class="o-rw k${k}" role="group" aria-label="${esc(nmR[k])}"><div class="o-r">${r.map((x,i)=>`<button class="o-pc${i===cur[k]?' on':''}" data-a="otap" data-k="${k}" data-i="${i}" aria-label="${esc(nm(x.p)+', '+colName(x.c).toLowerCase())}"><img src="${src(x.p.ph[x.c][0],'m')}" alt="" width="720" height="960" draggable="false"><span><em>${esc(nm(x.p))}</em><b>${num(x.p.price)}</b></span></button>`).join('')}</div>${ar(k,-1)}${ar(k,1)}</div>`).join('')}<i class="o-fr" aria-hidden="true"></i></div>
 <div class="o-ls"><p><span>${t('lookTotal')}</span><b id="o-sum" aria-live="polite">${money(sum())}</b></p><button class="btn o-b" data-a="omix">${lg('Aralashtirish','Перемешать')}</button><a class="o-go" href="#/looks">${lg("Do'kon tayyorlagan obrazlar","Образы от магазина")}</a></div></section>
<section class="o-yn"><header><h2>${lg("Rangidan boshlang","Начните с цвета")}</h2><p id="o-cn">${colName(yc)}</p></header><div class="o-ys">${YC.filter(c=>COL[c]).map(c=>`<button data-a="oyc" data-c="${c}" aria-pressed="${c===yc}" aria-label="${esc(colName(c))}" style="--c:${COL[c].hex}"></button>`).join('')}</div><div class="o-w" id="o-w">${wall()}</div></section>
<section class="o-bk"><h2>${lg("Narxlar daftari","Книга цен")}</h2><div class="o-tb">${LIVE.map(c=>`<button data-a="obk" data-c="${c}" aria-pressed="${c===bk}">${t('c_'+c)}</button>`).join('')}</div><ul id="o-bk">${book()}</ul></section>
<section class="o-tray" aria-label="${esc(t('c_acc'))}">${[['soat','p676-1'],['galstuk','p800-2'],['kozoynak','p849-2'],['barsetka','p637-0'],['kamar','p716-1']].map(([id,im])=>{const p=by(id);return `<a href="#/p/${id}"><img src="${src(im,'m')}" alt="" loading="lazy" width="720" height="960"><span>${esc(nm(p))}<b>${shortPrice(p)}</b></span></a>`}).join('')}</section>
<footer class="o-end"><h2>${lg("Hokimiyat to'g'risida","Напротив хокимията")}</h2><p>${esc(addr())}</p><p><a href="tel:${F.tel}">${F.telShow}</a></p>${tga(t('qHello'),'btn o-b',t('stB'))}${fineHTML()}</footer>`},
enter(){gsap.from('.o-fr',{opacity:0,scale:1.06,duration:.9,delay:.5,ease:'power2.out'});$$('.o-r').forEach((r,k)=>gsap.from(r,{xPercent:k%2?-70:70,duration:1.25,ease:'power3.out',delay:k*.1,clearProps:'transform'}))}
}})();
