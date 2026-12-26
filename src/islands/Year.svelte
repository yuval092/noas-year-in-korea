<script>
import Names from './Names.svelte';
import {onMount} from 'svelte';import {get,set,list,subscribe} from '../lib/state.mjs';import {LANDING,parse,phase} from '../lib/phase.mjs';import {MONTHS,LEVEL_HE} from '../lib/weather.mjs';import {art} from '../lib/art.mjs';import {seoulToday} from '../lib/moments.mjs';
let {Y,tasks,routes}=$props();let v=$state(0),P=$state.raw([]),live=$state(false);
onMount(()=>{live=true;fetch('/data/places.json').then(r=>r.json()).then(d=>P=d).catch(()=>{});return subscribe(()=>v++)});
const landing=$derived((v,live?get('set:landing')??LANDING:LANDING));const ph=$derived(phase(landing));const now=$derived(live?new Date(seoulToday()):null);
const start=$derived.by(()=>{const l=parse(landing);if(l!=null){const d=new Date(l);return[d.getUTCFullYear(),d.getUTCMonth()]}if(now)return[now.getUTCFullYear(),now.getUTCMonth()];return[2027,1]});
const by=$derived(new Map(P.map(p=>[p.id,p])));const done=$derived((v,new Set(live?list('task').map(x=>x[0]):[])));
const M=$derived(Array.from({length:12},(_,i)=>{v;const y=start[0]+Math.floor((start[1]+i)/12),m=(start[1]+i)%12;const x=Y.find(q=>q.m===m+1);const a=Date.UTC(y,m,1),b=Date.UTC(y,m+1,1);const L=parse(landing);
 const T=L==null?[]:tasks.filter(t=>t.day!=null&&!done.has(t.id)&&!(ph.day>=0&&['visa','before'].includes(t.phase))&&L+t.day*864e5>=a&&L+t.day*864e5<b);
 const D=live?list('been').filter(([,,t])=>{const d=new Date(t);return d.getFullYear()===y&&d.getMonth()===m}).map(([id])=>({p:by.get(id),n:get('note:'+id)})).filter(q=>q.p):[];
 const R=live?list('route').filter(([,q])=>q?.m===m+1).map(([k])=>routes.find(r=>r.key===k)).filter(Boolean):[];
 return{...x,i,y,T,D,R,st:now?(b<=now.getTime()?'past':a<=now.getTime()?'now':'next'):'next'}}).filter(x=>x.main));
