/* Only public offline viewer files. Never cache auth, API, configuration, HTML app or photos. */
const scope=new URL(self.registration.scope);
const PREFIX='diecast-offline:'+scope.pathname+':';
const CACHE=PREFIX+'v100rc7preview1';
const ASSETS=['offline.html','offline-crypto.js','offline-view.js','offline-premium.css','assets/logo.svg','assets/icon-192.png','assets/icon-512.png'];
const urls=new Set(ASSETS.map(p=>new URL(p,scope).href));
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const cache=await caches.open(CACHE);
 await cache.addAll([...urls].map(url=>new Request(url,{cache:'reload'})));
 await self.skipWaiting();
})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 // Legacy caches were named diecast-public-vNNN. No other cache names are touched.
 const keys=await caches.keys();await Promise.all(keys.filter(k=>(k.startsWith(PREFIX)&&k!==CACHE)||/^diecast-public-v\d+$/.test(k)).map(k=>caches.delete(k)));
 await self.clients.claim();
})()));
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET')return;
 const url=new URL(e.request.url);if(url.origin!==scope.origin||!url.pathname.startsWith(scope.pathname))return;
 const rel=url.pathname.slice(scope.pathname.length), canonical=new URL(url.pathname,scope).href;
 if(urls.has(canonical)){
  // A coherent, versioned offline viewer; do not mix old HTML and new scripts.
  e.respondWith(caches.open(CACHE).then(async c=>(await c.match(canonical))||fetch(e.request)));return;
 }
 if(e.request.mode==='navigate'&&['','index.html'].includes(rel)){
  e.respondWith(fetch(e.request,{cache:'no-cache'}).catch(async()=>{const c=await caches.open(CACHE);return (await c.match(new URL('offline.html',scope).href))||new Response('Sin conexión. Abre Diecast Garage con internet primero.',{status:503,headers:{'Content-Type':'text/plain;charset=utf-8'}});}));
 }
});
