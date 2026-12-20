/* PSJHR install and device notifications only. No fetch handler, page caching,
   periodic polling, network access, credentials or employee data in this worker. */
'use strict';
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', event => event.waitUntil(self.clients.claim()));
self.addEventListener('notificationclick', event => {
  if (!['psjhr-silent-sync', 'psjhr-silent-test'].includes(event.notification.tag)) return;
  event.notification.close();
  event.waitUntil((async () => {
    const scope = self.registration.scope;
    const list = await self.clients.matchAll({ type: 'window', includeUncontrolled: false });
    const win = list.find(client => client.url.startsWith(scope));
    if (win) return win.focus();
    return self.clients.openWindow(new URL('#settings', scope).href);
  })());
});
