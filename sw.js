/* Maaş Hesaplama: internetsiz çalışma.
   Sayfa internet varsa her açılışta yeniden indirilir (güncel kalır), yoksa telefondaki kopyadan açılır.
   Yazı tipleri ve simgeler bir kez indirilip saklanır. */
const V = 'maas-v2-1';
const SHELL = ['./', 'index.html', 'manifest.webmanifest',
  'icons/icon-192.png', 'icons/icon-512.png', 'icons/maskable-512.png', 'icons/apple-touch-icon.png', 'icons/kisayol-cikis.png']
  .concat(['red-hat-display-latin-700', 'red-hat-display-latin-ext-700', 'red-hat-display-latin-800', 'red-hat-display-latin-ext-800',
    'red-hat-text-latin-400', 'red-hat-text-latin-ext-400', 'red-hat-text-latin-500', 'red-hat-text-latin-ext-500',
    'red-hat-text-latin-700', 'red-hat-text-latin-ext-700'].map(f => 'fonts/' + f + '-normal.woff2'));

self.addEventListener('install', e => {
  e.waitUntil(caches.open(V).then(c => c.addAll(SHELL.map(u => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('maas-') && k !== V).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET') return;
  const u = new URL(r.url);
  if (u.origin !== location.origin) return;
  if (r.mode === 'navigate') {
    e.respondWith(fetch(r, { cache: 'no-cache' }).then(res => {
      if (res && res.ok && res.type === 'basic') { const cp = res.clone(); caches.open(V).then(c => c.put(u.pathname.endsWith('/') ? './' : r, cp)); }
      return res;
    }).catch(() => caches.match(r, { ignoreSearch: true }).then(hit => hit || caches.match('./')).then(hit => hit || caches.match('index.html')).then(hit =>
      hit || new Response('<meta charset="utf-8"><p style="font:18px sans-serif;padding:24px">İnternet yok. Uygulamayı ilk kez açmak için internet gerekir.</p>', { status: 503, headers: { 'Content-Type': 'text/html; charset=utf-8' } }))));
    return;
  }
  e.respondWith(caches.match(r, { ignoreSearch: true }).then(hit => hit || fetch(r).then(res => {
    if (res && res.ok && res.type === 'basic') { const cp = res.clone(); caches.open(V).then(c => c.put(r, cp)); }
    return res;
  })));
});
