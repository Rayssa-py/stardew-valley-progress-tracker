// Não armazenar páginas autenticadas, respostas da API, tokens ou dados de fazenda.
const CACHE="stardew-tracker-public-v18";
const OFFLINE=new URL("offline.html",self.registration.scope).href;
self.addEventListener("install",e=>e.waitUntil(caches.open(CACHE).then(c=>c.add(OFFLINE)).then(()=>self.skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith("stardew-tracker-public-")&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",e=>{if(e.request.mode!=="navigate"||e.request.method!=="GET"||!e.request.url.startsWith(self.registration.scope))return;e.respondWith(fetch(e.request).catch(()=>caches.match(OFFLINE)))});

