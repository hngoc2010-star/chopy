const C='daupdf-v2',J='https://cdnjs.cloudflare.com/ajax/libs/';
const F=['./','index.html','manifest.json','icon-180.png','icon-512.png',J+'pdf.js/3.11.174/pdf.min.js',J+'pdf.js/3.11.174/pdf.worker.min.js',J+'pdf-lib/1.17.1/pdf-lib.min.js'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F))));
self.addEventListener('fetch',e=>e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request))));
