// Scope-isolated cache; only known static resources, no cross-site caching.
const PREFIX='drowned-light-'+self.registration.scope+'-';
const CACHE=PREFIX+'0.9.7-rc.5.1';
const FILES=['./','./index.html','./style.css','./src/main.js','./src/world.js','./src/art.js','./manifest.webmanifest','./icon.svg','./icon-192.png','./icon-512.png','./assets/blacktide-wide.png','./assets/blacktide-scene.png','./assets/cover-wide.jpg','./assets/cover-portrait.jpg','./assets/pixel/dock.png','./assets/pixel/dock-dark.png','./assets/pixel/radio.png','./assets/pixel/elias.png'];
const URLS=new Set(FILES.map(p=>new URL(p,self.registration.scope).href));
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith(PREFIX)&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;let u=new URL(e.request.url);if(u.origin!==location.origin)return;if(e.request.mode==='navigate'&&(u.href===self.registration.scope||u.pathname===new URL('index.html',self.registration.scope).pathname)){e.respondWith(caches.open(CACHE).then(c=>c.match('./index.html')).then(r=>r||fetch(e.request)));return;}if(!URLS.has(u.href))return;e.respondWith(caches.open(CACHE).then(c=>c.match(e.request)).then(r=>r||fetch(e.request)));});
