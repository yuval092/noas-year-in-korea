<script>
import Names from './Names.svelte';
import {onMount} from 'svelte';
import {get,list,subscribe} from '../lib/state.mjs';import {LANDING,phase,nextTasks,due,today} from '../lib/phase.mjs';import {art} from '../lib/art.mjs';import {MONTHS,LEVEL_HE} from '../lib/weather.mjs';
import {moments,hello} from '../lib/moments.mjs';import {ended} from '../lib/fest.mjs';
let {tasks,months,fests,ideas,scores,children,cal=[]}=$props();let live=$state(false);onMount(()=>{live=true});
let v=$state(0);onMount(()=>subscribe(()=>{v=v+1}));
const now=new Date(),m=now.getMonth()+1;
const landing=$derived((v,get('set:landing')||LANDING));const ph=$derived(phase(landing));
const done=$derived((v,new Set(list('task').map(x=>x[0]))));const next=$derived(nextTasks(tasks,done,landing));
const been=$derived((v,new Set(list('been').map(x=>x[0]))));
const TT=$derived(ph.known&&ph.day>=0?tasks.filter(t=>!['visa','before'].includes(t.phase)):tasks);const doneN=$derived(TT.filter(t=>done.has(t.id)).length);
const living=$derived(ph.known&&ph.day>=7);
const FM=fests.filter(f=>f.months.includes(m)&&!ended(f.when,today())).slice(0,3);const mm=$derived(months.find(x=>x.m===m));
const pick=$derived.by(()=>{const p=ideas.filter(i=>i.months.includes(m)&&!been.has(i.id));const seed=Math.floor(Date.now()/864e5/3);const a=p.map((x,i)=>[((i*7919+seed*104729)%997)/997-x.fit*.55,x]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]);const o=[];for(const x of a){if(o.length<3&&!o.some(y=>y.region===x.region||y.category===x.category))o.push(x)}for(const x of a)if(o.length<3&&!o.includes(x))o.push(x);return o});
const fmt=t=>{const d=new Date(t);return `${d.getUTCDate()}.${d.getUTCMonth()+1}`};
const line=$derived(!ph.known?'לפני הטיסה':ph.phase==='before'?(ph.day===-1?'מחר טסים':`עוד ${-ph.day} ימים לנחיתה`):ph.phase==='after'?'אחרי השנה':`יום ${ph.day+1} בקוריאה`);
import {set} from '../lib/state.mjs';import {tick} from 'svelte';
const mo=$derived(live?moments(cal,landing):[]);const inD=n=>n===1?'מחר':n===2?'מחרתיים':`בעוד ${n} ימים`;
let msg=$state('');async function tickOff(t){set('task:'+t.id,1);msg=`סומן: ${t.title}`;await tick()}
</script>
<div class="now" class:living>
<section class="step" aria-labelledby="nx"><div class="wrap in">
 <div class="cd"><svg viewBox="0 0 96 44" aria-hidden="true"><path d="M2 40Q30 34 52 22" fill="none" stroke="#FFD2C6" stroke-width="2.6" stroke-linecap="round" stroke-dasharray="1 7"/><g transform="translate(66 17) rotate(-22)"><path d="M-22 2C-22-4-14-5-8-5H14C22-5 27-1 27 1C27 4 20 5 14 5H-12C-18 5-22 5-22 2Z" fill="#FFFDF6"/><path d="M-20-2L-27-14H-20L-11-4ZM2 2L-10 17H-2L13 3Z" fill="#FFC233"/><path d="M0-5L-6-14H0L10-5Z" fill="#E9A21F"/><path d="M4-2h3v3h-3zM10-2h3v3h-3zM-2-2h3v3h-3zM-8-2h3v3h-3z" fill="#1E4FA0"/></g></svg><p class="ph"><small>{live?hello(new Date().getHours()):'היי'}, נועה</small>{line}</p></div>
 {#if next[0]}{@const t=next[0]}
 <h2 id="nx">{t.title}</h2><p class="why">{t.why}</p>
 {#if due(landing,t.day)}<p class="why"><b>{due(landing,t.day)<today()?ph.day>=0?'עשית כבר? אפשר לסמן. אם לא, זה הזמן':'המועד המומלץ עבר, כדאי לעשות את זה עכשיו':`עד ${fmt(due(landing,t.day))}`}</b></p>{/if}
 <div class="acts"><a class="btn w" href={`/todo/#${t.id}`}>איך עושים את זה</a><button class="btn o" type="button" onclick={()=>tickOff(t)}>עשיתי</button></div>
 {:else}<h2 id="nx">אין משימות פתוחות</h2><p class="why">אפשר להתפנות לדברים הטובים.</p><div class="acts"><a class="btn w" href="/calendar/">מה טוב החודש</a></div>{/if}
 <div class="prog"><div class="bar" role="progressbar" aria-label="משימות שסומנו" aria-valuemin="0" aria-valuemax={TT.length} aria-valuenow={doneN}><i style={`width:${100*doneN/TT.length}%`}></i></div><span>{doneN} מתוך {TT.length} משימות</span></div>
 {#if !ph.known}<p class="ld"><a href="/mine/#landing">להוסיף תאריך נחיתה</a> כדי לראות מועדים מדויקים.</p>{/if}
 <p class="vh" aria-live="polite">{msg}</p>
</div></section>
{@render children?.()}
{#if mo.length}<section class="tdy"><div class="wrap">{#each mo as x}<div class="td" class:mine={x.mine}><small>{x.mine?'היום שלך':x.in?`${inD(x.in)} בקוריאה`:'היום בקוריאה'}</small><b>{x.h}</b><p>{x.t}</p></div>{/each}</div></section>{/if}
<section class="month sec"><div class="wrap">
 <div class="hd"><h2>{MONTHS[m-1]} בקוריאה</h2><a href={`/calendar/${m}/`}>כל החודש</a></div>
 {#if mm}<p class="lead" style="margin-bottom:.4em">{mm.headline}</p>{/if}
 <p><span class={`tag ${scores[m-1]}`}>מזג האוויר בסיאול: {LEVEL_HE[scores[m-1]]}</span></p>
 {#if FM.length}<ul class="rows">{#each FM as f}<li><a href={`/kr/festivals/#${f.id}`}><div><b>{f.name}</b><Names l={f.local} e={f.en}/><small>{f.where}. {f.when}</small></div></a></li>{/each}</ul>{/if}
</div></section>
<section class="ideas sec"><div class="wrap"><div class="hd"><h2>שלושה רעיונות לעכשיו</h2><a href="/places/">כל המקומות</a></div>
 <div class="grid g3">{#each pick as p}<article class="pc" data-acc={p.accent}><div class="art">{#key live}{@html art(p.id,p.k,p.c)}{/key}</div><div class="in"><h3><a href={p.url}>{p.he}</a></h3><Names l={p.loc} e={p.en} c={p.c}/><span class="loc-n">{p.regionHe}</span><p>{p.summary}</p></div></article>{/each}</div>
</div></section>
</div>
<style>
.tdy{margin-top:16px}.tdy .wrap{display:grid;gap:12px}.td{background:var(--note);border-radius:4px 22px 22px 22px;padding:16px 20px}.td.mine{background:var(--green-d);color:#fff}.td small{font-weight:600;display:block}.td b{font:700 2.1rem/1 var(--disp);display:block;margin:2px 0 4px}.td p{margin:0;max-width:60ch}
.now{display:flex;flex-direction:column}.living .month{order:1}.living .ideas{order:2}.living .step{margin-top:-30px}
.step{position:relative;z-index:2;margin-top:-30px;padding-inline:14px}.step .in{background:#B3270F;color:#fff;border-radius:26px;padding:20px 22px 18px;width:100%;max-width:1120px}.cd{display:flex;align-items:center;gap:14px;border-bottom:2px dashed #ffffff55;padding-bottom:9px;margin-bottom:11px}.cd svg{width:84px;flex:none}.ph{margin:0;font:700 2.3rem/.95 var(--disp);color:#FFC233}.ph small{display:block;font:600 1rem/1.3 var(--txt);color:#fff}h2{margin:0}.step h2{font-size:clamp(2.3rem,9vw,3.6rem);margin-bottom:8px}.why{margin:0 0 6px;max-width:60ch}.acts{display:flex;gap:10px;flex-wrap:wrap;margin:14px 0}
.btn.w{background:#fff;border-color:#fff;color:#7E2608}.btn.w:hover{background:#FBF6EA}.btn.o{background:transparent;border-color:#fff}.btn.o:hover{background:#8d2c0b}
.prog{display:flex;align-items:center;gap:12px;font-weight:600;font-size:.95rem}.bar{flex:0 1 220px;height:9px;background:#7E2608;border-radius:5px;overflow:hidden}.bar i{display:block;height:100%;background:var(--buttercup)}.ld{margin:12px 0 0}.ld a{color:#fff}
</style>
