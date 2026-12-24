/* Standalone 3D demo scope only. Never intercept the original 2D game's path. */
const VERSION='10';
const PREFIX='summoners3d-offline-';const CACHE=PREFIX+VERSION;
const root=new URL('./',self.registration.scope);
const versioned=['mobile-shell.css','mobile-shell.js','original-menu.webp','original-logo.webp','index.js','index.engine.gzdata','index.pck'];
const fixed=['index.audio.worklet.js','index.audio.position.worklet.js','index.icon.png','index.apple-touch-icon.png','index.png','manifest.webmanifest','icon-192.png','icon-512.png'];
const launchURL=new URL('./?v='+VERSION,root).href;
const assets=[launchURL,...versioned.map(n=>new URL(n+'?v='+VERSION,root).href),...fixed.map(n=>new URL(n,root).href)];
self.addEventListener('install',event=>event.waitUntil((async()=>{const cache=await caches.open(CACHE);await cache.addAll(assets.map(url=>new Request(url,{cache:'reload'})));const page=await cache.match(launchURL);if(!page||!(await page.text()).includes('mobile-shell.js?v='+VERSION))throw Error('Incorrect launch version');await self.skipWaiting();})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{for(const key of await caches.keys())if(key.startsWith(PREFIX)&&key!==CACHE)await caches.delete(key);await self.clients.claim();})()));
// A playable page alone is not evidence of offline readiness. Check the
// current, activated worker's complete exact asset set in Cache Storage.
self.addEventListener('message',event=>{
 if(event.data?.type!=='SUMMONERS_OFFLINE_STATUS'||!event.ports[0])return;
 event.waitUntil((async()=>{
  let ready=false;
  try{
   const names=await caches.keys();
   if(names.includes(CACHE)){
    const cache=await caches.open(CACHE);
    ready=(await Promise.all(assets.map(async url=>{const res=await cache.match(url);return !!res&&res.ok&&(url!==launchURL||(await res.text()).includes('mobile-shell.js?v='+VERSION));}))).every(Boolean);
   }
  }catch(e){}
  event.ports[0].postMessage({version:VERSION,ready});
 })());
});
self.addEventListener('fetch',event=>{
 const req=event.request,u=new URL(req.url);if(req.method!=='GET'||u.origin!==root.origin||!u.pathname.startsWith(root.pathname))return;
 if(req.mode==='navigate'){
  event.respondWith((async()=>{const cache=await caches.open(CACHE);try{const result=await fetch(req,{cache:"no-store"});if(result.ok)return result;const cached=await cache.match(launchURL);return cached||result;}catch(e){const cached=await cache.match(launchURL);if(cached)return cached;throw e;}})());return;
 }
 if(!assets.includes(req.url))return;
 event.respondWith((async()=>{const cache=await caches.open(CACHE);let hit=await cache.match(req);if(hit)return hit;const res=await fetch(req);if(res.ok)await cache.put(req,res.clone());return res;})());
});
