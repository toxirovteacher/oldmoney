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
return {
html(){Object.assign(ACT,{otap:tap,ostep:step,omix:mix,oyc:colr,obk:page,oyp(el){S.sel[el.dataset.id]={color:yc,vid:'',size:'',err:''}}});
setTimeout(()=>{if(!$('.o-r'))return;cur.slice().forEach((i,k)=>seat(k,i));watch();paint(true)},0);
const nmR=[lg('Ustki kiyim','Верх'),lg('Shim','Брюки'),lg('Poyabzal','Обувь')],ar=(k,d)=>`<button class="o-ar ${d<0?'l':'r'}" data-a="ostep" data-k="${k}" data-d="${d}" aria-label="${esc(nmR[k]+': '+(d<0?lg('oldingi','назад'):lg('keyingi','дальше')))}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d<0?'M15 4l-8 8 8 8':'M9 4l8 8-8 8'}"/></svg></button>`;
return `<section class="o-war"><div class="o-hd"><h1>${lg("O'zingiz kiyintiring","Соберите образ сами")}</h1></div>
 <div class="o-st">${items().map((r,k)=>`<div class="o-rw k${k}" role="group" aria-label="${esc(nmR[k])}"><div class="o-r">${r.map((x,i)=>`<button class="o-pc${i===cur[k]?' on':''}" data-a="otap" data-k="${k}" data-i="${i}" aria-label="${esc(nm(x.p)+', '+colName(x.c).toLowerCase())}"><img src="${src(x.p.ph[x.c][0],'m')}" alt="" width="720" height="960" draggable="false"><span><em>${esc(nm(x.p))}</em><b>${num(x.p.price)}</b></span></button>`).join('')}</div>${ar(k,-1)}${ar(k,1)}</div>`).join('')}<i class="o-fr" aria-hidden="true"></i></div>
 <div class="o-ls"><p><span>${t('lookTotal')}</span><b id="o-sum" aria-live="polite">${money(sum())}</b></p><button class="btn o-b" data-a="omix">${lg('Aralashtirish','Перемешать')}</button><a class="o-go" href="#/looks">${lg("Do'kon tayyorlagan obrazlar","Образы от магазина")}</a></div></section>
<section class="o-yn"><header><h2>${lg("Rangidan boshlang","Начните с цвета")}</h2><p id="o-cn">${colName(yc)}</p></header><div class="o-ys">${YC.filter(c=>COL[c]).map(c=>`<button data-a="oyc" data-c="${c}" aria-pressed="${c===yc}" aria-label="${esc(colName(c))}" style="--c:${COL[c].hex}"></button>`).join('')}</div><div class="o-w" id="o-w">${wall()}</div></section>
<section class="o-bk"><h2>${lg("Narxlar daftari","Книга цен")}</h2><div class="o-tb">${LIVE.map(c=>`<button data-a="obk" data-c="${c}" aria-pressed="${c===bk}">${t('c_'+c)}</button>`).join('')}</div><ul id="o-bk">${book()}</ul></section>
<section class="o-tray" aria-label="${esc(t('c_acc'))}">${[['soat','p676-1'],['galstuk','p800-2'],['kozoynak','p849-2'],['barsetka','p637-0'],['kamar','p716-1']].map(([id,im])=>{const p=by(id);return `<a href="#/p/${id}"><img src="${src(im,'m')}" alt="" loading="lazy" width="720" height="960"><span>${esc(nm(p))}<b>${shortPrice(p)}</b></span></a>`}).join('')}</section>
<footer class="o-end"><h2>${lg("Hokimiyat to'g'risida","Напротив хокимията")}</h2><p>${esc(addr())}</p><p><a href="tel:${F.tel}">${F.telShow}</a></p>${tga(t('qHello'),'btn o-b',t('stB'))}${fineHTML()}</footer>`},
enter(){gsap.from('.o-fr',{opacity:0,scale:1.06,duration:.9,delay:.5,ease:'power2.out'});$$('.o-r').forEach((r,k)=>gsap.from(r,{xPercent:k%2?-70:70,duration:1.25,ease:'power3.out',delay:k*.1,clearProps:'transform'}))}
}})();
