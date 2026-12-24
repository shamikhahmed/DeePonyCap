importScripts('./js/version.js');

const CACHE = self.SW_CACHE || 'deeponycap-v405';
const ASSETS = [
  './css/app.css', './css/cap-poster.css', './assets/welcome.webp', './assets/scene.webp',
  './css/tokens.css', './css/ios-tokens.css',
  './css/cascade.css', './css/design/tokens.css', './css/design/system.css', './css/design/deepony.css',
  './js/scroll-lock.js', './js/hig-dt.js',
  './css/fonts-local.css', './css/capricorn-core.css', './css/identity.css',
  './assets/fonts/bubblegum-sans.woff2', './assets/fonts/comic-neue-400.woff2',
  './assets/fonts/comic-neue-700.woff2', './assets/fonts/nunito.woff2',
  './', './index.html', './landing.html', './presentation.html', './pitch.html',
  './manifest.json',
  './assets/favicon.svg', './assets/mark.svg', './assets/apple-touch-icon-180.png',
  './assets/icon-192.png', './assets/icon-512.png', './assets/icon-1024.png',
  './assets/icon-maskable-192.png', './assets/icon-maskable-512.png',

  './js/version.js', './js/brand/colors.js', './js/dialogs.js', './js/data-store.js', './js/migrations.js', './js/collector-suite.js', './js/pony-db.js', './js/photo-store.js',
  './js/app.js', './js/excellence.js', './js/app-update.js',
  './js/capricorn-motion.js',
  './js/capricorn-premium-nav.js',
  './js/capricorn-cinematic.js',
  './js/capricorn-deck.js',
  './js/capricorn-deck-pro.js',
  './js/capricorn-pitch.js',
  './js/cap-demo-mode.js',
  './js/cap-desktop-nav.js',
  './js/demo-seed.js',
  './js/vendor/gsap.min.js',
  './js/vendor/ScrollTrigger.min.js',
  './js/modules/constants.js',
  './js/modules/pony-utils.js',
  './js/modules/storage-health.js',
  './js/modules/store.js',
  './js/modules/theme.js',
  './js/modules/csv-io.js',
  './js/modules/backup-io.js',
  './js/modules/photo-utils.js',
  './js/modules/haptics.js',
  './js/modules/parent-gate.js',
  './js/modules/achievements.js',
  './js/modules/animations.js',
  './js/modules/splash.js',
  './js/modules/onboarding.js',
  './js/modules/photo-picker.js',
  './js/modules/navigation.js',
  './js/modules/render-core.js',
  './js/modules/ui-core.js',
  './privacy.html',
  './changelog.html',
  './VERSION.json',
  './assets/qr-deeponycap.png',
];

// Every file gets three tries, a little apart, so one dropped request on a weak connection does not cost offline use.
async function saveAll(cache, urls) {
  let left = urls;
  for (let n = 0; left.length && n < 3; n += 1) {
    if (n) await new Promise((done) => setTimeout(done, n * 1500));
    const tried = await Promise.allSettled(left.map((u) => cache.add(u)));
    left = left.filter((_, i) => tried[i].status === 'rejected');
  }
  if (left.length) throw new Error('Could not save ' + left.join(', ')); // the app keeps its last complete copy and tries again on the next visit
}

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => saveAll(c, ASSETS)));
});

self.addEventListener('message', e => {
  if (e.data && e.data.type === 'SKIP_WAITING') self.skipWaiting();
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))
    )
  );
});

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    caches.match(e.request).then(cached =>
      cached || fetch(e.request).catch(() => caches.match('./index.html'))
    )
  );
});
