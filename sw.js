// Lets the test forms (?form=...) open without a signal. It controls nothing else: workspaces always load from the server.
// It keeps a copy of the page and the library it loads. Reports are never stored here.
// The forms once kept map pictures too. They have no map now, so that copy is cleared.
const PAGE='lpc-ois-form-v1',TILES='lpc-ois-tiles-v1',HOME=new URL('./',self.registration.scope).href;
// The map library's address comes from the page itself, so there is one place to update it.
const library=html=>[...html.matchAll(/(?:href|src)="(https:\/\/unpkg\.com\/leaflet[^"]+)"/g)].map(m=>m[1]);
async function refreshPage(reply){
 const html=await reply.clone().text(),c=await caches.open(PAGE);await c.put(HOME,reply.clone());
 // A missing map library never stops the form itself from being kept. It is tried again next time.
 for(const u of library(html))try{if(!await c.match(u)){const r=await fetch(u,{mode:'cors'});if(r.ok)await c.put(u,r)}}catch{}
}
self.addEventListener('install',e=>e.waitUntil(fetch(HOME).then(r=>{if(!r.ok)throw Error('No page');return refreshPage(r)}).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.delete(TILES).then(()=>self.clients.claim())));
// Newest page first. With no signal, or a very slow one, the saved copy opens.
async function page(e){
 const live=fetch(e.request).then(r=>{if(r.ok)e.waitUntil(refreshPage(r.clone()).catch(()=>{}));return r});live.catch(()=>{});
 const saved=await caches.match(HOME);if(!saved)return live;
 return Promise.race([live.then(r=>r.ok?r:saved,()=>saved),new Promise(ok=>setTimeout(ok,2500,saved))])
}
self.addEventListener('fetch',e=>{
 const q=e.request;if(q.method!=='GET')return;
 if(q.mode==='navigate')e.respondWith(page(e));
 else if(q.url.startsWith('https://unpkg.com/leaflet'))e.respondWith(caches.match(q.url).then(r=>r||fetch(q)))
});
