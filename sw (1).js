// Service worker بسيط: بيخلي الموقع قابل للتثبيت من غير ما يخزّن ملفات قديمة
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', () => {});
