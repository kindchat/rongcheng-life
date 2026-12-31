const version="rcweek-2c2e27a6498d11",urls=["./","./index.html","assets/shadow.webp","assets/feet.webp","assets/gingham.webp","assets/sailor.webp","assets/redcoat.webp","assets/paws-cream.webp","assets/paws-mint.webp","assets/head-cream.webp","assets/head-mint.webp","assets/rose.webp","assets/round-amber.webp","assets/round-jade.webp","assets/almond-amber.webp","assets/almond-jade.webp","assets/daisy.webp","assets/ribbon.webp","assets/room.webp","assets/lit.webp","assets/counter.webp","assets/shop.webp","assets/fitting.webp","assets/rabbit.webp","assets/panda.webp","assets/alpaca.webp","assets/boss.webp","assets/visitor.webp","assets/friend.webp","assets/torn.webp","assets/city.webp","assets/lake.webp","assets/lane.webp","assets/dusk.webp","assets/daylight.webp","assets/evening.webp","assets/front-earl-cream.webp","assets/front-earl-mint.webp","assets/front-earr-cream.webp","assets/front-earr-mint.webp","assets/front-head-cream.webp","assets/front-head-mint.webp","assets/lilac.webp","assets/sky.webp","assets/rail.webp","assets/side-almond-amber.webp","assets/side-almond-jade.webp","assets/side-arml-cream.webp","assets/side-arml-mint.webp","assets/side-armr-cream.webp","assets/side-armr-mint.webp","assets/side-daisy.webp","assets/side-earl-cream.webp","assets/side-earl-mint.webp","assets/side-earr-cream.webp","assets/side-earr-mint.webp","assets/side-footl.webp","assets/side-footr.webp","assets/side-gingham.webp","assets/side-head-cream.webp","assets/side-head-mint.webp","assets/side-lilac.webp","assets/side-redcoat.webp","assets/side-ribbon.webp","assets/side-rose.webp","assets/side-round-amber.webp","assets/side-round-jade.webp","assets/side-sailor.webp","assets/side-sky.webp"];
self.addEventListener('install',e=>e.waitUntil(caches.open(version).then(c=>c.addAll(urls.map(u=>new Request(new URL(u,self.registration.scope),{cache:'reload'})))).then(()=>self.skipWaiting())))
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 for(const k of await caches.keys())if(k.startsWith('rcweek-')&&k!==version)await caches.delete(k)
 await self.clients.claim()
})()))
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET'||!e.request.url.startsWith(self.registration.scope))return
 e.respondWith(caches.open(version).then(async c=>(await c.match(e.request))||fetch(e.request).catch(err=>{
  if(e.request.mode==='navigate')return c.match('./index.html')
  throw err
 })))
})
