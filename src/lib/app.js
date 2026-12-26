import {get,set,subscribe} from './state.mjs';import {start} from './sync.mjs';
const say=t=>{const e=document.getElementById('live');if(e)e.textContent=t};
function paint(){for(const b of document.querySelectorAll('[data-tg]')){const on=get(b.dataset.tg)!=null;b.setAttribute('aria-pressed',on);const l=b.querySelector('[data-l]');if(l)l.textContent=on?b.dataset.on:b.dataset.off}
 const m=String(new Date().getMonth()+1);for(const e of document.querySelectorAll('[data-m]'))e.toggleAttribute('data-now',e.dataset.m===m)}
document.addEventListener('click',e=>{const b=e.target.closest?.('[data-tg]');if(b){const k=b.dataset.tg,on=get(k)!=null;set(k,on?null:1);say(on?b.dataset.off:b.dataset.on)}
 const c=e.target.closest?.('[data-copy]');if(c){navigator.clipboard?.writeText(c.dataset.copy).then(()=>{const l=c.querySelector('[data-l]')||c;const o=l.textContent;l.textContent='הועתק';say('הועתק');setTimeout(()=>l.textContent=o,1600)}).catch(()=>{})}
 const th=e.target.closest?.('[data-theme-btn]');if(th){const d=document.documentElement,n=d.dataset.theme==='dark'?'light':'dark';d.dataset.theme=n;try{localStorage.setItem('theme',n)}catch{}say(n==='dark'?'מצב לילה':'מצב יום')}
 const p=e.target.closest?.('[data-print]');if(p)print()});
subscribe(paint);start();
if('serviceWorker'in navigator&&location.protocol==='https:'||location.hostname==='localhost')navigator.serviceWorker?.register('/sw.js').catch(()=>{});
