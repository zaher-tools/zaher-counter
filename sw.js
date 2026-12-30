// Zaher Counter: keeps the tool on the phone so it opens with no internet.
// To update the tool, just upload a new index.html.
// If the icons or manifest.json change, also change this number so phones load them again: 3
const BOX='box-counter',FILES=['index.html','manifest.json','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(BOX).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET'||u.origin!==location.origin||u.searchParams.has('u'))return; // update checks go to the internet
  const name=e.request.mode==='navigate'?'index.html':u.pathname.split('/').pop();
  if(!FILES.includes(name))return;
  e.respondWith(caches.open(BOX).then(async c=>{
    const saved=await c.match(name);if(saved)return saved;
    const r=await fetch(e.request);if(r.ok)await c.put(name,r.clone());return r;
  }));
});
