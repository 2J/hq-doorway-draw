
'use strict';
const scope = self.registration.scope;
const prefix = 'tool:' + scope + ':';
const version = prefix + '0bec2c717e5b878c';
const assets = ['', 'icon.svg', 'manifest.webmanifest'].map(path => new URL(path, scope).href);
self.addEventListener('install', e => e.waitUntil(
  caches.open(version).then(cache => cache.addAll(assets)).then(() => self.skipWaiting())
));
self.addEventListener('activate', e => e.waitUntil(
  caches.keys().then(keys => Promise.all(keys.filter(key => key.startsWith(prefix) && key !== version)
    .map(key => caches.delete(key)))).then(() => self.clients.claim())
));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const url = e.request.url === scope + 'index.html' ? scope : e.request.url;
  if (assets.includes(url)) e.respondWith(fetch(e.request).catch(async () =>
    (await caches.open(version)).match(url)));
});
