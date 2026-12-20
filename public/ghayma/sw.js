// «غيمة» moved to /ghayma/. This retires the old worker at this address.
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>{e.waitUntil(Promise.all(['ghayma-v1','ghayma-v2','ghayma-v3'].map(n=>caches.delete(n))).then(()=>self.registration.unregister()))});
