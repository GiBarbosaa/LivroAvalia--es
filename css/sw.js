const CACHE = "livrinhos-v3";

const ARQUIVOS = [
  "./",
  "index.html",
  "nova.html",
  "favoritos.html",
  "sobre.html",
  "manifest.json",
  "css/style.css",
  "js/storage.js",
  "js/nova.js",
  "js/camera.js",
  "js/lista.js",
  "js/app.js",
  "js/notificacoes.js",
  "icons/icon-192.png",
  "icons/icon-512.png",
];

self.addEventListener("install", function (evento) {
  evento.waitUntil(
    caches.open(CACHE).then(function (cache) {
      return cache.addAll(ARQUIVOS);
    }),
  );
  self.skipWaiting();
});

self.addEventListener("activate", function (evento) {
  evento.waitUntil(
    caches.keys().then(function (nomes) {
      return Promise.all(
        nomes
          .filter(function (nome) {
            return nome !== CACHE;
          })
          .map(function (nome) {
            return caches.delete(nome);
          }),
      );
    }),
  );
  self.clients.claim();
});

self.addEventListener("fetch", function (evento) {
  evento.respondWith(
    caches.match(evento.request).then(function (resposta) {
      return resposta || fetch(evento.request);
    }),
  );
});
