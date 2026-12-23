self.addEventListener('install', e => {
  self.skipWaiting();
});

self.addEventListener('activate', e => {
  e.waitUntil(self.clients.claim());
});

self.addEventListener('fetch', e => {
  // مطلوب لبعض المتصفحات لاعتبار الموقع قابلاً للتثبيت
  // حالياً يمرر الطلبات بدون تخزين مؤقت
});
