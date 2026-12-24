// Use the network first, fall back to the saved copy when offline
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(caches.open('v1').then(async c => {
    try {
      const r = await fetch(e.request);
      if (r.ok) c.put(e.request, r.clone());
      return r;
    } catch { return c.match(e.request, {ignoreSearch: true}); }
  }));
});
