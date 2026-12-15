/* LHB Simulator service worker. Change V on every release so phones pick up the update. */
const V = 'lhb-v2.10';
const CORE = ['./', 'index.html', 'manifest.json', 'icon-192.png', 'icon-512.png', 'icon-maskable-512.png', 'pdf.min.js', 'pdf.worker.min.js', 'guide.html'];
self.addEventListener('install', e => {
  self.skipWaiting();
  e.waitUntil(caches.open(V).then(c => Promise.all(CORE.map(u => c.add(new Request(u, {cache: 'reload'})).catch(() => 0)))));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== V).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('message', e => { if (e.data === 'skip') self.skipWaiting(); });
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET') return;
  if (r.mode === 'navigate') {
    // Ask the network first and bypass the browser's HTTP cache, so a new version is never hidden behind an old copy.
    // Offline: serve the same page from the cache (the guide stays the guide), and fall back to the app.
    e.respondWith(fetch(r, {cache: 'no-cache'}).then(res => {
      const a = res.clone(), b = res.clone();
      caches.open(V).then(x => {
        x.put(r, a);
        if (/\/$|index\.html$/.test(new URL(r.url).pathname)) x.put('index.html', b);
      });
      return res;
    }).catch(() => caches.match(r, {ignoreSearch: true}).then(m => m || caches.match('index.html'))));
    return;
  }
  e.respondWith(caches.match(r).then(m => m || fetch(r).then(res => { const c = res.clone(); caches.open(V).then(x => x.put(r, c)); return res; })));
});
