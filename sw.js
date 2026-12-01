// KROM DIGITAL - Service Worker
// Sube el número de VERSION cada vez que publiques cambios en el sitio.
const VERSION = 'krom-v1';

const PRECACHE = [
  './',
  './index.html',
  './offline.html',
  './logo.png',
  './favicon.png'
];

// Fuentes e íconos externos que usa el sitio (se guardan al visitarlo con internet)
const CDN_HOSTS = [
  'fonts.googleapis.com',
  'fonts.gstatic.com',
  'cdnjs.cloudflare.com',
  'unpkg.com',
  'cdn.jsdelivr.net'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(VERSION)
      .then(cache =>
        // Si un archivo falla (por ejemplo, no existe), no se cae toda la instalación
        Promise.all(PRECACHE.map(url => cache.add(url).catch(() => {})))
      )
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);

  // Páginas: primero internet; si falla, la copia guardada; si no hay, offline.html
  if (req.mode === 'navigate') {
    event.respondWith(networkFirst(req));
    return;
  }

  // Archivos del sitio y CDNs: responde rápido con lo guardado y se actualiza en segundo plano
  if (url.origin === self.location.origin || CDN_HOSTS.includes(url.hostname)) {
    event.respondWith(staleWhileRevalidate(req));
  }
});

async function networkFirst(req) {
  const cache = await caches.open(VERSION);
  try {
    const res = await fetch(req);
    if (res && res.ok) cache.put(req, res.clone());
    return res;
  } catch (err) {
    const cached = await cache.match(req, { ignoreSearch: true });
    return cached || cache.match('./offline.html');
  }
}

async function staleWhileRevalidate(req) {
  const cache = await caches.open(VERSION);
  const cached = await cache.match(req);

  const network = fetch(req)
    .then(res => {
      if (res && (res.ok || res.type === 'opaque')) cache.put(req, res.clone());
      return res;
    })
    .catch(() => cached);

  return cached || network.then(res => res || Response.error());
}