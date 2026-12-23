// 온라인이면 새 파일을 먼저 받고, 끊겼거나 3초 넘게 걸리면 저장해 둔 파일로 연다. 글꼴과 녹음은 바뀌지 않으므로 저장해 둔 것을 먼저 쓴다
const CACHE = 'raccoon-v2';
const SOUNDS = ['cloth-sit', 'footstep-1', 'footstep-2', 'footstep-3', 'footstep-4', 'footstep-5', 'handbell-b6', 'handbell-g6',
  'latch-click', 'page-flip', 'page-open', 'sleigh-bells', 'soft-thud', 'ui-click', 'water-splash', 'wind-chime'].map(n => `assets/sfx/${n}.mp3`);
const FILES = ['./', 'stages.json', 'exam.json', 'js/sfx.js', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', ...SOUNDS];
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
  if (FONTS.includes(url.origin) || url.pathname.endsWith('.mp3')) {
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
