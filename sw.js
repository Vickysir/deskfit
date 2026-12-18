/* global self, caches, URL, fetch, Request */
const prefix = 'deskfit:' + self.registration.scope + ':'
const cacheName = prefix + '53b9264121e054ff'
const files = ["assets/canon-BFhnn422.m4a","assets/index-B8VWNEHw.js","assets/index-DMrQhRfM.css","icon-180.png","icon-192.png","icon-512.png","index.html","manifest.webmanifest"]
const urls = new Set(
  files.map((file) => new URL(file, self.registration.scope).href),
)

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(cacheName)
      .then((cache) =>
        cache.addAll(
          files.map((file) => new Request(file, { cache: 'reload' })),
        ),
      ),
  )
})

self.addEventListener('activate', (event) => {
  event.waitUntil(self.clients.claim())
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((key) => key.startsWith(prefix) && key !== cacheName)
            .map((key) => caches.delete(key)),
        ),
      ),
  )
})

self.addEventListener('fetch', (event) => {
  const { request } = event
  if (request.method !== 'GET' || request.headers.has('range')) return
  const url = new URL(request.url)
  if (request.mode === 'navigate') {
    url.search = ''
    if (url.href === self.registration.scope) url.pathname += 'index.html'
  }
  if (!urls.has(url.href)) return
  event.respondWith(
    caches.match(url.href, { cacheName }).then((hit) => hit ?? fetch(request)),
  )
})
