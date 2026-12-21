const key='medassist-shell-v1',files=['index.html','manifest.json','192.png','512.png']
self.addEventListener('install',e=>e.waitUntil(caches.open(key).then(c=>c.addAll(files))))
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('medassist-shell-')&&k!==key).map(k=>caches.delete(k))))))
self.addEventListener('fetch',e=>{
const url=new URL(e.request.url)
if(e.request.method!=='GET'||!files.concat('').some(f=>url.href===new URL(f,self.registration.scope).href))return
e.respondWith(fetch(e.request).catch(()=>caches.match(url.href===self.registration.scope?'index.html':e.request)))})
