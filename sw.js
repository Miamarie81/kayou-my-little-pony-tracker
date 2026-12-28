const CACHE="pony-vault-v3-20261228-binder1";
const ASSETS=["./","./index.html","./vault-v3.css","./vault-v3.js","./visual-match.js","./visual-index-manifest.json","./manifest.webmanifest","./icon-192.png","./icon-512.png","./catalog.json","./catalog-cn.json"];
self.addEventListener("install",event=>event.waitUntil(caches.open(CACHE).then(cache=>Promise.allSettled(ASSETS.map(url=>cache.add(url)))).then(()=>self.skipWaiting())));
self.addEventListener("activate",event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith("pony-vault-")&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",event=>{
 const url=new URL(event.request.url),scope=new URL(self.registration.scope);
 if(event.request.method!=="GET"||url.origin!==scope.origin||!url.pathname.startsWith(scope.pathname))return;
 const navigation=event.request.mode==="navigate";const relative="./"+url.pathname.slice(scope.pathname.length);
 if(!navigation&&!ASSETS.includes(relative)&&!/^\.\/visual-index-[0-9]{2}\.json$/.test(relative))return;
 event.respondWith((async()=>{const cache=await caches.open(CACHE);
   try{const response=await fetch(event.request);if(response.ok){await cache.put(navigation?"./":relative,response.clone());return response}if(response.status!==404)return response}
   catch(e){}
   return await cache.match(navigation?"./":relative)||await cache.match(relative)||new Response("Offline. Reconnect to load the Card Vault.",{status:503,headers:{"Content-Type":"text/plain"}});
 })());
});
