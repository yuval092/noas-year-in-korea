<script>
// Opens from any button with data-trip="place id".
import {onMount} from 'svelte';import {Dialog} from 'bits-ui';import {list,subscribe} from '../lib/state.mjs';import {newTrip,addTo} from '../lib/trips.mjs';import {icon} from '../lib/icons.mjs';import {parse} from '../lib/phase.mjs';
let open=$state(false),id=$state(''),v=$state(0),name=$state('');const T=$derived((v,list('trip').sort((a,b)=>b[2]-a[2])));
onMount(()=>{const c=e=>{const b=e.target.closest?.('[data-trip]');if(b){e.preventDefault();id=b.dataset.trip;name='';open=true}};document.addEventListener('click',c);const u=subscribe(()=>v++);return()=>{document.removeEventListener('click',c);u()}});
const day=(s,i)=>{const t=parse(s);if(t==null)return`Day ${i+1}`;const d=new Date(t+i*864e5);return`${['Sun','Mon','Tue','Wed','Thu','Fri','Sat'][d.getUTCDay()]} ${d.getUTCDate()}`};
const put=(k,i,n)=>{addTo(k,id,i);window.keepOffline?.([document.querySelector(`[data-trip="${id}"]`)?.dataset.url].filter(Boolean));open=false;window.toast?.(`Added to ${n}`)};const fresh=()=>{const n=name.trim()||'My trip';put(newTrip(n),0,n)};
</script>
<Dialog.Root bind:open><Dialog.Portal><Dialog.Overlay class="shade"/><Dialog.Content class="dlg"><Dialog.Title class="dt">Add to a trip</Dialog.Title><Dialog.Description class="vh">Choose a trip and a day, or start a new trip.</Dialog.Description>
{#each T as [k,t] (k)}<div class="t"><b>{t.n}</b><div class="btns">{#each t.d as x,i}<button class="chip" type="button" disabled={x.includes(id)} onclick={()=>put(k,i,t.n)}>{day(t.s,i)}{#if x.includes(id)}{@html icon('check')}{/if}</button>{/each}<button class="chip" type="button" onclick={()=>put(k,t.d.length,t.n)}>{@html icon('plus')}New day</button></div></div>{/each}
<form onsubmit={e=>{e.preventDefault();fresh()}}><label for="tn">{T.length?'Or start a new trip':'Name your trip'}</label><div class="nw"><input id="tn" class="field" maxlength="60" placeholder="Autumn in Andong" bind:value={name}><button class="btn">Create</button></div></form>
<Dialog.Close class="btn q cl">Cancel</Dialog.Close></Dialog.Content></Dialog.Portal></Dialog.Root>
<style>:global(.dt){font:800 1.3125rem/1.2 var(--round);margin-bottom:14px}.t{padding:12px 0;border-bottom:1px solid var(--line)}.t b{display:block;font-family:var(--round);margin-bottom:9px}.btns{gap:8px}.chip[disabled]{opacity:.5}form{margin:16px 0 12px}label{display:block;color:var(--text-2);font-size:.9375rem;margin-bottom:8px}.nw{display:flex;gap:8px}.nw .field{background:var(--slate)}:global(.cl){width:100%}</style>
