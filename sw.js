/* مساحة أمان: offline support.
   Pages: network first, then the saved copy, so a new version shows as soon as there is a connection.
   Other files: the saved copy at once, refreshed in the background for the next visit.
   To force every phone to drop its old copies, raise VERSION. Add new files to FILES. */
const VERSION = 'masahat-v1';
const FILES = [
  './', './index.html', './specialist.html', './manifest.webmanifest',
  './css/style.css', './css/theme.css', './css/living.css', './css/games.css', './css/specialist.css',
  './js/content.js', './js/vendor/confetti.js', './js/living.js', './js/games.js', './js/sky.js',
  './js/month.js', './js/app.js', './js/specialist.js',
  './fonts/baloo-arabic.woff2', './fonts/baloo-latin.woff2',
  './fonts/readex-pro-arabic.woff2', './fonts/readex-pro-latin.woff2',
  './img/icon-180.png', './img/icon-192.png', './img/icon-512.png', './img/icon-maskable-512.png',
  ...['a1','a2','a3','a4','a5','a6','a7','a8','a9','a10','a11','a12'].map(n => `./img/avatars/${n}.svg`),
  ...['anger','angry','anxious','box','cal','calm','chart','dist','echo','emo','fire','folder','friends',
      'game','gem','hopeful','lights','mandala','medal','memo','money','ps','reframe','refuse','repair',
      'sad','screens','silence','sleep','sos','study','talk','therm','tired','tri','trophy','trust',
      'under','wave'].map(n => `./img/3d/${n}.png`)
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c =>
    // One missing file must not stop the rest from being saved.
    Promise.all(FILES.map(f => c.add(new Request(f, { cache: 'reload' })).catch(() => {})))
  ).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys =>
    Promise.all(keys.filter(k => k.startsWith('masahat-') && k !== VERSION).map(k => caches.delete(k)))
  ).then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return;

  if (req.mode === 'navigate') {
    e.respondWith(fetch(req).then(res => {
      if (res.ok) { const copy = res.clone(); caches.open(VERSION).then(c => c.put(req, copy)); }
      return res;
    }).catch(() => caches.match(req, { ignoreSearch: true })
      .then(r => r || caches.match('./index.html'))));
    return;
  }

  e.respondWith(caches.open(VERSION).then(c => c.match(req, { ignoreSearch: true }).then(saved => {
    const fresh = fetch(req).then(res => {
      if (res.ok) c.put(req, res.clone());
      return res;
    }).catch(() => saved);
    if (saved) { e.waitUntil(fresh); return saved; }
    return fresh;
  })));
});
