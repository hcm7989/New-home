// Service Worker v5
const CACHE='newhome-v6-20261223h';
const ASSETS=['./','./index.html','./v6.html','./manifest.json','./manifest6.json','./icons/homestep-180.png','./icons/homestep-192.png','./icons/homestep-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS.map(a=>new Request(a,{cache:'reload'})))));self.skipWaiting();});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))));self.clients.claim();});
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET'||u.origin!==location.origin) return; // 구글 시트 등 외부 요청은 항상 네트워크
  // 앱 파일: 네트워크 우선(새 버전 즉시 반영), 오프라인이면 캐시
  e.respondWith(fetch(new Request(e.request.url,{cache:'no-cache',credentials:'same-origin'})).then(r=>{const cp=r.clone();caches.open(CACHE).then(c=>c.put(e.request,cp));return r;}).catch(()=>caches.match(e.request).then(m=>m||caches.match('./index.html'))));
});
