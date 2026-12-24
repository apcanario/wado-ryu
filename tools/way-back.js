// The way back: this file takes the place of sw.js when the worker must go from the phones. How: docs/plans/w2/way-back.md.
// A phone that has the worker asks for sw.js at its next visit, gets this one, and this one takes away the stores and itself.
// It answers no request, so each file comes from the network again. It opens and reloads no tab.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil((async () => {
  for (const name of await caches.keys()) if (name.startsWith('wado-ryu-')) await caches.delete(name); // the other sites of this host keep theirs
  await self.registration.unregister();
})()));
