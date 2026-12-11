"use strict";
/* Service worker de «El Observatorio del Futuro».
   Guarda en caché la propia página y sus recursos para que la app
   abra sin conexión tras la primera visita:
   - La página (documentos de navegación): primero la red, para recoger
     versiones nuevas, y si la red falla, la copia guardada.
   - El resto de recursos (iconos, imagen, manifiesto, librerías):
     primero la caché y se refrescan en segundo plano.
   Nota técnica: un service worker solo controla las páginas situadas
   bajo su propia ruta. Para que cubra toda la app al publicar el juego
   en un alojamiento propio, este mismo archivo debe servirse desde la
   raíz del sitio (como /sw.js) y registrarse desde ahí. */
var CACHE = "observatorio-futuro-v19";
var CORE = [
  "../index.html",
  "../",
  "./manifest.webmanifest",
  "./icon-192.png",
  "./icon-512.png",
  "./icon-maskable-512.png",
  "./apple-touch-icon.png",
  "./logo-game.jpg",
  "./logo-astra.png",
  "./observatory-hero.webp",
  "./bg-terrace.jpg",
  "./bg-terrace-hq.webp",
  "./bg-world.jpg",
  "./bg-world-hq.webp",
  "./room-vestibulo-hq.webp",
  "./room-patio-hq.webp",
  "./room-biblioteca-hq.webp",
  "./room-valores-hq.webp",
  "./room-taller-hq.webp",
  "./room-galeria-hq.webp",
  "./room-mirador-hq.webp",
  "./room-torre-hq.webp",
  "./room-pasiones-hq.webp",
  "./bg-world-sunset.webp",
  "./bg-world-night.webp",
  "./bg-world-dawn.webp",
  "./bg-claustro.webp",
  "./story-cerrado.webp",
  "./story-mapa-roto.webp",
  "./story-amanecer.webp",
  "./story-llegada.webp",
  "./story-brujula.webp",
  "./sala10-cupula.webp",
  "./room-rincon.webp",
  "./room-final.webp",
  "./audio/narr-historia.mp3",
  "./audio/narr-mentor-intro.mp3",
  "./audio/narr-sala-1.mp3",
  "./audio/narr-sala-2.mp3",
  "./audio/narr-sala-3.mp3",
  "./audio/narr-sala-4.mp3",
  "./audio/narr-sala-5.mp3",
  "./audio/narr-sala-6.mp3",
  "./audio/narr-sala-7.mp3",
  "./audio/narr-sala-8.mp3",
  "./audio/narr-sala-9.mp3",
  "./audio/narr-cierre.mp3",
  "./audio/narr-en-historia.mp3",
  "./audio/narr-en-mentor-intro.mp3",
  "./audio/narr-en-sala-1.mp3",
  "./audio/narr-en-sala-2.mp3",
  "./audio/narr-en-sala-3.mp3",
  "./audio/narr-en-sala-4.mp3",
  "./audio/narr-en-sala-5.mp3",
  "./audio/narr-en-sala-6.mp3",
  "./audio/narr-en-sala-7.mp3",
  "./audio/narr-en-sala-8.mp3",
  "./audio/narr-en-sala-9.mp3",
  "./audio/narr-en-cierre.mp3",
  "./audio/narr-latam-historia.mp3",
  "./audio/narr-latam-mentor-intro.mp3",
  "./audio/narr-latam-sala-1.mp3",
  "./audio/narr-latam-sala-2.mp3",
  "./audio/narr-latam-sala-3.mp3",
  "./audio/narr-latam-sala-4.mp3",
  "./audio/narr-latam-sala-5.mp3",
  "./audio/narr-latam-sala-6.mp3",
  "./audio/narr-latam-sala-7.mp3",
  "./audio/narr-latam-sala-8.mp3",
  "./audio/narr-latam-sala-9.mp3",
  "./audio/narr-latam-cierre.mp3",
  "./audio/narr-pt-historia.mp3",
  "./audio/narr-pt-mentor-intro.mp3",
  "./audio/narr-pt-sala-1.mp3",
  "./audio/narr-pt-sala-2.mp3",
  "./audio/narr-pt-sala-3.mp3",
  "./audio/narr-pt-sala-4.mp3",
  "./audio/narr-pt-sala-5.mp3",
  "./audio/narr-pt-sala-6.mp3",
  "./audio/narr-pt-sala-7.mp3",
  "./audio/narr-pt-sala-8.mp3",
  "./audio/narr-pt-sala-9.mp3",
  "./audio/narr-pt-cierre.mp3",
  "./audio/narr-fr-historia.mp3",
  "./audio/narr-fr-mentor-intro.mp3",
  "./audio/narr-fr-sala-1.mp3",
  "./audio/narr-fr-sala-2.mp3",
  "./audio/narr-fr-sala-3.mp3",
  "./audio/narr-fr-sala-4.mp3",
  "./audio/narr-fr-sala-5.mp3",
  "./audio/narr-fr-sala-6.mp3",
  "./audio/narr-fr-sala-7.mp3",
  "./audio/narr-fr-sala-8.mp3",
  "./audio/narr-fr-sala-9.mp3",
  "./audio/narr-fr-cierre.mp3",
  "./audio/narr-var-e1.mp3",
  "./audio/narr-var-e2.mp3",
  "./audio/narr-var-e3.mp3",
  "./audio/narr-var-e4.mp3",
  "./audio/narr-var-e5.mp3",
  "./audio/narr-var-e6.mp3",
  "./audio/narr-var-e7.mp3",
  "./audio/narr-var-e8.mp3",
  "./audio/narr-var-d1.mp3",
  "./audio/narr-var-d2.mp3",
  "./audio/narr-var-d3.mp3",
  "./audio/narr-var-d4.mp3",
  "./audio/narr-var-d5.mp3",
  "./audio/narr-var-d6.mp3",
  "./audio/narr-var-d7.mp3",
  "./audio/narr-var-d8.mp3",
  "./audio/narr-latam-var-e1.mp3",
  "./audio/narr-latam-var-e2.mp3",
  "./audio/narr-latam-var-e3.mp3",
  "./audio/narr-latam-var-e4.mp3",
  "./audio/narr-latam-var-e5.mp3",
  "./audio/narr-latam-var-e6.mp3",
  "./audio/narr-latam-var-e7.mp3",
  "./audio/narr-latam-var-e8.mp3",
  "./audio/narr-latam-var-d1.mp3",
  "./audio/narr-latam-var-d2.mp3",
  "./audio/narr-latam-var-d3.mp3",
  "./audio/narr-latam-var-d4.mp3",
  "./audio/narr-latam-var-d5.mp3",
  "./audio/narr-latam-var-d6.mp3",
  "./audio/narr-latam-var-d7.mp3",
  "./audio/narr-latam-var-d8.mp3",
  "./audio/narr-en-var-e1.mp3",
  "./audio/narr-en-var-e2.mp3",
  "./audio/narr-en-var-e3.mp3",
  "./audio/narr-en-var-e4.mp3",
  "./audio/narr-en-var-e5.mp3",
  "./audio/narr-en-var-e6.mp3",
  "./audio/narr-en-var-e7.mp3",
  "./audio/narr-en-var-e8.mp3",
  "./audio/narr-en-var-d1.mp3",
  "./audio/narr-en-var-d2.mp3",
  "./audio/narr-en-var-d3.mp3",
  "./audio/narr-en-var-d4.mp3",
  "./audio/narr-en-var-d5.mp3",
  "./audio/narr-en-var-d6.mp3",
  "./audio/narr-en-var-d7.mp3",
  "./audio/narr-en-var-d8.mp3",
  "./audio/narr-pt-var-e1.mp3",
  "./audio/narr-pt-var-e2.mp3",
  "./audio/narr-pt-var-e3.mp3",
  "./audio/narr-pt-var-e4.mp3",
  "./audio/narr-pt-var-e5.mp3",
  "./audio/narr-pt-var-e6.mp3",
  "./audio/narr-pt-var-e7.mp3",
  "./audio/narr-pt-var-e8.mp3",
  "./audio/narr-pt-var-d1.mp3",
  "./audio/narr-pt-var-d2.mp3",
  "./audio/narr-pt-var-d3.mp3",
  "./audio/narr-pt-var-d4.mp3",
  "./audio/narr-pt-var-d5.mp3",
  "./audio/narr-pt-var-d6.mp3",
  "./audio/narr-pt-var-d7.mp3",
  "./audio/narr-pt-var-d8.mp3",
  "./audio/narr-fr-var-e1.mp3",
  "./audio/narr-fr-var-e2.mp3",
  "./audio/narr-fr-var-e3.mp3",
  "./audio/narr-fr-var-e4.mp3",
  "./audio/narr-fr-var-e5.mp3",
  "./audio/narr-fr-var-e6.mp3",
  "./audio/narr-fr-var-e7.mp3",
  "./audio/narr-fr-var-e8.mp3",
  "./audio/narr-fr-var-d1.mp3",
  "./audio/narr-fr-var-d2.mp3",
  "./audio/narr-fr-var-d3.mp3",
  "./audio/narr-fr-var-d4.mp3",
  "./audio/narr-fr-var-d5.mp3",
  "./audio/narr-fr-var-d6.mp3",
  "./audio/narr-fr-var-d7.mp3",
  "./audio/narr-fr-var-d8.mp3",
  "./audio/music-main.mp3",
  "./audio/music-main-b.mp3",
  "./audio/music-room0.mp3",
  "./audio/music-room0-b.mp3",
  "./audio/music-room1.mp3",
  "./audio/music-room1-b.mp3",
  "./audio/music-room2.mp3",
  "./audio/music-room2-b.mp3",
  "./audio/music-room3.mp3",
  "./audio/music-room3-b.mp3",
  "./audio/music-room4.mp3",
  "./audio/music-room4-b.mp3",
  "./audio/music-room5.mp3",
  "./audio/music-room5-b.mp3",
  "./audio/music-room6.mp3",
  "./audio/music-room6-b.mp3",
  "./audio/music-room7.mp3",
  "./audio/music-room7-b.mp3",
  "./audio/music-passions.mp3",
  "./audio/music-passions-b.mp3",
  "./audio/music-final.mp3",
  "./audio/music-final-b.mp3",
  "./audio/sfx-key.mp3",
  "./audio/sfx-piece.mp3",
  "./audio/sfx-badge.mp3",
  "./audio/sfx-level.mp3",
  "./audio/sfx-click.mp3",
];
self.addEventListener("install", function (event) {
  event.waitUntil(
    caches.open(CACHE).then(function (cache) {
      /* Cada recurso se guarda por separado: si uno falla, los demás
         (incluida la propia página) quedan igualmente en caché. */
      return Promise.all(CORE.map(function (url) {
        return cache.add(url).catch(function () { return null; });
      }));
    }).then(function () { return self.skipWaiting(); })
  );
});
self.addEventListener("activate", function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.map(function (key) { return key === CACHE ? null : caches.delete(key); }));
    }).then(function () { return self.clients.claim(); })
  );
});
function esDocumento(event) {
  return event.request.mode === "navigate" ||
    (event.request.headers.get("accept") || "").indexOf("text/html") !== -1;
}
self.addEventListener("fetch", function (event) {
  if (event.request.method !== "GET") return;
  if (esDocumento(event)) {
    /* Página: red primero (versión fresca); sin conexión, la copia
       guardada de la propia página. */
    event.respondWith(
      fetch(event.request).then(function (res) {
        if (res && res.status === 200) {
          var copy = res.clone();
          caches.open(CACHE).then(function (cache) { cache.put("../index.html", copy); });
        }
        return res;
      }).catch(function () {
        return caches.match(event.request).then(function (hit) {
          return hit || caches.match("../index.html");
        });
      })
    );
    return;
  }
  /* Recursos: caché primero y refresco en segundo plano. */
  event.respondWith(
    caches.match(event.request).then(function (hit) {
      var red = fetch(event.request).then(function (res) {
        if (res && (res.status === 200 || res.type === "opaque")) {
          var copy = res.clone();
          caches.open(CACHE).then(function (cache) { cache.put(event.request, copy); });
        }
        return res;
      }).catch(function () { return hit; });
      return hit || red;
    })
  );
});