const small=m=>(v,live&&get('set:small-'+m)!=null);const got=$derived(Y.filter(x=>small(x.m)).length);
</script>
{#if live&&!ph.known}<p class="note">החודשים מתחילים מהיום. עם <a href="/mine/#landing">תאריך נחיתה</a> הם יתחילו מהשבוע הראשון שלך.</p>{/if}
<p class="ct">דברים קטנים שכבר קרו: <b>{got}</b> מתוך 12</p>
<ol>{#each M as x (x.m)}<li class={`${x.st} s${x.m%12<3?0:x.m<6?1:x.m<9?2:3}`}><details open={x.st==='now'||(x.i===0&&x.st!=='past')}><summary><span class="mo">{MONTHS[x.m-1]}<small>{x.y}</small></span><span class="ti">{x.title}</span></summary><div class="pi">{@html art('y'+x.m,x.k,'kr')}</div><div class="bd">
<p>{x.text}</p><p class="tags"><span class={`tag ${x.score}`}>מזג אוויר בסיאול: {LEVEL_HE[x.score]}</span></p>
<div class="go"><span class="gb"><a class="btn" href={x.main.url}>{x.main.he}</a><Names l={x.main.loc} e={x.main.en}/></span>{#each x.also as a}<span class="gb"><a class="btn alt" href={a.url}>{a.he}</a><Names l={a.loc} e={a.en}/></span>{/each}</div>
{#if x.away}<p class="aw">ואם יוצאים מקוריאה: <a href={x.away.url}>{x.away.he}</a> ({x.away.c})</p>{/if}
<label class="tiny hand"><input type="checkbox" checked={small(x.m)} onchange={e=>set('set:small-'+x.m,e.currentTarget.checked?1:null)}><span>{x.small}</span></label>
{#if x.R.length}<h3>תכננת לחודש הזה</h3><ul class="rows">{#each x.R as r}<li><a href={r.url}><b>{r.title}</b></a></li>{/each}</ul>{/if}
{#if x.T.length}<h3>לסדר החודש</h3><ul class="rows">{#each x.T as t}<li><a href={`/todo/#${t.id}`}><b>{t.title}</b></a></li>{/each}</ul>{/if}
{#if x.F.length}<h3>{x.st==='now'?'קורה עכשיו':'פסטיבלים בחודש הזה'}</h3><ul class="rows">{#each x.F as f}<li><a href={`/kr/festivals/#${f.id}`}><div><b>{f.name}</b><Names l={f.local} e={f.en}/><small>{f.where}</small></div></a></li>{/each}</ul>{/if}
{#if x.D.length}<div class="di"><h3>היומן</h3>{#each x.D as d}<p><a href={d.p.url}>{d.p.he}</a><Names l={d.p.loc} e={d.p.en} c={d.p.c}/>{#if d.n}<span class="hand">{d.n}</span>{/if}</p>{/each}</div>{/if}
<p class="mm"><a href={`/calendar/${x.m}/`}>כל מה שקורה ב{MONTHS[x.m-1]}</a></p></div></details></li>{/each}</ol>
<p class="sm">מקומות שתסמני "הייתי כאן", וההערות שתכתבי בהם, נכנסים מעצמם ליומן של אותו חודש.</p>
<style>
ol{list-style:none;margin:18px 0 0;padding:0;display:grid;gap:12px}li{--c:#1E4FA0}.s1{--c:#C2456A}.s2{--c:#0F6A53}.s3{--c:#B3270F}
details{border-radius:22px;background:var(--card);overflow:hidden}summary{display:flex;align-items:center;gap:16px;cursor:pointer;list-style:none;background:var(--c);color:#fff;padding:14px 20px;min-height:82px}summary::-webkit-details-marker{display:none}.mo{font:700 clamp(2.5rem,10vw,3.6rem)/.85 var(--disp);min-width:3.1em}.mo small{display:block;font:600 .85rem/1.2 var(--txt);margin-top:5px}.ti{font-weight:700;font-size:1.12rem;line-height:1.35;flex:1}summary::after{content:"";width:12px;height:12px;border:solid #fff;border-width:0 3px 3px 0;transform:rotate(45deg);transition:transform .2s;flex:none;margin-inline-end:4px}details[open] summary::after{transform:rotate(225deg)}.past summary{filter:saturate(.45)}.now summary{outline:4px solid var(--buttercup);outline-offset:-4px;border-radius:22px 22px 0 0}
.pi{height:clamp(170px,46vw,300px)}.pi :global(svg){width:100%;height:100%}.bd{padding:20px 20px 14px}.bd>p{max-width:62ch}.gb{display:grid;gap:5px;justify-items:start;max-width:260px}.go{display:flex;flex-wrap:wrap;gap:10px;margin:14px 0}.go .btn{--acc:var(--c);--acc-d:var(--c)}.go .alt{--acct:var(--ink)}.aw{font-weight:600}.tiny{display:flex;gap:12px;align-items:center;background:var(--note);border-radius:4px 20px 20px 20px;padding:12px 16px;margin:14px 0;font-size:1.32rem;line-height:1.25;cursor:pointer;max-width:560px}.tiny input{width:26px;height:26px;flex:none;accent-color:var(--green)}.tiny input:checked+span{text-decoration:line-through;text-decoration-thickness:2px}
h3{margin:20px 0 4px}.di{border-top:3px dashed var(--fline);margin-top:18px}.di p{margin:0 0 10px}.di a{font-weight:700}.di .hand{display:block;font-size:1.2rem}.mm{margin-top:16px;font-weight:700}.ct b{font:700 2.2rem/1 var(--disp);vertical-align:-.1em}.sm{color:var(--soft);margin-top:18px}
@media(min-width:900px){ol{gap:16px}.bd{padding:26px 28px 18px}}
</style>
