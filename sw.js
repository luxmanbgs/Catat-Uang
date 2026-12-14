const C='catat-uang-v4',A=['./','index.html','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png','icon-maskable-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(A)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>clients.claim())));
// Network-first; hanya respons 200 yang disimpan (error/206 tidak ikut tersimpan). Offline: ambil dari cache, navigasi jatuh ke index.html.
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
e.respondWith(fetch(r).then(res=>{if(res.status===200){const c=res.clone();e.waitUntil(caches.open(C).then(x=>x.put(r,c)))}return res})
.catch(()=>caches.match(r).then(m=>m||(r.mode==='navigate'?caches.match('index.html'):null)).then(m=>m||Response.error())))});
