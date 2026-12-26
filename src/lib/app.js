import {get,set,list,subscribe,canStore} from './state.mjs';import {start} from './sync.mjs';import {wear} from './themes.mjs';import {tr,link} from '../i18n/index.mjs';
const lang=document.documentElement.lang==='he'?'he':'en',T=tr(lang),to=link(lang),SAVED=lang==='he'?'נשמר':'Saved',L2=lang==='he'?'he:':'';
const $=q=>document.querySelectorAll(q);let tm;export function toast(t,ms=2200){const e=document.getElementById('toast');if(!e)return;e.textContent=t;e.classList.add('on');clearTimeout(tm);tm=setTimeout(()=>e.classList.remove('on'),ms)}window.toast=toast;
const petals=b=>{for(let i=0;i<6;i++){const p=document.createElement('i');p.className='petal';p.style.setProperty('--a',i*60+'deg');b.append(p);setTimeout(()=>p.remove(),360)}};
function paint(){for(const b of $('[data-save]')){const on=get('save:'+b.dataset.save)!=null;b.setAttribute('aria-pressed',on);const l=b.querySelector('[data-l]');if(l)l.textContent=on?SAVED:T('Save')}const m=String(new Date().getMonth()+1);for(const e of $('[data-mo] [data-m]'))e.classList.toggle('now',e.dataset.m===m)}window.paintSaves=paint;
// keep a saved place, or a trip's places, ready for a day without a network
export const keep=urls=>{if(!('caches'in window)||!navigator.serviceWorker)return;const L=[...urls];navigator.serviceWorker.ready.then(r=>r.active?.postMessage({keep:L}))};window.keepOffline=keep;
const title=()=>document.body.dataset.short||document.querySelector('h1')?.textContent.trim()||document.title.split(' | ')[0];
document.addEventListener('click',e=>{const Q=q=>e.target.closest?.(q);
 const sv=Q('[data-save]');if(sv){e.preventDefault();const k='save:'+sv.dataset.save,on=get(k)!=null;set(k,on?null:1);if(!on){sv.style.position='relative';petals(sv);if(sv.dataset.url)keep([sv.dataset.url]);dispatchEvent(new CustomEvent('firstsave'))}toast(on?T('Removed from Saved'):SAVED+' 💗');return}
 const mb=Q('[data-mo] button');if(mb){const w=mb.closest('[data-mo]').querySelector('.why'),open=mb.getAttribute('aria-expanded')==='true';for(const x of mb.closest('ol').querySelectorAll('button'))x.setAttribute('aria-expanded','false');w.hidden=open;if(!open){mb.setAttribute('aria-expanded','true');w.innerHTML=mb.dataset.why}return}
 const cp=Q('[data-copy]');if(cp){navigator.clipboard?.writeText(cp.dataset.copy).then(()=>toast(T('Copied'))).catch(()=>toast(T('Could not copy')));return}
 const sh=Q('[data-share]');if(sh){const u=location.origin+location.pathname;if(navigator.share)navigator.share({title:title(),url:u}).catch(()=>{});else navigator.clipboard?.writeText(u).then(()=>toast(T('Link copied')));return}
 if(Q('[data-print]'))return print();
 // the side bar and the map beside a page fold away on a computer, and stay that way on this device
 const fd=Q('[data-fold]');if(fd){const k=fd.dataset.fold,c=k==='side'?'slim':'nomap',e=document.documentElement;const go=()=>{const off=e.classList.toggle(c);try{off?localStorage.setItem(k,'0'):localStorage.removeItem(k)}catch{}if(k==='map'&&!off)dispatchEvent(new Event('mapshown'))};if(document.startViewTransition&&!matchMedia('(prefers-reduced-motion:reduce)').matches)document.startViewTransition(go);else go();return}
 const a=Q('a[href]');if(!a||a.target||e.metaKey||e.ctrlKey||e.shiftKey||e.button||e.defaultPrevented)return;const u=new URL(a.href);if(u.origin!==location.origin)return;
 try{const s=sessionStorage;const tb=a.dataset.tabs;
  if(tb){const cur=document.body.dataset.tab;if(tb===cur){if(location.pathname===u.pathname&&!location.search){e.preventDefault();scrollTo({top:0,behavior:'smooth'})}s.removeItem('tab:'+L2+tb);return}const at=s.getItem('tab:'+L2+tb);if(at&&at!==u.pathname){e.preventDefault();location.href=at}return}
  if('back'in a.dataset){s.setItem('dir','back');if(a.dataset.from&&document.referrer&&new URL(document.referrer).pathname===new URL(a.href).pathname&&history.length>1){e.preventDefault();history.back()}return}
  if(u.pathname!==location.pathname){s.setItem('bk:'+u.pathname,JSON.stringify({u:location.pathname+location.search+location.hash,t:title()}));s.setItem('dir','fwd')}}catch{}});
// each tab remembers where it was
const mark=()=>{try{const t=document.body.dataset.tab,u=location.pathname+location.search;if(t)sessionStorage.setItem('tab:'+L2+t,u);if(document.documentElement.classList.contains('app'))localStorage.setItem('last',JSON.stringify({u,t:Date.now()}))}catch{}};mark();addEventListener('pagehide',mark);
// the small title appears once the big one has scrolled away
const bar=document.querySelector('[data-bar]'),h1=document.querySelector('main h1');if(bar&&h1&&'IntersectionObserver'in window)new IntersectionObserver(([x])=>bar.classList.toggle('stuck',!x.isIntersecting&&x.boundingClientRect.top<90),{rootMargin:'-64px 0px 0px'}).observe(h1);
// great months open once, the first time she sees the strip
try{if(document.querySelector('[data-mo]')&&!localStorage.getItem('bloomed')){localStorage.setItem('bloomed','1');$('.bl.great').forEach((e,i)=>e.style.animation=`bloom .32s var(--ease) ${i*40}ms backwards`)}}catch{}
// whatever she saved, here or on another device, should open without a network: once a visit, fetch what is missing
const heal=async()=>{try{if(!('caches'in window)||!navigator.serviceWorker||!navigator.onLine)return;const ids=new Set([...list('save').map(x=>x[0]),...list('trip').flatMap(x=>x[1].d.flat())]);const sig=[...ids].sort().join();if(!ids.size||sessionStorage.getItem('healed'+L2)===sig)return;await navigator.serviceWorker.ready;const c=await caches.open('nk-pages');const P=await fetch(to('/data/places.json')).then(r=>r.json());const L=[];for(const p of P)if(ids.has(p.id)&&(!await c.match(p.u)||!await c.match(to(`/${p.c}/${p.r}/`))))L.push(p.u);if(L.length)keep(L);else sessionStorage.setItem('healed'+L2,sig)}catch{}};
let hl;subscribe(()=>{clearTimeout(hl);hl=setTimeout(heal,4000)});// the look follows her to every device. A map keeps the colours it was drawn with, so a page that comes back with an old map is loaded again
const look=()=>{const c=get('set:theme');if(c!=null||document.documentElement.dataset.theme)return wear(c)};subscribe(look);addEventListener('pageshow',e=>{if(e.persisted&&look()&&document.querySelector('.maplibregl-map'))location.reload()});
// say it honestly when this device cannot keep what she just did. It comes after, and replaces, the "Saved" note
subscribe((_,why)=>{if(why==='local'&&!canStore())setTimeout(()=>toast(T('Not saved on this device. Its storage is full or blocked.'),6000))});
subscribe(paint);start();if('serviceWorker'in navigator&&(location.protocol==='https:'||location.hostname==='localhost'))navigator.serviceWorker.register('/sw.js').catch(()=>{});
