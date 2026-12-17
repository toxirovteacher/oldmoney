window.MYHOME=(()=>{
let op=0,yc='navy',bk='outer';
const SETS=()=>LOOKS.filter(l=>l.img!=null);
const list=L=>`<h2><a href="#/look/${L.id}">${esc(nm(L))}</a></h2><ul>${L.slots.map(s=>{const p=by(s.pid);return `<li><a href="#/p/${p.id}"><span>${esc(nm(p))}</span><b>${shortPrice(p)}</b></a></li>`}).join('')}</ul><p class="o-tot"><span>${t('lookTotal')}</span><b>${fmtR(totals(lookLines(L.id)))}</b></p><a class="btn o-b" href="#/look/${L.id}">${t('lCustom')}</a>`;
const open=el=>{op=+el.dataset.k;$$('.o-pn').forEach((b,i)=>b.setAttribute('aria-expanded',i===op));$('#o-ls').innerHTML=list(SETS()[op]);if(!RM())gsap.from('#o-ls>*',{opacity:0,y:12,duration:.5,stagger:.05,ease:'power2.out'});};
const YC=['navy','burgundy','brown','olive','graphite','grey','beige','black','white'];
const yarn=()=>P.filter(p=>['kardigan','knit','shirts'].includes(p.cat)&&(p.ph[yc]||[]).length);
const wall=()=>yarn().map(p=>`<a href="#/p/${p.id}" data-a="oyp" data-id="${p.id}"><img src="${src(p.ph[yc][0],'t')}" alt="" loading="lazy" width="360" height="480"><span>${esc(nm(p))}</span><b>${shortPrice(p)}</b></a>`).join('');
const colr=el=>{yc=el.dataset.c;$$('.o-yn button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.c===yc));$('#o-w').innerHTML=wall();$('#o-w').scrollLeft=0;$('#o-cn').textContent=colName(yc);if(!RM())gsap.from('#o-w a',{opacity:0,x:40,duration:.5,stagger:.04,ease:'power2.out'})};
const book=()=>P.filter(p=>p.cat===bk).map(p=>`<li><a href="#/p/${p.id}"><img src="${src(cardImgs(p)[0],'t')}" alt="" loading="lazy" width="360" height="480"><span>${esc(nm(p))}</span><i></i><b>${shortPrice(p)}</b></a></li>`).join('');
const page=el=>{bk=el.dataset.c;$$('.o-tb button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.c===bk));$('#o-bk').innerHTML=book()};
return {
html(){Object.assign(ACT,{oopen:open,oyc:colr,obk:page,oyp(el){S.sel[el.dataset.id]={color:yc,vid:'',size:'',err:''}}});const s=SETS();
return `<section class="o-war"><h1>${lg("Shkafni oching","Откройте гардероб")}</h1><div class="o-led"></div>
 <div class="o-pns">${s.map((l,i)=>`<button class="o-pn" data-a="oopen" data-k="${i}" aria-expanded="${i===op}" aria-controls="o-ls" aria-label="${esc(nm(l))}"><img src="${src(l.img,'l')}" alt="" width="720" height="960"${i?' loading="lazy"':' fetchpriority="high"'}></button>`).join('')}</div>
 <div id="o-ls" class="o-ls" aria-live="polite">${list(s[op])}</div></section>
<section class="o-yn"><header><h2>${lg("Rangidan boshlang","Начните с цвета")}</h2><p id="o-cn">${colName(yc)}</p></header><div class="o-ys">${YC.filter(c=>COL[c]).map(c=>`<button data-a="oyc" data-c="${c}" aria-pressed="${c===yc}" aria-label="${esc(colName(c))}" style="--c:${COL[c].hex}"></button>`).join('')}</div><div class="o-w" id="o-w">${wall()}</div></section>
<section class="o-bk"><h2>${lg("Narxlar daftari","Книга цен")}</h2><div class="o-tb">${LIVE.map(c=>`<button data-a="obk" data-c="${c}" aria-pressed="${c===bk}">${t('c_'+c)}</button>`).join('')}</div><ul id="o-bk">${book()}</ul></section>
<section class="o-tray" aria-label="${esc(t('c_acc'))}">${[['soat','p676-1'],['galstuk','p800-2'],['kozoynak','p849-2'],['barsetka','p637-0'],['kamar','p716-1']].map(([id,im])=>{const p=by(id);return `<a href="#/p/${id}"><img src="${src(im,'m')}" alt="" loading="lazy" width="720" height="960"><span>${esc(nm(p))}<b>${shortPrice(p)}</b></span></a>`}).join('')}</section>
<footer class="o-end"><h2>${lg("Hokimiyat to'g'risida","Напротив хокимията")}</h2><p>${esc(addr())}</p><p><a href="tel:${F.tel}">${F.telShow}</a></p>${tga(t('qHello'),'btn o-b',t('stB'))}${fineHTML()}</footer>`},
enter(){gsap.fromTo('.o-led',{scaleX:0,opacity:0},{scaleX:1,opacity:1,duration:1.2,ease:'power2.inOut'});gsap.from('.o-pn',{clipPath:'inset(0% 50% 0% 50%)',duration:1.1,ease:'power3.inOut',stagger:.05,delay:.15,clearProps:'clipPath'})}
}})();
