import {get,set,list,subscribe} from './state.mjs';import {start} from './sync.mjs';
const $=q=>document.querySelectorAll(q);let tm;export function toast(t){const e=document.getElementById('toast');if(!e)return;e.textContent=t;e.classList.add('on');clearTimeout(tm);tm=setTimeout(()=>e.classList.remove('on'),2200)}window.toast=toast;
const petals=b=>{for(let i=0;i<6;i++){const p=document.createElement('i');p.className='petal';p.style.setProperty('--a',i*60+'deg');b.append(p);setTimeout(()=>p.remove(),360)}};
function paint(){for(const b of $('[data-save]')){const on=get('save:'+b.dataset.save)!=null;b.setAttribute('aria-pressed',on);const l=b.querySelector('[data-l]');if(l)l.textContent=on?'Saved':'Save'}const m=String(new Date().getMonth()+1);for(const e of $('[data-mo] [data-m]'))e.classList.toggle('now',e.dataset.m===m)}window.paintSaves=paint;
// keep a saved place, or a trip's places, ready for a day without a network
export const keep=urls=>{if(!('caches'in window)||!navigator.serviceWorker)return;const L=[...urls];navigator.serviceWorker.ready.then(r=>r.active?.postMessage({keep:L}))};window.keepOffline=keep;
const title=()=>document.body.dataset.short||document.querySelector('h1')?.textContent.trim()||document.title.split(' | ')[0];
document.addEventListener('click',e=>{const T=q=>e.target.closest?.(q);
 const sv=T('[data-save]');if(sv){e.preventDefault();const k='save:'+sv.dataset.save,on=get(k)!=null;set(k,on?null:1);if(!on){sv.style.position='relative';petals(sv);if(sv.dataset.url)keep([sv.dataset.url]);dispatchEvent(new CustomEvent('firstsave'))}toast(on?'Removed from Saved':'Saved');return}
 const mb=T('[data-mo] button');if(mb){const w=mb.closest('[data-mo]').querySelector('.why'),open=mb.getAttribute('aria-expanded')==='true';for(const x of mb.closest('ol').querySelectorAll('button'))x.setAttribute('aria-expanded','false');w.hidden=open;if(!open){mb.setAttribute('aria-expanded','true');w.innerHTML=mb.dataset.why}return}
 const cp=T('[data-copy]');if(cp){navigator.clipboard?.writeText(cp.dataset.copy).then(()=>toast('Copied')).catch(()=>toast('Could not copy'));return}
 const sh=T('[data-share]');if(sh){const u=location.origin+location.pathname;if(navigator.share)navigator.share({title:title(),url:u}).catch(()=>{});else navigator.clipboard?.writeText(u).then(()=>toast('Link copied'));return}
 if(T('[data-print]'))return print();
 const a=T('a[href]');if(!a||a.target||e.metaKey||e.ctrlKey||e.shiftKey||e.button||e.defaultPrevented)return;const u=new URL(a.href);if(u.origin!==location.origin)return;
 try{const s=sessionStorage;const tb=a.dataset.tabs;
  if(tb){const cur=document.body.dataset.tab;if(tb===cur){if(location.pathname===u.pathname&&!location.search){e.preventDefault();scrollTo({top:0,behavior:'smooth'})}s.removeItem('tab:'+tb);return}const at=s.getItem('tab:'+tb);if(at&&at!==u.pathname){e.preventDefault();location.href=at}return}
  if('back'in a.dataset){s.setItem('dir','back');if(a.dataset.from&&document.referrer&&new URL(document.referrer).pathname===new URL(a.href).pathname&&history.length>1){e.preventDefault();history.back()}return}
  if(u.pathname!==location.pathname){s.setItem('bk:'+u.pathname,JSON.stringify({u:location.pathname+location.search+location.hash,t:title()}));s.setItem('dir','fwd')}}catch{}});
// each tab remembers where it was
const mark=()=>{try{const t=document.body.dataset.tab,u=location.pathname+location.search;if(t)sessionStorage.setItem('tab:'+t,u);if(document.documentElement.classList.contains('app'))localStorage.setItem('last',JSON.stringify({u,t:Date.now()}))}catch{}};mark();addEventListener('pagehide',mark);
// the small title appears once the big one has scrolled away
const bar=document.querySelector('[data-bar]'),h1=document.querySelector('main h1');if(bar&&h1&&'IntersectionObserver'in window)new IntersectionObserver(([x])=>bar.classList.toggle('stuck',!x.isIntersecting&&x.boundingClientRect.top<90),{rootMargin:'-64px 0px 0px'}).observe(h1);
// great months open once, the first time she sees the strip
try{if(document.querySelector('[data-mo]')&&!localStorage.getItem('bloomed')){localStorage.setItem('bloomed','1');$('.bl.great').forEach((e,i)=>e.style.animation=`bloom .32s var(--ease) ${i*40}ms backwards`)}}catch{}
// whatever she saved, here or on another device, should open without a network: once a visit, fetch what is missing
const heal=async()=>{try{if(!('caches'in window)||!navigator.serviceWorker||!navigator.onLine)return;const ids=new Set([...list('save').map(x=>x[0]),...list('trip').flatMap(x=>x[1].d.flat())]);const sig=[...ids].sort().join();if(!ids.size||sessionStorage.getItem('healed')===sig)return;await navigator.serviceWorker.ready;const c=await caches.open('nk-pages');const P=await fetch('/data/places.json').then(r=>r.json());const L=[];for(const p of P)if(ids.has(p.id)&&(!await c.match(p.u)||!await c.match(`/${p.c}/${p.r}/`)))L.push(p.u);if(L.length)keep(L);else sessionStorage.setItem('healed',sig)}catch{}};
let hl;subscribe(()=>{clearTimeout(hl);hl=setTimeout(heal,4000)});subscribe(paint);start();if('serviceWorker'in navigator&&(location.protocol==='https:'||location.hostname==='localhost'))navigator.serviceWorker.register('/sw.js').catch(()=>{});
