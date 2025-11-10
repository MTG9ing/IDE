const CACHE_NAME = "restart-ide-v2";
const FILES_TO_CACHE = [
  "index.html",
  "manifest.json",
  "https://cdn.jsdelivr.net/npm/ace-builds@1.32.3/src-min-noconflict/ace.js",
  "https://cdn.jsdelivr.net/pyodide/v0.25.1/full/pyodide.js"
];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(FILES_TO_CACHE)));
});

self.addEventListener("fetch", e => {
  e.respondWith(caches.match(e.request).then(resp => resp || fetch(e.request)));
});
