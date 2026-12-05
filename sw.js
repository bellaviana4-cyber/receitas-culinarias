const CACHE='amesa-shell-v1';const SHELL=['./','./index.html','./manifest.webmanifest','./icon.svg']; 
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(SHELL))));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('amesa-shell-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',event=>{const req=event.request,url=new URL(req.url);if(req.method!=='GET')return;
 const own=url.origin===self.location.origin&&url.pathname.startsWith(new URL(self.registration.scope).pathname);
 const sdk=url.origin==='https://cdn.jsdelivr.net'&&url.pathname==='/npm/@supabase/supabase-js@2';
 if(!own&&!sdk)return;
 if(req.mode==='navigate'&&own){event.respondWith(fetch(req).then(res=>{if(res.ok)caches.open(CACHE).then(c=>c.put('./index.html',res.clone()));return res}).catch(()=>caches.match('./index.html')));return;}
 if(sdk||SHELL.some(path=>new URL(path,self.registration.scope).pathname===url.pathname)){event.respondWith(fetch(req).then(res=>{if(res.ok||res.type==='opaque'){const copy=res.clone();caches.open(CACHE).then(c=>c.put(req,copy));}return res}).catch(()=>caches.match(req))); }
});