self.addEventListener('install',()=>self.skipWaiting())
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()))
self.addEventListener('fetch',e=>{if(e.request.mode==='navigate')e.respondWith(fetch(e.request).catch(()=>new Response('<meta charset=utf-8><body dir=rtl style="background:#071729;color:white;text-align:center;padding:20vh;font:22px sans-serif">تحتاج اتصال بالإنترنت لفتح المنصة<br><a style="color:orange" href="/hq/">إعادة المحاولة</a>',{headers:{'Content-Type':'text/html;charset=UTF-8'}})))})
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(self.clients.openWindow('/hq/'))})

self.addEventListener('push',e=>e.waitUntil(self.registration.showNotification('IEEE CS IU',{body:'تحديث في المنصة · Workspace update',tag:'iu-update'})))
