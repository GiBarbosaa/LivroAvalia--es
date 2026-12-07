const CACHE_NAME = "livrinhos-v7";

const SHELL = [
  "./",
  "./index.html",
  "./nova.html",
  "./favoritos.html",
  "./sobre.html",
  "./offline.html",
  "./manifest.webmanifest",
  "./css/style.css",
  "./js/db.js",
  "./js/nova.js",
  "./js/camera.js",
  "./js/lista.js",
  "./js/app.js",
  "./js/notificacoes.js",
  "./icons/icon-192.png",
  "./icons/icon-512.png"
];

self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(SHELL))
  );
});

self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys().then(nomes => {
      return Promise.all(
        nomes
          .filter(nome => nome !== CACHE_NAME)
          .map(nome => caches.delete(nome))
      );
    })
  );
});

function cacheFirst(request) {
  return caches.match(request).then(resposta => {
    if (resposta) {
      return resposta;
    }
    return fetch(request).then(respostaRede => {
      const copia = respostaRede.clone();
      caches.open(CACHE_NAME)
        .then(cache => cache.put(request, copia));
      return respostaRede;
    });
  });
}

self.addEventListener("fetch", event => {
  const req = event.request;
  const url = new URL(req.url);

  if (req.method !== "GET") return;
  if (url.origin !== self.location.origin) return;

  if (req.mode === "navigate") {
    event.respondWith(cacheFirst(req)
      .catch(() => caches.match("./offline.html")));
  } else {
    event.respondWith(cacheFirst(req));
  }
});

self.addEventListener("notificationclick", event => {
  event.notification.close();
  event.waitUntil(clients.openWindow("./"));
});