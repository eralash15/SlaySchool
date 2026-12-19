// Минимальный сервис-воркер: нужен, чтобы сайт можно было установить как приложение.
// Ничего не кэширует, поэтому обновления сайта доходят сразу.
self.addEventListener("install",()=>self.skipWaiting());
self.addEventListener("activate",e=>e.waitUntil(self.clients.claim()));
self.addEventListener("fetch",()=>{});
