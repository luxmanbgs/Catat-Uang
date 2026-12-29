const C='catat-uang-v5',A=['./','index.html','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png','icon-maskable-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(A)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>clients.claim())));
// Cache dulu (buka instan), lalu perbarui di belakang. Versi baru tampil pada pembukaan berikutnya.
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
const net=fetch(r.url,{cache:'no-cache'}).then(async res=>{if(res.status===200){const c=await caches.open(C);await c.put(r,res.clone())}return res});
e.waitUntil(net.catch(()=>{}));
e.respondWith(caches.match(r).then(m=>m||net.catch(()=>(r.mode==='navigate'?caches.match('index.html'):Promise.resolve()).then(x=>x||Response.error()))))});
