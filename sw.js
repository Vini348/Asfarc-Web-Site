/* ASFARC — service worker (cache do app; dados do Supabase sempre online) */
const V = 'asfarc-v4';
const SHELL = ['./', 'index.html', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'assets/logo.webp', ...['ancient','anubis','cache','dust2','inferno','mirage','nuke'].map(m => 'assets/maps/' + m + '.jpg')];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(V).then(c => c.addAll(SHELL).catch(() => {})).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== V).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET') return;
  const u = new URL(r.url);
  if (u.hostname.endsWith('supabase.co')) return;
  if (u.pathname.endsWith('/config.js')) return;
  if (r.mode === 'navigate') {
    e.respondWith(fetch(r).then(x => { const c = x.clone(); caches.open(V).then(ca => ca.put('./', c)); return x; }).catch(() => caches.match('./')));
    return;
  }
  e.respondWith(caches.match(r).then(h => h || fetch(r).then(x => {
    if (x.ok && (u.origin === location.origin || /fonts\.(googleapis|gstatic)\.com|cdn\.jsdelivr\.net/.test(u.hostname))) {
      const c = x.clone(); caches.open(V).then(ca => ca.put(r, c));
    }
    return x;
  })));
});
