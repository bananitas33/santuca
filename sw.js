// Service worker mínimo: permite que Android instale la página como app.
// No guarda nada en caché; el inventario siempre se carga en vivo.
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function () {});
