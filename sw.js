const CACHE_NAME="sentral-makmur-pwa-shell-v1";
const APP_SHELL=["./","./index.html","./manifest.json","./icon.svg"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(CACHE_NAME).then(c=>c.addAll(APP_SHELL)));self.skipWaiting();});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==CACHE_NAME).map(k=>caches.delete(k)))));self.clients.claim();});
self.addEventListener("fetch",e=>{
 const r=e.request,u=new URL(r.url);
 // Do not cache the live Apps Script dashboard or its data.
 if(u.hostname.includes("script.google.com")||u.hostname.includes("googleusercontent.com")||r.method!=="GET")return;
 if(r.mode==="navigate"){e.respondWith(fetch(r).then(res=>{const copy=res.clone();caches.open(CACHE_NAME).then(c=>c.put("./index.html",copy));return res;}).catch(()=>caches.match("./index.html")));return;}
 e.respondWith(caches.match(r).then(cached=>cached||fetch(r)));
});