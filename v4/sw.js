/* Old Money Club: keeps the shop open on weak internet.
   It only keeps the shop's own files (page, script, styles, data, photos, fonts).
   It never handles the owner page, orders or any database call. */
const V='omc-v4-11',SCOPE=new URL(self.registration.scope).pathname;
const CORE=/\.(?:html|js|css|webmanifest)$/,KEEP=/\.(?:webp|avif|svg|png|woff2)$/,BIG=/-[xz]\.avif$/; /* BIG: the full pictures are never kept, they would fill the phone */
const own=s=>/\/owner(?:\.[a-z]+)?(?:[?#]|$)/.test(s||''); /* the owner page, with or without .html in the address */
/* oldmoneyclub.uz answers index.html with a redirect to the folder. A browser refuses to show a page kept that way, so a clean copy is kept */
const clean=async r=>r.redirected?new Response(await r.blob(),{status:r.status,headers:r.headers}):r;
const put=(e,q,r)=>{if(r&&r.status===200&&r.type==='basic'){const c=r.clone(),w=caches.open(V).then(k=>k.put(q,c)).catch(()=>{});try{e.waitUntil(w)}catch(x){}}return r};

self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil((async()=>{
  const k=await caches.open(V),r=await clean(await fetch('index.html',{cache:'no-cache'}));if(!r.ok)return;
  const html=await r.clone().text();await k.put('index.html',r);
  const list=[...new Set([...html.matchAll(/(?:href|src)="([^"#:]+\.(?:css|js|svg|woff2|webmanifest|png)(?:\?[^"]*)?)"/g)].map(m=>m[1]))].filter(u=>!own('/'+u));
  await Promise.all(list.map(async u=>{try{const x=await fetch(u);if(!x.ok)return;
    if(/\.css(?:\?|$)/.test(u)){const css=await x.clone().text();await Promise.all([...new Set([...css.matchAll(/url\(["']?([^"')]+\.woff2)["']?\)/g)].map(m=>m[1]))].map(f=>fetch(f).then(y=>y.ok&&k.put(f,y)).catch(()=>{})))}
    await k.put(u,x)}catch(x){}}));
})().catch(()=>{}))});

self.addEventListener('activate',e=>e.waitUntil((async()=>{
  for(const n of await caches.keys())if(n.startsWith('omc-v4-')&&n!==V)await caches.delete(n);
  await self.clients.claim();
})()));

/* page, script, styles, data: the newest from the network; the kept copy if the network is down or slower than 3 s */
function fresh(e){const q=e.request;return (async()=>{
  const k=await caches.open(V),hit=await k.match(q)||(q.mode==='navigate'&&!/\/app\//.test(q.url)?await k.match('index.html'):undefined);
  const net=fetch(q).then(r=>put(e,q,r));
  if(!hit)return net;
  e.waitUntil(net.catch(()=>{}));
  return Promise.race([net.catch(()=>hit),new Promise(r=>setTimeout(()=>r(hit),3000))]);
})()}
/* photos and logo: the kept copy shows at once and is refreshed behind it, so a photo saved again
   under the same file name reaches the phone from the second view. Fonts never change: kept copy only. */
function kept(e){const q=e.request;return (async()=>{
  const k=await caches.open(V),hit=await k.match(q);
  if(hit&&/\.woff2$/.test(new URL(q.url).pathname))return hit;
  const net=fetch(q).then(r=>put(e,q,r));
  /* no network: the small copy of the same photo is better than no photo */
  if(!hit)return net.catch(async x=>{const s=await k.match(q.url.replace(/-(?:m|l)\.avif$/,'-s.avif'));if(s)return s;throw x});
  e.waitUntil(net.catch(()=>{}));
  return hit;
})()}

self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET')return;const u=new URL(q.url);
  if(u.origin!==location.origin||!u.pathname.startsWith(SCOPE)||own(u.pathname)||own(q.referrer))return;
  if(q.mode==='navigate'||CORE.test(u.pathname))e.respondWith(fresh(e));
  else if(KEEP.test(u.pathname)&&!BIG.test(u.pathname))e.respondWith(kept(e));
});

/* the shop page sends the list of small catalogue photos; they are fetched one by one in the background */
self.addEventListener('message',e=>{const w=e.data&&e.data.warm;if(!Array.isArray(w))return;e.waitUntil((async()=>{
  const k=await caches.open(V);
  for(const u of w.slice(0,400)){if(typeof u!=='string'||!/^img\/[\w-]+\.(?:webp|avif)$/.test(u)||await k.match(u))continue;
    try{const r=await fetch(u);if(r.ok)await k.put(u,r)}catch(x){return}}
})())});
