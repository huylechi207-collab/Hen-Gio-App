const C='hen-gio-v3',F=["./", "oswald-latin-500-normal.woff2", "index.html", "manifest.json", "oswald-latin-700-normal.woff2", "icon-192.png", "oswald-vietnamese-500-normal.woff2", "icon-512.png", "oswald-vietnamese-700-normal.woff2"];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('hen-gio-')&&n!==C).map(n=>caches.delete(n)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request)))); 
