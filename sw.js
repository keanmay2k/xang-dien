const P='xangdien-',V=P+'3e6f1792';
const A=['./', 'fonts/hanken-grotesk-latin-ext-wght-normal.woff2', 'fonts/hanken-grotesk-latin-wght-normal.woff2', 'fonts/hanken-grotesk-vietnamese-wght-normal.woff2', 'icon-180.png', 'icon-192.png', 'icon-512.png', 'index.html', 'manifest.webmanifest'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(A.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith(P)&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;e.respondWith(caches.open(V).then(c=>c.match(e.request,{ignoreSearch:true})).then(r=>r||fetch(e.request)))});
