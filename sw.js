const V='arcanova-6d10e45d',F='arcanova-fonts',CORE=["./", "apple-touch-icon.png", "fonts/figtree-latin-400-normal.woff2", "fonts/figtree-latin-600-normal.woff2", "fonts/figtree-latin-700-normal.woff2", "fonts/playfair-display-latin-600-italic.woff2", "fonts/playfair-display-latin-600-normal.woff2", "fonts/playfair-display-latin-700-normal.woff2", "icon-192.png", "icon-512.png", "icon-maskable.png", "index.html", "manifest.webmanifest", "vendor/jszip/3.10.1/jszip.min.js", "vendor/mammoth/1.6.0/mammoth.browser.min.js", "vendor/pdf.js/3.11.174/pdf.min.js", "vendor/pdf.js/3.11.174/pdf.worker.min.js"];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('arcanova-')&&n!=V&&n!=F).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const q=e.request,u=new URL(q.url);if(q.method!='GET')return;
 if(/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname))return e.respondWith(caches.open(F).then(async c=>await c.match(q)||fetch(q).then(r=>{c.put(q,r.clone());return r})));
 if(u.origin!=location.origin)return;
 if(q.mode=='navigate')return e.respondWith(fetch(q).catch(()=>caches.match('index.html')));
 e.respondWith(caches.match(q).then(r=>r||fetch(q)))});
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(clients.matchAll({type:'window'}).then(a=>a[0]?a[0].focus():clients.openWindow('./')))});
