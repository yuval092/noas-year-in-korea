import fs from 'fs';import path from 'path';import crypto from 'crypto';
const D='dist';const walk=d=>fs.readdirSync(d,{withFileTypes:true}).flatMap(e=>e.isDirectory()?walk(path.join(d,e.name)):[path.join(d,e.name)]);
const pages=['/','/emergency/','/first-month/','/mine/','/todo/','/search/','/calendar/'];const all=walk(D).map(f=>'/'+path.relative(D,f).replaceAll('\\','/'));const need=new Set();
const refs=t=>[...t.matchAll(/\/_astro\/[\w.@-]+\.(?:js|css|woff2)/g)].map(m=>m[0]);const q=pages.map(p=>D+p+'index.html');while(q.length){const f=q.pop();if(!fs.existsSync(f))continue;const t=fs.readFileSync(f,'utf8');const base=[...refs(t)];if(f.includes('_astro'))for(const m of t.matchAll(/["']\.\/([\w.@-]+\.js)["']/g))base.push('/_astro/'+m[1]);for(const r of base)if(!need.has(r)&&!/maplibre/i.test(r)){if(r.endsWith('.woff2')&&!/hebrew|latin-[47]00|latin-600/.test(r))continue;need.add(r);if(!r.endsWith('.woff2'))q.push(D+r)}}
const list=[...pages,...[...need].filter(r=>fs.existsSync(D+r)&&fs.statSync(D+r).size<400000),'/data/places.json','/icon.svg','/manifest.webmanifest'];
const v=crypto.createHash('sha1').update(all.map(f=>f+fs.statSync(D+f).size).join()).update(list.map(p=>fs.readFileSync(p.endsWith('/')?D+p+'index.html':D+p)).join('')).digest('hex').slice(0,10);
fs.writeFileSync(D+'/sw.js',`const V='fsk-${v}',P=${JSON.stringify(list)};
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(P)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('fsk-')&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
const put=(r,s)=>{if(s.ok&&s.type==='basic'){const c=s.clone();caches.open(V).then(x=>x.put(r,c))}return s};
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==location.origin||u.pathname.startsWith('/api/'))return;
if(u.pathname.startsWith('/_astro/')||u.pathname.startsWith('/photos/')){e.respondWith(caches.match(r).then(h=>h||fetch(r).then(s=>put(r,s))));return}
e.respondWith(fetch(r).then(s=>put(r,s)).catch(()=>caches.match(r,{ignoreSearch:true}).then(h=>h||(r.mode==='navigate'?caches.match('/emergency/'):Response.error()))))});`);
console.log('service worker:',list.length,'files,',all.length,'files in site');
