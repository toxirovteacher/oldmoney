/* Full-screen photo viewer of the shop and the app. No libraries.
   Phone: swipe = next photo, two fingers or double tap = zoom, one finger = move, pull down = close.
   Computer: click = zoom, wheel = zoom, drag = move, arrow keys, Esc.
   omcZoom({n, at, alt, src(i) => {low, mid, big, cut, full}, box(i) => [x,y,w,h], t:{close,prev,next,zin,zout,hint}, done(i)})
   box = where the piece stands in its picture (0 to 1): the viewer opens with the whole piece as big as the screen allows.
   Quality: "low" is there at once, "mid" is what the page has already, "big" (the full picture) comes by itself and is asked for
   again and again until it is there. full = the width of the whole picture in the points of "big"; the zoom ends there, so a
   picture is never stretched. cut = the part of the picture that "big" holds ([x,y,w,h], 0 to 1), it is laid over "mid". */
/* the full pictures (<id>-z.avif) are twice as big and cut to the piece: FIT and 12 thousandths around it. White clothes on a grey ground stay whole */
window.omcCut=id=>{const f=(window.FIT||{})[id];if(!f||((window.PHOTOS||{})[id]||[])[4]||/^(3-04b|4-03)-[124]$/.test(id))return [0,0,1,1];
 const a=Math.max(0,f[0]-12),b=Math.max(0,f[1]-12);return [a,b,Math.min(1000,f[0]+f[2]+12)-a,Math.min(1000,f[1]+f[3]+12)-b].map(n=>n/1000)};
/* a picture of the page that did not arrive (weak internet) is asked for again after 1, 2, 4, 8 seconds, and at once when the phone is online again.
   class "ct": a light copy lies under a see-through picture until that one is there */
(()=>{const S=new Set(),go=m=>{if(!m.isConnected){S.delete(m);return}m.src=m.getAttribute('src')},img=m=>m&&m.tagName==='IMG'&&!m.closest('.zm');
 document.addEventListener('error',e=>{const m=e.target;if(!img(m))return;const n=m._n=(m._n||0)+1;S.add(m);if(n<12)setTimeout(()=>{if(S.has(m))go(m)},Math.min(8000,1000*2**(n-1)))},true);
 document.addEventListener('load',e=>{const m=e.target;if(!img(m))return;S.delete(m);m._n=0;if(m.classList.contains('ct'))m.style.backgroundImage='none'},true);
 addEventListener('online',()=>S.forEach(go))})();
