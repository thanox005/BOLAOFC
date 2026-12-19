// Bolão FC - service worker: abre do cache na hora e atualiza em segundo plano.
// Mudar o nome do CACHE força a atualização de todos os aparelhos.
const CACHE = "bolao-fc-v4";
const ARQUIVOS = ["./", "./index.html", "./manifest.webmanifest", "./icon-192.png", "./icon-512.png", "./icon-maskable-512.png", "./icon-180.png"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ARQUIVOS)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// Cache primeiro + atualização em segundo plano: o app abre instantâneo,
// e a versão nova fica pronta para a próxima abertura.
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  if (new URL(e.request.url).origin !== self.location.origin) return;
  e.respondWith(
    caches.match(e.request, { ignoreSearch: true }).then(cacheado => {
      const rede = fetch(e.request).then(r => {
        if (r && r.ok && r.type === "basic") {
          const copia = r.clone();
          caches.open(CACHE).then(c => c.put(e.request, copia));
        }
        return r;
      });
      if (cacheado) { rede.catch(() => {}); return cacheado; }
      return rede.catch(() => caches.match("./index.html"));
    })
  );
});
