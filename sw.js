// Service worker: abre al instante desde caché y actualiza en segundo plano.
const CACHE = 'ema-v194';
const SHELL = ['/', '/index.html', '/dist/styles.min.css', '/dist/app.min.js', '/manifest.webmanifest', '/icons/icon-192.png'];
self.addEventListener('install', (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL.map((u) => new Request(u, { cache: 'reload' }))))); self.skipWaiting(); });
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))));
  self.clients.claim();
});
self.addEventListener('fetch', (e) => {
  const req = e.request; if (req.method !== 'GET') return;
  const url = new URL(req.url);
  const cdn = url.hostname === 'cdn.jsdelivr.net';
  if (url.origin !== location.origin && !cdn) return;
  if (url.pathname.startsWith('/api/')) return;
  // La página y el código de la app: primero la red (para ver siempre la última versión), con la caché de respaldo si no hay conexión
  if (req.mode === 'navigate' || url.pathname.startsWith('/dist/')) {
    e.respondWith(caches.open(CACHE).then(async (c) => {
      const key = req.mode === 'navigate' ? '/' : req;
      try {
        const res = await Promise.race([fetch(req, { cache: 'no-cache' }), new Promise((_, rej) => setTimeout(() => rej(new Error('lento')), 3500))]);
        if (res.ok) c.put(key, res.clone()); return res;
      } catch { return (await c.match(key)) || (await c.match('/index.html')) || fetch(req); }
    }));
    return;
  }
  e.respondWith(caches.open(CACHE).then(async (c) => {
    const hit = await c.match(req);
    const net = fetch(req).then((res) => { if (res.ok) c.put(req, res.clone()); return res; }).catch(() => hit || c.match('/index.html'));
    return hit || net; // caché al instante; la red refresca para la próxima vez
  }));
});
// Avisos push del grupo
self.addEventListener('push', (e) => {
  let d = {}; try { d = e.data ? e.data.json() : {}; } catch { d = { title: 'EnMovimientoAprendo', body: e.data ? e.data.text() : '' }; }
  e.waitUntil(self.registration.showNotification(d.title || 'EnMovimientoAprendo', { body: d.body || '', icon: '/icons/icon-192.png', badge: '/icons/icon-192.png', tag: d.tag || 'grupo', renotify: false, data: { url: d.url || '/' } }));
});
self.addEventListener('notificationclick', (e) => {
  e.notification.close();
  const url = (e.notification.data && e.notification.data.url) || '/';
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((cs) => { for (const c of cs) { if ('focus' in c) { c.navigate(url).catch(() => {}); return c.focus(); } } return self.clients.openWindow(url); }));
});
