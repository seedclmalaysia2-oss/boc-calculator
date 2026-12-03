/*
 * Self-unregistering stub. The app no longer ships as a PWA. Browsers
 * that already have the previous service worker registered will fetch
 * this file as their update, activate it, unregister the registration,
 * and delete every cache so the next navigation goes straight to the
 * network.
 */
self.addEventListener("install", () => {
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      try {
        const keys = await caches.keys();
        await Promise.all(keys.map((k) => caches.delete(k)));
      } catch {}
      try {
        await self.registration.unregister();
      } catch {}
      try {
        const clients = await self.clients.matchAll();
        clients.forEach((c) => c.navigate(c.url));
      } catch {}
    })(),
  );
});
