const CACHE='gorut-outbreak-ai-final-v185.3';
const ASSETS=[
  './',
  './index.html',
  './premium.css?v=158',
  './favicon.svg',
  './app.js?v=185.2',
  './backend-config.js',
  './mobile.html',
  './mobile-manifest.json',
  './public_survey.html',
  './logo-gorontalo-utara-official.png',
  './logo-surveilans-epidemiologi-official.png'
];
self.addEventListener('install',event=>event.waitUntil((async()=>{
  const cache=await caches.open(CACHE);
  // Cache assets independently: a Cloudflare Access redirect on one optional
  // resource (for example manifest.webmanifest) must not abort SW installation.
  await Promise.all(ASSETS.map(async asset=>{
    try{await cache.add(asset);}catch(error){console.warn('SW precache skipped:',asset,error);}
  }));
  await self.skipWaiting();
})()));
self.addEventListener('activate',event=>event.waitUntil(
  caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('gorut-outbreak-ai-')&&k!==CACHE).map(k=>caches.delete(k))))
    .then(()=>self.clients.claim())
));
self.addEventListener('fetch',event=>{
  if(event.request.method!=='GET')return;
  const url=new URL(event.request.url);
  // Cache only same-origin static site resources. Never cache Supabase/API/CDN responses,
  // which may contain confidential surveillance or patient data.
  if(url.origin!==self.location.origin)return;
  event.respondWith((async()=>{
    try{
      const cached=await caches.match(event.request);
      if(cached)return cached;
      const response=await fetch(event.request);
      if(response&&response.ok){
        const copy=response.clone();
        caches.open(CACHE).then(cache=>cache.put(event.request,copy)).catch(error=>console.warn('SW cache write skipped:',error));
      }
      return response;
    }catch(error){
      const cached=await caches.match(event.request).catch(()=>null);
      if(cached)return cached;
      // Always resolve respondWith() with a real Response, even when both
      // network and CacheStorage fail. This avoids rejected/undefined responses.
      return new Response('Resource temporarily unavailable. Check network or Cloudflare Access.',{
        status:503,
        headers:{'Content-Type':'text/plain; charset=utf-8','Cache-Control':'no-store'}
      });
    }
  })());
});
