// Cache-first so the app works fully offline. tools/packs.mjs bumps CACHE whenever packs change; bump it by hand for other edits.
const CACHE = "riskiq-v7";
const FILES = ["./", "index.html", "style.css", "engine.js", "mascot.js", "fx.js", "app.js", "manifest.json", "icon-180.png", "icon-512.png", "content/topics.js", "content/glossary.js",
  // PACKS:START
  "content/packs/000-examples.js",
  "content/packs/010-st-1.js",
  "content/packs/010-st-2.js",
  "content/packs/010-st-3.js",
  "content/packs/010-st-4.js",
  "content/packs/020-cecl-1.js",
  "content/packs/020-cecl-2.js",
  "content/packs/020-cecl-3.js",
  "content/packs/030-ts-1.js",
  "content/packs/030-ts-2.js",
  "content/packs/030-ts-3.js",
  "content/packs/030-ts-4.js",
  "content/packs/040-reg-1.js",
  "content/packs/040-reg-2.js",
  "content/packs/040-reg-3.js",
  "content/packs/040-reg-4.js",
  "content/packs/050-macro-1.js",
  "content/packs/050-macro-2.js",
  "content/packs/050-macro-3.js",
  "content/packs/060-mrm-1.js",
  "content/packs/060-mrm-2.js",
  "content/packs/060-mrm-3.js",
  "content/packs/070-ml-1.js",
  "content/packs/070-ml-2.js",
  "content/packs/070-stats-1.js",
  "content/packs/070-stats-2.js",
  "content/packs/080-fin.js",
  "content/packs/080-price-1.js",
  "content/packs/080-price-2.js",
  "content/packs/080-risk-1.js",
  "content/packs/080-risk-2.js",
  "content/packs/090-found-cecl.js",
  "content/packs/090-found-fin.js",
  "content/packs/090-found-macro.js",
  "content/packs/090-found-ml.js",
  "content/packs/090-found-mrm.js",
  "content/packs/090-found-price.js",
  "content/packs/090-found-reg.js",
  "content/packs/090-found-risk.js",
  "content/packs/090-found-st.js",
  "content/packs/090-found-stats.js",
  "content/packs/090-found-ts.js",
  // PACKS:END
];

self.addEventListener("install", (e) => e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener("activate", (e) =>
  e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k.startsWith("riskiq-") && k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()))
);
self.addEventListener("fetch", (e) => e.respondWith(caches.match(e.request, { ignoreSearch: true }).then((r) => r || fetch(e.request))));

// packs: 000-examples.js,010-st-1.js,010-st-2.js,010-st-3.js,010-st-4.js,020-cecl-1.js,020-cecl-2.js,020-cecl-3.js,030-ts-1.js,030-ts-2.js,030-ts-3.js,030-ts-4.js,040-reg-1.js,040-reg-2.js,040-reg-3.js,040-reg-4.js,050-macro-1.js,050-macro-2.js,050-macro-3.js,060-mrm-1.js,060-mrm-2.js,060-mrm-3.js,070-ml-1.js,070-ml-2.js,070-stats-1.js,070-stats-2.js,080-fin.js,080-price-1.js,080-price-2.js,080-risk-1.js,080-risk-2.js,090-found-cecl.js,090-found-fin.js,090-found-macro.js,090-found-ml.js,090-found-mrm.js,090-found-price.js,090-found-reg.js,090-found-risk.js,090-found-st.js,090-found-stats.js,090-found-ts.js