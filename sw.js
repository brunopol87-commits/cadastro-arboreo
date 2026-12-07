// Service worker: guarda o app no celular para funcionar sem internet.
const V = 'cadarb-v5';
const SHELL = ['./', 'index.html', 'especies.json', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png',
  'lib/leaflet.js', 'lib/leaflet.css', 'lib/xlsx.full.min.js', 'lib/jszip.min.js'];
self.addEventListener('install', e => { e.waitUntil(caches.open(V).then(c => c.addAll(SHELL)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== V).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET') return;
  const local = u.origin === location.origin, fonte = /fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);
  if (!local && !fonte) return; // mapas e o resto: direto da rede
  // cópia guardada na hora; atualiza em segundo plano quando houver internet
  e.respondWith(caches.open(V).then(async c => {
    const hit = await c.match(e.request, {ignoreSearch: local});
    const rede = fetch(e.request).then(r => { if (r && (r.ok || r.type === 'opaque')) c.put(e.request, r.clone()); return r; }).catch(() => hit);
    return hit || rede;
  }));
});
