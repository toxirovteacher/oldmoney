/* Old Money Club: shows the shop's messages about an order on the phone.
   It keeps no files and handles no page of the shop. */
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('push',e=>{let d={};try{d=e.data.json()}catch(x){}
  e.waitUntil(self.registration.showNotification(d.title||'Old Money Club',{body:d.body||'',tag:d.tag||'omc',renotify:true,icon:'../icons/icon-192.png',badge:'../icons/badge.png',data:{url:d.url||''}}))});
/* a tap opens the app on the order; an app that is already open comes to the front */
self.addEventListener('notificationclick',e=>{e.notification.close();const u=e.notification.data&&e.notification.data.url||'';
  e.waitUntil((async()=>{let t;try{t=new URL(u)}catch(x){return}if(t.origin!==location.origin)return;
    for(const c of await self.clients.matchAll({type:'window',includeUncontrolled:true})){const k=new URL(c.url);
      if(k.pathname===t.pathname){c.postMessage({go:t.hash});return c.focus()}}
    return self.clients.openWindow(u)})())});