window.omcZoom=(()=>{
const RM=matchMedia('(prefers-reduced-motion:reduce)').matches,lim=(v,a,b)=>Math.min(b,Math.max(a,v));
const IC={x:'M6 6l12 12M18 6 6 18',l:'M14.5 5.5 8 12l6.5 6.5',r:'M9.5 5.5 16 12l-6.5 6.5',i:'M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14M20.5 20.5 16 16M11 8v6M8 11h6',o:'M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14M20.5 20.5 16 16M8 11h6'};
const ic=k=>`<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${IC[k]}"/></svg>`;
/* a picture that must arrive: asked for again after 1, 2, 4, 8 seconds, at once when the phone is online again, and a second time when an answer takes over 20 seconds */
const must=(u,gone,low)=>new Promise((ok,no)=>{let n=0,t=0,end=false;const stop=()=>{end=true;clearTimeout(t);removeEventListener('online',ask)};
 function ask(){clearTimeout(t);if(end)return;if(gone()){stop();no();return}
  const m=new Image();let bad=false;m.decoding='async';if(low)m.fetchPriority='low';m.src=u;
  const again=()=>{if(bad||end)return;if(m.complete&&m.naturalWidth){yes();return}bad=true;clearTimeout(w);t=setTimeout(ask,Math.min(8000,1000*2**n++))},yes=()=>{if(end)return;clearTimeout(w);stop();ok(m)},w=setTimeout(again,20000);
  (m.decode?m.decode():new Promise((a,b)=>{m.onload=a;m.onerror=b})).then(yes,again)}
 addEventListener('online',ask);ask()});
const weak=()=>{const c=navigator.connection;return !!c&&(c.saveData||/2g|3g/.test(c.effectiveType||''))};
let on=false;
return function open(o){
 if(on||!o.n)return;on=true;
 const from=document.activeElement,esc=s=>String(s||'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c])),T=o.t,one=o.n<2;
 const el=document.createElement('div');el.className='zm';el.tabIndex=-1;el.setAttribute('role','dialog');el.setAttribute('aria-modal','true');el.setAttribute('aria-label',o.alt||T.zin);
 el.innerHTML=`<div class="zm-s"><div class="zm-t">${Array.from({length:o.n},(x,i)=>`<div class="zm-p" style="left:${i*100}%"></div>`).join('')}</div></div>
 <button class="zm-b zm-x" data-z="x" aria-label="${esc(T.close)}">${ic('x')}</button>${T.hint?`<p class="zm-h" aria-hidden="true">${esc(T.hint)}</p>`:''}
 <div class="zm-f"><i class="zm-l" aria-hidden="true"></i>${one?'<span></span>':`<div class="zm-nav"><button class="zm-b" data-z="l" aria-label="${esc(T.prev)}">${ic('l')}</button><span class="zm-n" aria-live="polite"></span><button class="zm-b" data-z="r" aria-label="${esc(T.next)}">${ic('r')}</button></div>`}<button class="zm-b zm-z" data-z="z"></button></div>`;
 document.body.append(el);document.documentElement.classList.add('zm-on');
 const q=s=>el.querySelector(s),stage=q('.zm-s'),track=q('.zm-t'),pages=[...el.querySelectorAll('.zm-p')];
 let i=lim(o.at|0,0,o.n-1),s=1,x=0,y=0,base=1,W=0,H=0,cx=0,cy=0,bw=1,bh=1,bakeT=0,dead=false;
 /* s = zoom, x/y = shift from the middle, base = the zoom that is already in the picture's own size: after a movement the size is
    written into width and height, so that the phone draws the picture again at full sharpness instead of stretching it */
 const im=()=>pages[i].firstElementChild,
  geo=k=>{const r=stage.getBoundingClientRect(),b=o.box&&o.box(k)||[0,0,1,1],w=Math.min(r.width*(b[2]>.97?1:.94)/b[2],Math.max(r.height-136,r.height*.6)*.75/b[3]);return {r,w,h:w/.75,cx:(b[0]+b[2]/2-.5)*w,cy:(b[1]+b[3]/2-.5)*w/.75,bw:b[2],bh:b[3]}},
  size=()=>{const g=geo(i);W=g.w;H=g.h;cx=g.cx;cy=g.cy;bw=g.bw;bh=g.bh;return g.r},
  lay=k=>{const m=pages[k].firstElementChild;if(!m)return;const g=geo(k);m.style.transition='none';m.style.width=g.w+'px';m.style.height=g.h+'px';m.style.transform=`translate(-50%,-50%) translate(${-g.cx}px,${-g.cy}px)`};
 /* the zoom ends at the real size of the full picture; on very fine phone screens a little later, the eye does not see it there */
 const top=()=>{const d=devicePixelRatio||1;return lim((o.src(i).full||1440)/(W*d)*lim(d*.53,1.05,1.6),1.35,5)},mid=()=>Math.min(top(),lim(top()*.62,1.8,3));
 function edge(k){const r=stage.getBoundingClientRect(),mx=Math.max(0,(bw*W*s+32-r.width)/2),my=Math.max(0,(bh*H*s+120-r.height)/2);if(k){x=lim(x,-mx,mx);y=lim(y,-my,my)}return {mx,my}}
 function draw(ani){const m=im();if(!m)return;m.style.transition=ani&&!RM?'transform .26s cubic-bezier(.2,.7,.1,1)':'none';m.style.transform=`translate(-50%,-50%) translate(${x-cx*s}px,${y-cy*s}px) scale(${s/base})`;
  clearTimeout(bakeT);bakeT=setTimeout(bake,ani&&!RM?280:140);ui()}
 function bake(){const m=im();if(!m||dead||pts.size)return;base=s;m.style.transition='none';m.style.width=W*s+'px';m.style.height=H*s+'px';m.style.transform=`translate(-50%,-50%) translate(${x-cx*s}px,${y-cy*s}px)`}
 function ui(){const z=s>1.02,b=q('.zm-z');el.classList.toggle('in',z);if(b.dataset.on!==String(z)){b.dataset.on=z;b.innerHTML=ic(z?'o':'i');b.setAttribute('aria-label',z?T.zout:T.zin)}}
 const pic=k=>{const w=pages[k]&&pages[k].firstElementChild;return w&&w.firstElementChild};
 function put(k,big){const p=pages[k];if(!p)return;let w=p.firstElementChild;const q=o.src(k);
  if(!w){w=document.createElement('div');w.className='zm-i';if(q.low)w.style.backgroundImage=`url("${q.low}")`;const m=new Image();m.alt=k===i?o.alt||'':'';m.draggable=false;m.decoding='async';
   m.onerror=()=>{m.onerror=null;must(q.mid,()=>dead).then(()=>{m.src=q.mid}).catch(()=>{})};m.src=q.mid;w.append(m);p.append(w);lay(k)}
  if(!big||!q.big||w.dataset.big)return;w.dataset.big='…';wait();
  must(q.big,()=>dead||!w.dataset.big,k!==i).then(n=>{if(dead||!w.dataset.big)return;const c=q.cut||[0,0,1,1];n.className='hi';n.alt='';n.draggable=false;n.style.cssText=`left:${c[0]*100}%;top:${c[1]*100}%;width:${c[2]*100}%;height:${c[3]*100}%`;w.append(n);w.dataset.big='ok';
   requestAnimationFrame(()=>n.classList.add('on'));wait();if(k===i&&!weak()){put(i+1,1);put(i-1,1)}}).catch(()=>{})}
 /* the small ring turns while the full picture of this page is on its way */
 function wait(){const w=im();el.classList.toggle('ld',!!w&&w.dataset.big==='…')}
 /* full pictures of far pages are let go: they are heavy for an old phone */
 function free(){pages.forEach((p,k)=>{const w=p.firstElementChild;if(w&&Math.abs(k-i)>1&&w.dataset.big){delete w.dataset.big;const h=w.querySelector('.hi');if(h)h.remove()}})}
 function slide(dx,ani){track.style.transition=ani&&!RM?'transform .3s cubic-bezier(.2,.7,.1,1)':'none';track.style.transform=`translateX(calc(${-100*i}% + ${dx||0}px))`}
 function to(k,ani){k=lim(k,0,o.n-1);if(k!==i){s=1;x=y=0;if(im()){lay(i);pic(i).alt=''}i=k;base=1;size()}
  put(i);slide(0,ani);pic(i).alt=o.alt||'';ui();wait();const n=q('.zm-n');if(n){n.textContent=(i+1)+' / '+o.n;q('[data-z=l]').disabled=i===0;q('[data-z=r]').disabled=i===o.n-1}
  setTimeout(()=>{if(!dead){put(i,1);put(i+1);put(i-1);free()}},ani?320:60)}
 /* zoom so that the point (cx,cy) of the screen stays where it is */
 function zoom(z,cx,cy,ani){const r=stage.getBoundingClientRect(),px=cx-r.left-r.width/2,py=cy-r.top-r.height/2,k=z/s;x=px-(px-x)*k;y=py-(py-y)*k;s=z;edge(1);if(s<=1.02){s=1;x=y=0}draw(ani)}
 function flip(cx,cy){const r=stage.getBoundingClientRect();if(s>1.02)zoom(1,cx,cy,1);else{put(i,1);zoom(mid(),cx==null?r.left+r.width/2:cx,cy==null?r.top+r.height/2:cy,1)}}

 /* fingers and mouse */
 const pts=new Map();let g=null,tap=0,tapX=0,tapY=0;
 const two=()=>{const a=[...pts.values()];return {d:Math.hypot(a[0].x-a[1].x,a[0].y-a[1].y)||1,x:(a[0].x+a[1].x)/2,y:(a[0].y+a[1].y)/2}};
 const start=(e)=>{const c=pts.size>1?two():[...pts.values()][0];g={k:pts.size>1?'pinch':'one',x:c.x,y:c.y,d:c.d,x0:x,y0:y,s0:s,t:e.timeStamp,dx:0,dy:0,way:'',far:g?g.far:0,mouse:e.pointerType==='mouse'}};
 stage.addEventListener('pointerdown',e=>{if(e.button)return;try{stage.setPointerCapture(e.pointerId)}catch(z){}pts.set(e.pointerId,{x:e.clientX,y:e.clientY});if(pts.size===1)g=null;if(pts.size<3)start(e);clearTimeout(bakeT);el.classList.add('used')});
 stage.addEventListener('pointermove',e=>{const p=pts.get(e.pointerId);if(!p||!g)return;p.x=e.clientX;p.y=e.clientY;
  if(g.k==='pinch'){const c=two(),r=stage.getBoundingClientRect(),z=lim(g.s0*c.d/g.d,.8,top()*1.15),px=g.x-r.left-r.width/2,py=g.y-r.top-r.height/2,k=z/g.s0;put(i,1);
   x=c.x-r.left-r.width/2-(px-g.x0)*k;y=c.y-r.top-r.height/2-(py-g.y0)*k;s=z;g.far=99;draw();clearTimeout(bakeT);return}
  g.dx=p.x-g.x;g.dy=p.y-g.y;g.far=Math.max(g.far,Math.hypot(g.dx,g.dy));
  if(s>1.02){x=g.x0+g.dx;y=g.y0+g.dy;const {mx,my}=edge();x=Math.abs(x)>mx?Math.sign(x)*(mx+(Math.abs(x)-mx)*.3):x;y=Math.abs(y)>my?Math.sign(y)*(my+(Math.abs(y)-my)*.3):y;draw();clearTimeout(bakeT);return}
  if(!g.way&&g.far>8)g.way=Math.abs(g.dx)>Math.abs(g.dy)||g.mouse?'x':'y';
  if(g.way==='x'&&!one)slide((i===0&&g.dx>0)||(i===o.n-1&&g.dx<0)?g.dx*.3:g.dx);
  if(g.way==='y'&&g.dy>0){track.style.transition='none';track.style.transform=`translate(calc(${-100*i}% + 0px),${g.dy}px)`;el.style.setProperty('--o',lim(1-g.dy/500,.4,1))}});
 const end=e=>{if(!pts.delete(e.pointerId)||!g)return;const h=g,dt=e.timeStamp-h.t;
  if(pts.size){start(e);return} /* one finger of two is up: the other one goes on moving the picture */
  g=null;const can=e.type==='pointercancel';
  if(h.k==='pinch'||s>1.02&&h.far>8||s<1){if(s>top())zoom(top(),h.x+h.dx,h.y+h.dy,1);else if(s<1.05){s=1;x=y=0;draw(1)}else{edge(1);draw(1)}return}
  if(h.way==='x'){const w=stage.clientWidth,go=!can&&(Math.abs(h.dx)>w*.22||Math.abs(h.dx)>24&&Math.abs(h.dx)/dt>.35);to(go?i-Math.sign(h.dx):i,1);return}
  if(h.way==='y'){if(!can&&(h.dy>110||h.dy>40&&h.dy/dt>.5)){close();return}el.style.removeProperty('--o');slide(0,1);return}
  if(can||h.far>8||dt>500){bake();return}
  /* a tap */
  if(h.mouse){const m=im().getBoundingClientRect();if(e.timeStamp-tap<350){tap=0;return}tap=e.timeStamp; /* a double click counts as one */
   if(s<=1.02&&(e.clientX<m.left||e.clientX>m.right)){close();return}flip(e.clientX,e.clientY);return}
  if(e.timeStamp-tap<320&&Math.hypot(e.clientX-tapX,e.clientY-tapY)<40){tap=0;flip(e.clientX,e.clientY)}else{tap=e.timeStamp;tapX=e.clientX;tapY=e.clientY;bake()}};
 stage.addEventListener('pointerup',end);stage.addEventListener('pointercancel',end);
 stage.addEventListener('wheel',e=>{e.preventDefault();el.classList.add('used');put(i,1);const z=lim(s*Math.exp(-e.deltaY*(e.deltaMode?.05:e.ctrlKey?.01:.0022)),1,top());zoom(z,e.clientX,e.clientY)},{passive:false});
 el.addEventListener('gesturestart',e=>e.preventDefault());
 el.addEventListener('click',e=>{const b=e.target.closest('[data-z]');if(!b)return;e.stopPropagation();el.classList.add('used');({x:close,l:()=>to(i-1,1),r:()=>to(i+1,1),z:()=>flip()})[b.dataset.z]()});
 function key(e){if(e.key==='Escape'){e.preventDefault();e.stopPropagation();close()}
  else if(e.key==='ArrowLeft')to(i-1,1);else if(e.key==='ArrowRight')to(i+1,1);else if(e.key==='+'||e.key==='='){if(s<=1.02)flip()}else if(e.key==='-'){if(s>1.02)flip()}
  else if(e.key==='Tab'){const f=[...el.querySelectorAll('button:not([disabled])')],a=f[0],z=f[f.length-1],c=document.activeElement;if(!f.includes(c)||e.shiftKey&&c===a||!e.shiftKey&&c===z){e.preventDefault();(e.shiftKey?z:a).focus()}}}
 function fit(){size();const m=im();s=1;x=y=0;base=1;pages.forEach((p,k)=>lay(k));slide(0);if(m)ui()}

 /* the phone's Back button closes the viewer, not the page */
 let pushed=false;try{history.pushState({zm:1},'');pushed=true}catch(z){}
 function pop(){pushed=false;close()}
 function close(){if(dead)return;dead=true;clearTimeout(bakeT);removeEventListener('popstate',pop);removeEventListener('resize',fit);document.removeEventListener('keydown',key,true);
  document.documentElement.classList.remove('zm-on');el.classList.remove('up');setTimeout(()=>el.remove(),RM?0:200);on=false;if(pushed)history.back();
  o.done&&o.done(i);if(from&&from.focus&&document.contains(from))from.focus({preventScroll:true})}
 addEventListener('popstate',pop);addEventListener('resize',fit);document.addEventListener('keydown',key,true);
 size();to(i);requestAnimationFrame(()=>requestAnimationFrame(()=>el.classList.add('up')));el.focus({preventScroll:true});
}})();
