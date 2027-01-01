// network first, offline hole cache
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET'||q.url.endsWith('.apk'))return;e.respondWith(fetch(q).then(r=>{if(r.ok){const c=r.clone();caches.open('gcs').then(k=>k.put(q,c))}return r}).catch(()=>caches.match(q,{ignoreSearch:true})))});
