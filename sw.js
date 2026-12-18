const CACHE='mergepop-v3';const FILES=["./", "index.html", "style/main.css", "manifest.json", "icons/icon-192.png", "icons/icon-512.png", "js/animframe_polyfill.js", "js/application.js", "js/bind_polyfill.js", "js/classlist_polyfill.js", "js/game_manager.js", "js/grid.js", "js/html_actuator.js", "js/keyboard_input_manager.js", "js/local_storage_manager.js", "js/tile.js"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request)));});
