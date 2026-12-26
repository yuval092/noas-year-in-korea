<script>
import Names from './Names.svelte';import {art} from '../lib/art.mjs';
import {onMount} from 'svelte';import {makeIndex,find} from '../lib/search.mjs';let q=$state(''),ix=$state.raw(null),err=$state(false);
onMount(()=>{q=q||new URLSearchParams(location.search).get('q')||'';fetch('/data/search.json').then(r=>r.json()).then(d=>ix=makeIndex(d)).catch(()=>err=true)});
const r=$derived(ix&&q.trim()?find(ix,q).slice(0,40):[]);$effect(()=>{if(ix)history.replaceState(null,'',q?'?q='+encodeURIComponent(q):location.pathname)});
</script>
<form role="search" onsubmit={e=>e.preventDefault()}><label class="vh" for="q">חיפוש</label><input id="q" class="field" type="search" bind:value={q} placeholder="מקום, אוכל, עיר, פסטיבל" autocomplete="off" enterkeyhint="search"></form>
<p aria-live="polite" class="c">{#if err}החיפוש לא נטען. כדאי לרענן.{:else if q.trim()&&ix}{r.length===1?'תוצאה אחת':r.length?`${r.length} תוצאות`:'לא נמצא כלום. אפשר לנסות מילה אחרת, או שם בקוריאנית.'}{/if}</p>
{#if ix&&!q.trim()}<div class="dw">{@html art('search-idle','fish')}</div>{:else if ix&&!r.length}<div class="dw">{@html art('empty-search','cat')}</div>{/if}<ul class="rows">{#each r as x (x.id)}<li><a href={x.u}><div><b>{x.t}</b> <span class="tag">{x.k}</span>{#if x.l}<Names l={x.l} e={x.e} c={x.c}/>{/if}<small>{x.s}</small></div></a></li>{/each}</ul>
<style>.field{font-size:1.2rem;min-height:56px}.c{margin:12px 0;font-weight:700}</style>
