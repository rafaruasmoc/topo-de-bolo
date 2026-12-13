const C='topo-v3',F=['./','index.html','manifest.json','icon-192.png','icon-512.png','jspdf.umd.min.js','ort.wasm.min.js'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))));self.clients.claim()});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
  e.respondWith(caches.open(C).then(async c=>{
    if(u.pathname.endsWith('.html')||u.pathname.endsWith('/')){try{const r=await fetch(e.request);c.put(e.request,r.clone());return r}catch(_){return (await c.match(e.request))||c.match('index.html')}}
    const hit=await c.match(e.request);if(hit)return hit;const r=await fetch(e.request);if(r.ok)c.put(e.request,r.clone());return r}))});
