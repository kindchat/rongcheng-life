const version="rcweek-718b103e9bbf49",urls=["./","./index.html","assets/shadow.webp","assets/feet.webp","assets/gingham.webp","assets/sailor.webp","assets/redcoat.webp","assets/paws-cream.webp","assets/paws-mint.webp","assets/head-cream.webp","assets/head-mint.webp","assets/rose.webp","assets/round-amber.webp","assets/round-jade.webp","assets/almond-amber.webp","assets/almond-jade.webp","assets/daisy.webp","assets/ribbon.webp","assets/room.webp","assets/lit.webp","assets/counter.webp","assets/shop.webp","assets/fitting.webp","assets/rabbit.webp","assets/panda.webp","assets/alpaca.webp","assets/boss.webp","assets/visitor.webp","assets/friend.webp","assets/torn.webp","assets/city.webp","assets/lake.webp","assets/lane.webp","assets/dusk.webp"];
self.addEventListener('install',e=>e.waitUntil(caches.open(version).then(c=>c.addAll(urls))))
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 for(const k of await caches.keys())if(k.startsWith('rcweek-')&&k!==version)await caches.delete(k)
 await self.clients.claim()
})()))
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET'||!e.request.url.startsWith(self.registration.scope))return
 e.respondWith(caches.open(version).then(async c=>(await c.match(e.request))||fetch(e.request)))
})
