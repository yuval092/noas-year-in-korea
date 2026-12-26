<script>
// The card for a chosen place, on the map and beside it.
import {ART} from '../lib/art.mjs';import {icon} from '../lib/icons.mjs';import {get,set,subscribe} from '../lib/state.mjs';import {onMount} from 'svelte';import {bloom,LEVEL,MONTHS,range} from '../lib/months.mjs';
let {p,km='',onclose,more}=$props();let v=$state(0);onMount(()=>subscribe(()=>v++));const on=$derived((v,get('save:'+p.id)!=null));const LG={kr:'ko',jp:'ja',tw:'zh-Hant'};
const q=$derived(encodeURIComponent(p.c==='kr'?`${p.n.split(/,| and | \(/)[0]} ${p.l.split(/[·,(]/)[0]}`:p.l.split(/[·、，（]/)[0]));
const LV={G:'great',O:'ok',M:'maybe',N:'no'};const now=new Date().getMonth();const best=$derived.by(()=>{const L=[...p.m];const k=L.includes('G')?'G':'O';return range(L.flatMap((x,i)=>x===k?[i+1]:[]))});
const save=()=>{set('save:'+p.id,on?null:1);if(on)window.toast?.('Removed from Saved');else{window.keepOffline?.([p.u]);window.toast?.('Saved');dispatchEvent(new CustomEvent('firstsave'))}};
</script>
<div class="pc"><span class="th big">{@html ART[p.a]}</span><div class="b"><h2><a href={p.u}>{p.n}</a></h2><p class="s"><span lang={LG[p.c]}>{p.l}</span>, {p.rn}</p>{#if p.t||p.p||km}<p class="f">{[km,p.t&&p.t[0].toUpperCase()+p.t.slice(1),p.p].filter(Boolean).join(', ')}</p>{/if}</div>{#if onclose}<button class="rb x" type="button" aria-label="Close" onclick={onclose}>{@html icon('x')}</button>{/if}</div>
<p class="d">{p.s}</p>
<p class="w s">{@html bloom(LV[p.m[now]])}<span>{MONTHS[now]}: {LEVEL[LV[p.m[now]]].toLowerCase()}.{best?` Best ${best==="all year"?best:`in ${best}`}.`:''}</span></p>
<div class="btns ro"><a class="btn" style="flex:1;min-width:0" target="_blank" rel="noopener" href={`https://www.google.com/maps/dir/?api=1&destination=${q}&travelmode=transit`}>{@html icon('navigation-arrow-fill')}Directions</a><button class="btn q" type="button" aria-pressed={on} aria-label={on?`Remove ${p.n} from Saved`:`Save ${p.n}`} class:lit={on} onclick={save}>{@html icon(on?'heart-fill':'heart')}</button><button class="btn q" type="button" data-trip={p.id} aria-label={`Add ${p.n} to a trip`}>{@html icon('plus')}</button><a class="btn q" target="_blank" rel="noopener" aria-label={`Photos of ${p.n} on Google Maps`} href={`https://www.google.com/maps/search/?api=1&query=${q}`}>{@html icon('images')}</a></div>
{#if more}{@render more()}{/if}
<style>.ro{flex-wrap:nowrap;gap:8px}.ro .btn{flex:none;padding:0 14px}.pc{display:flex;gap:14px;align-items:center}.big{width:76px;height:76px}.b{flex:1;min-width:0}h2{line-height:1.15}.f{font-size:.9375rem;margin-top:3px}.d{margin:12px 0 8px}.w{display:flex;gap:9px;align-items:center;margin-bottom:14px}.w :global(svg){width:24px;height:24px;flex:none;overflow:visible}.x{align-self:flex-start;background:var(--slate)}.lit{color:var(--rose)}</style>
