const C='kidsched-v1';
const SHELL=['./','index.html','manifest.webmanifest','config.js','icons/icon-192.png','icons/icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(SHELL)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))));self.clients.claim()});
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET'||u.hostname.endsWith('googleapis.com')&&!u.hostname.startsWith('fonts'))return;
  e.respondWith(caches.open(C).then(async c=>{
    try{const r=await fetch(e.request);if(r.ok||r.type==='opaque')c.put(e.request,r.clone());return r}
    catch(err){const hit=await c.match(e.request);if(hit)return hit;throw err}
  }));
});
