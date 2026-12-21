const V='guia-20261221-0452', TC='guia-quadros-1';
const CORE=['./','manifest.webmanifest','icon-192.png','icon-512.png','icon-180.png','guia-balcas.gpx'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE.map(x=>new Request(x,{cache:'reload'})))).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.indexOf('guia-')===0&&x!==V&&x!==TC).map(x=>caches.delete(x)))).then(()=>self.clients.claim()));});
async function trim(c){const k=await c.keys();for(const x of k.slice(0,Math.max(0,k.length-1200)))c.delete(x);}
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
 if(u.origin===location.origin){const start=/\/(index\.html)?$/.test(u.pathname),key=start?'./':r;
  e.respondWith(caches.open(V).then(async c=>{const hit=await c.match(key,{ignoreSearch:true});const net=fetch(start?new Request('./',{cache:'no-cache'}):r).then(n=>{if(n&&n.ok&&n.type==='basic'&&(!start||/text\/html/.test(n.headers.get('content-type')||'')))c.put(key,n.clone());return n;});if(!hit)return net.catch(()=>r.mode==='navigate'?c.match('./'):Response.error());e.waitUntil(net.catch(()=>{}));return hit;}));return;}
 if(/(^|\.)arcgisonline\.com$|(^|\.)openstreetmap\.org$/.test(u.hostname)){e.respondWith(caches.open(TC).then(c=>c.match(r).then(hit=>hit||fetch(r).then(n=>{if(n&&n.ok&&n.type==='cors'){c.put(r,n.clone());trim(c);}return n;}))));}
});