/* CBT SD - service worker: cache cangkang aplikasi saja, data ujian & ntfy selalu network. */
const CACHE='cbt-sd-v1';
const CORE=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET') return;
  if(u.hostname.includes('ntfy.sh')) return; // data ujian/log: jangan di-cache
  if(u.origin===location.origin){
    e.respondWith(fetch(e.request).then(r=>{const c=r.clone(); caches.open(CACHE).then(cache=>cache.put(e.request,c)); return r;}).catch(()=>caches.match(e.request).then(r=>r||caches.match('./index.html'))));
  }
});
