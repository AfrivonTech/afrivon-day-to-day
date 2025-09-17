const CACHE = 'afrivon-cache-v1'
const PRECACHE_URLS = [ '/', '/index.html', '/manifest.json' ]

self.addEventListener('install', event => {
  self.skipWaiting()
  event.waitUntil(
    caches.open(CACHE).then(cache => cache.addAll(PRECACHE_URLS))
  )
})

self.addEventListener('activate', event => {
  event.waitUntil(self.clients.claim())
})

// Cache-first for navigation and assets, network fallback
self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return
  event.respondWith(
    caches.match(event.request).then(cached => {
      if (cached) return cached
      return fetch(event.request).then(resp => {
        // do not cache opaque requests to other origins
        if (!resp || resp.status !== 200 || resp.type === 'opaque') return resp
        const respClone = resp.clone()
        caches.open(CACHE).then(cache => cache.put(event.request, respClone))
        return resp
      }).catch(() => caches.match('/index.html'))
    })
  )
})
