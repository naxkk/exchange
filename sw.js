// Bump this number whenever you upload a new version of the app
const V='fx-v1',FILES=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','icon-180.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!=V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{if(e.request.method!='GET')return;
 e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(c=>{
  const n=fetch(e.request).then(r=>{if(r&&r.ok){const y=r.clone();caches.open(V).then(x=>x.put(e.request,y))}return r}).catch(()=>c);
  return c||n}))});
