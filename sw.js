/* Standalone 3D demo scope only. Never intercept the original 2D game's path. */
const VERSION='5';
const PREFIX='summoners3d-offline-';const CACHE=PREFIX+VERSION;
const root=new URL('./',self.registration.scope);
const versioned=['mobile-shell.css','mobile-shell.js','catacombs-key-art.webp','index.js','index.engine.gzdata','index.pck'];
const fixed=['index.audio.worklet.js','index.audio.position.worklet.js','index.icon.png','index.apple-touch-icon.png','index.png','manifest.webmanifest','icon-192.png','icon-512.png'];
const assets=[new URL('./',root).href,...versioned.map(n=>new URL(n+'?v='+VERSION,root).href),...fixed.map(n=>new URL(n,root).href)];
self.addEventListener('install',event=>event.waitUntil((async()=>{const cache=await caches.open(CACHE);await cache.addAll(assets);await self.skipWaiting();})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{for(const key of await caches.keys())if(key.startsWith(PREFIX)&&key!==CACHE)await caches.delete(key);await self.clients.claim();})()));
self.addEventListener('fetch',event=>{
 const req=event.request,u=new URL(req.url);if(req.method!=='GET'||u.origin!==root.origin||!u.pathname.startsWith(root.pathname))return;
 if(req.mode==='navigate'){
  event.respondWith((async()=>{const cache=await caches.open(CACHE);try{const result=await fetch(req,{cache:"no-store"});if(result.ok)return result;const cached=await cache.match(root.href);return cached||result;}catch(e){const cached=await cache.match(root.href);if(cached)return cached;throw e;}})());return;
 }
 if(!assets.includes(req.url))return;
 event.respondWith((async()=>{const cache=await caches.open(CACHE);let hit=await cache.match(req);if(hit)return hit;const res=await fetch(req);if(res.ok)await cache.put(req,res.clone());return res;})());
});
