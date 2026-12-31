const VER="2026.12.31-232153";
const DASAR="2026.12.24-234416"; /* data dasar yang besar: cukup diunduh sekali */
const CACHE="ketentuan-bpr-"+VER, CDASAR="ketentuan-bpr-dasar-"+DASAR, BESAR="data/ketentuan.js";
const FILES=["./", "index.html", "manifest.webmanifest", "data/tambahan.js", "lib/pdf.min.js", "lib/pdf.worker.min.js", "lib/mammoth.browser.min.js", "icons/apple-touch-icon.png", "icons/icon-192.png", "icons/icon-512.png", "img/kantor_ojk_jateng.jpg"];
self.addEventListener("install",e=>{e.waitUntil(Promise.all([
  caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:"reload"})))),
  caches.open(CDASAR).then(c=>c.match(BESAR).then(r=>r||c.add(new Request(BESAR,{cache:"reload"}))))
]).then(()=>self.skipWaiting()));});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith("ketentuan-bpr-")&&k!==CACHE&&k!==CDASAR).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener("fetch",e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=="GET"||u.origin!==location.origin) return;
  e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request).catch(()=>caches.match("index.html"))));
});
