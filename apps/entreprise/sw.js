// Mode hors ligne : l'appli est gardée sur le téléphone, et mise à jour dès qu'il y a du réseau.
const APPLI='entreprise-',CACHE=APPLI+'a98b0e9b91',FICHIERS=['./','manifest.webmanifest','icone-192.png','icone-512.png','icone-180.png'],HORS=["jspdf.umd.min.js"];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(async c=>{await c.addAll(FICHIERS);await Promise.all(HORS.map(u=>c.add(u).catch(()=>{})))}).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(l=>Promise.all(l.filter(k=>k.startsWith(APPLI)&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET')return;
  if(r.mode==='navigate'){ // la page : réseau d'abord, copie gardée sinon (sans réseau, ou page retirée du site)
    e.respondWith(fetch(r).then(x=>{if(x.ok){const k=x.clone();caches.open(CACHE).then(c=>c.put('./',k));return x}return caches.match('./').then(g=>g||x)}).catch(()=>caches.match('./')));return}
  const u=new URL(r.url);if(u.origin!==location.origin&&!/(^|\.)(gstatic|googleapis)\.com$/.test(u.hostname))return;
  e.respondWith(caches.match(r).then(g=>g||fetch(r).then(x=>{if(x.ok||x.type==='opaque'){const k=x.clone();caches.open(CACHE).then(c=>c.put(r,k))}return x})));
});
