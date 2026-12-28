// Fonctionnement hors ligne : le réseau d'abord (pour recevoir les mises à jour), la copie locale sinon.
const C='su-v3',F=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','apple-touch-icon.png','splash.jpg'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('su-')&&n!==C).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
const garder=(q,r)=>{if(r.ok||r.type==='opaque'){const x=r.clone();caches.open(C).then(c=>c.put(q,x))}return r};
self.addEventListener('fetch',e=>{const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
if(u.origin===location.origin)e.respondWith(fetch(q,{cache:'no-cache'}).then(r=>garder(q,r)).catch(()=>caches.match(q,{ignoreSearch:true}).then(m=>m||caches.match('./'))));
else if(/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname))e.respondWith(caches.match(q).then(m=>m||fetch(q).then(r=>garder(q,r))));
});
