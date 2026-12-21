/* مساحة أمان: offline support.
   Pages, styles and scripts: network first, then the saved copy when offline.
   Pictures and fonts: the saved copy first (they only change with VERSION), so a slow line does not hold the page back.
   To force every phone to drop its old copies, raise VERSION. Add new files to FILES. */
const VERSION = 'masahat-v35';
const FILES = [
  './', './index.html', './specialist.html', './manifest.webmanifest',
  './css/style.css', './css/theme.css', './css/living.css', './css/games.css', './css/specialist.css',
  './js/content.js', './js/vendor/confetti.js', './js/living.js', './js/games.js', './js/sky.js',
  './js/month.js', './js/app.js', './js/specialist.js',
  './fonts/baloo-arabic.woff2', './fonts/baloo-latin.woff2',
  './fonts/readex-pro-arabic.woff2', './fonts/readex-pro-latin.woff2',
  './img/icon-180.png', './img/icon-192.png', './img/icon-512.png', './img/icon-maskable-512.png',
  ...['a1','a2','a3','a4','a5','a6','a7','a8','a9','a10','a11','a12'].map(n => `./img/avatars/${n}.svg`),
  ...['anger','angry','anxious','box','cal','calm','chart','dist','echo','emo','folder','friends',
      'game','gem','hopeful','lights','mandala','medal','memo','money','ps','reframe','refuse','repair',
      'sad','screens','sides','silence','sleep','sos','study','talk','therm','tired','tri','trophy','trust',
      'senses','stars','under','wave','wheel','jar','words','listen','compl','mime','wish','values','dice','know','goodnight','hold','weather','bridge','swap','bingo','luck','pairs','asks','yesand','ttt','oneword','storm','passorb','leaves','cats','rose','drawit','mirror','duo','fork','steps'].map(n => `./img/3d/${n}.png`)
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
  if (/\.(png|svg|woff2)$/.test(new URL(req.url).pathname)) {
    e.respondWith(caches.open(VERSION).then(c => c.match(req, { ignoreVary: true }).then(hit => hit || fetch(req).then(res => {
      if (res.ok) c.put(req, res.clone()); return res;
    }))).catch(() => caches.match(req, { ignoreSearch: true }).then(r => r || Response.error())));
    return;
  }
  // Network first for the rest, so a new page never runs with old scripts; the saved copy is used only offline.
  e.respondWith(fetch(req).then(res => {
    if (res.ok) { const copy = res.clone(); caches.open(VERSION).then(c => c.put(req, copy)); }
    return res;
  }).catch(() => caches.match(req, { ignoreSearch: true })
    .then(r => r || (req.mode === 'navigate' ? caches.match('./index.html') : Response.error()))));
});