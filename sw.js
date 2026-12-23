/* يعمل دون إنترنت؛ ويجلب الأحدث عند توفر الشبكة */
const C='pdfy-fc7709d515', F=['./','index.html','manifest.webmanifest','icon-180.png','icon-192.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('pdfy-')&&n!==C).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;
  if(r.method==='POST'&&new URL(r.url).pathname.endsWith('/share')){            /* ملف وصل من قائمة «مشاركة» */
    e.respondWith((async()=>{try{const fd=await r.formData(),c=await caches.open('inbox');let i=0;
      for(const f of fd.getAll('files'))await c.put('inbox/'+Date.now()+'-'+(i++),new Response(f,{headers:{'content-type':f.type||'','x-name':encodeURIComponent(f.name||'ملف')}}));}catch(x){}
      return Response.redirect('./',303);})());return;}if(r.method!=='GET'||new URL(r.url).origin!==location.origin||r.url.includes('version.json'))return;
  e.respondWith(fetch(r).then(n=>{if(n.ok){const x=n.clone();caches.open(C).then(c=>c.put(r,x));}return n;}).catch(()=>caches.match(r,{ignoreSearch:true}).then(m=>m||caches.match('index.html'))));});
