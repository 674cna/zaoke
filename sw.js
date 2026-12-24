// 離線功能：第一次連網打開時把所有檔案存進手機，之後先用存好的版本，有網路時在背景檢查更新
const V='zaoke-449285f4c0';
const FILES=["./", "index.html", "manifest.webmanifest", "zhuyin.js", "voices.js", "lunar.js", "fonts/serif.woff2", "fonts/wenkai.woff2", "icons/apple-touch-icon.png", "icons/icon-192.png", "icons/icon-512.png", "img/hero-phone.webp", "img/hero-wide.webp", "img/sun.webp"];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('zaoke-')&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
 e.respondWith(caches.open(V).then(c=>c.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request).catch(()=>e.request.mode==='navigate'?c.match('index.html'):Response.error()))));
});
