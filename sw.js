const V = 'eng-v4';
const PRECACHE = ['./', './index.html', './manifest.webmanifest', './3-icon-192.png', './2-hero-EKqYH9NB.png', './4-icon-512.png', './guard.js', './extras.js', './assess.js', './2-index-CVVO7rql.js', './3-index-DF9Mb7jg.css'];
self.addEventListener('install', e => {
    e.waitUntil(caches.open(V)
        .then(c => Promise.all(PRECACHE.map(u => fetch(new Request(u, { cache: 'reload' })).then(r => { if (r.ok) return c.put(u, r); }).catch(() => {}))))
        .then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
    e.waitUntil(caches.keys()
        .then(keys => Promise.all(keys.filter(k => k !== V).map(k => caches.delete(k))))
        .then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
    const r = e.request;
    if (r.method !== 'GET') return;
    let url; try { url = new URL(r.url); } catch { return; }
    if (url.origin !== location.origin) return;
    if (r.mode === 'navigate') {
        e.respondWith(
            fetch(r, { cache: 'no-cache' }).then(res => {
                if (res.ok) { const cp = res.clone(); caches.open(V).then(c => c.put(r, cp)); }
                return res;
            }).catch(() => caches.match(r).then(hit => hit || caches.match('./index.html')))
        );
        return;
    }
    e.respondWith(caches.match(r).then(hit => {
        const net = fetch(r).then(res => {
            if (res.ok) { const cp = res.clone(); caches.open(V).then(c => c.put(r, cp)); }
            return res;
        }).catch(() => hit);
        return hit || net;
    }));
});
