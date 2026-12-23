// 온라인이면 새 파일을 먼저 받고, 끊겼거나 3초 넘게 걸리면 저장해 둔 파일로 연다
const CACHE = 'raccoon-v1';
const FILES = ['./', 'stages.json', 'exam.json', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png'];
const URLS = FILES.map(f => new URL(f, self.registration.scope).href);
const FONTS = ['https://fonts.googleapis.com', 'https://fonts.gstatic.com'];

self.addEventListener('install', e => e.waitUntil(
  caches.open(CACHE).then(c => c.addAll(URLS.map(u => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting())));

self.addEventListener('activate', e => e.waitUntil(
  caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));

const fetchAndKeep = async (req, key) => {
  const res = await fetch(req);
  if (res.ok || res.type === 'opaque') await (await caches.open(CACHE)).put(key, res.clone());
  return res;
};

self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET') return;
  if (FONTS.includes(url.origin)) {
    e.respondWith(caches.match(e.request).then(hit => hit || fetchAndKeep(e.request, e.request)));
    return;
  }
  const key = url.origin + url.pathname.replace(/index\.html$/, '');
  if (!URLS.includes(key)) return;
  e.respondWith((async () => {
    const net = fetchAndKeep(e.request, key);
    const slow = new Promise(r => setTimeout(r, 3000));
    const res = await Promise.race([net, slow]).catch(() => null);
    return res || await caches.match(key) || net;
  })());
});
