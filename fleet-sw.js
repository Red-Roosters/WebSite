/* Service worker صفحة مراقبة الطيارين: كاش للصفحة (أوفلاين) + إشعارات OneSignal
   لازم يتحط جنب fleet.html في نفس المجلد. الـ API (script.google.com) عمره ما بيتكاش. */
importScripts('https://cdn.onesignal.com/sdks/web/v16/OneSignalSDK.sw.js');
const CACHE='rr-fleet-v1',SHELL=['./fleet.html','./fleet.webmanifest','./fleet-192.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(SHELL)).catch(()=>{}));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.indexOf('rr-fleet-')===0&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
  if(u.hostname==='script.google.com'||u.hostname.endsWith('googleusercontent.com')||u.hostname.endsWith('onesignal.com'))return;   // API وOneSignal: دايمًا من النت
  if(r.mode==='navigate'){   // الصفحة: النت الأول (عشان تاخد آخر نسخة)، ولو مفيش نت من الكاش
    e.respondWith(fetch(r).then(x=>{const cp=x.clone();caches.open(CACHE).then(c=>c.put('./fleet.html',cp));return x}).catch(()=>caches.match('./fleet.html')));return}
  if(u.origin===location.origin||u.hostname==='cdnjs.cloudflare.com'||u.hostname==='fonts.googleapis.com'||u.hostname==='fonts.gstatic.com'){   // باقي الملفات: من الكاش وتتحدّث في الخلفية
    e.respondWith(caches.match(r).then(hit=>{const net=fetch(r).then(x=>{if(x&&x.ok){const cp=x.clone();caches.open(CACHE).then(c=>c.put(r,cp))}return x}).catch(()=>hit);return hit||net}))}
});
