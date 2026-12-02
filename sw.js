/**
 * SERVICE WORKER — LUCY CHICKEN BROASTER
 * Estrategia Network-First para evitar precios o catálogo desactualizado.
 */

const CACHE_NAME = 'lucy-broaster-v1';
const ASSETS_TO_CACHE = [
  './public/manifest.json',
  './public/icons/icon-192.png',
  './public/icons/icon-512.png',
  './public/images/brand/lucy-logo.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(ASSETS_TO_CACHE);
    }).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) => {
      return Promise.all(
        keys.map((key) => {
          if (key !== CACHE_NAME) {
            return caches.delete(key);
          }
        })
      );
    }).then(() => self.clients.claim())
  );
});

// Estrategia Network-First: Intenta obtener del servidor primero para tener siempre los precios actuales
self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;

  event.respondWith(
    fetch(event.request)
      .then((networkResponse) => {
        return networkResponse;
      })
      .catch(() => {
        return caches.match(event.request);
      })
  );
});
