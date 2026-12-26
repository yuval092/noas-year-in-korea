<script>
import {onMount} from 'svelte';import {get,set,list,subscribe} from '../lib/state.mjs';import {newTrip,addTo} from '../lib/trips.mjs';let {id,c,name,he,address}=$props();let v=$state(0),d,tr,msg=$state(''),note=$state(''),open=$state(false);
onMount(()=>subscribe(()=>{v++;if(!open)note=get('note:'+id)||'';open=!!note||open}));const trips=$derived((v,list('trip').sort((a,b)=>b[2]-a[2])));
const SAY={kr:['여기로 가 주세요.','택시 기사님께'],jp:['ここまでお願いします。','運転手さんへ'],tw:['請載我到這裡，謝謝。','司機大哥您好']};const LG={kr:'ko',jp:'ja',tw:'zh-Hant'};
async function share(){const u=location.href;try{if(navigator.share)await navigator.share({title:he,url:u});else{await navigator.clipboard.writeText(u);msg='הקישור הועתק'}}catch{}}
function put(k,day){addTo(k,id,day);tr.close();msg='נוסף לטיול'}
</script>
<button class="btn alt" type="button" onclick={()=>tr.showModal()}>לטיול שלי</button>
<button class="btn alt" type="button" onclick={()=>d.showModal()}>כרטיס לנהג</button>
<button class="btn alt" type="button" onclick={share}>לשתף</button>
<button class="btn alt" type="button" aria-expanded={open} onclick={()=>open=!open}>הערה שלי</button>
<span class="m" aria-live="polite">{msg}</span>
{#if open}<label class="nt"><span class="vh">הערה פרטית</span><textarea class="field hand" rows="2" maxlength="600" placeholder="מה לזכור מכאן? נשמר רק אצלך." bind:value={note} onchange={()=>set('note:'+id,note.trim()||null)}></textarea></label>{/if}
<dialog bind:this={d} class="taxi" aria-label="כרטיס לנהג" onclick={e=>e.target===d&&d.close()}><div dir="ltr" lang={LG[c]}><p>{SAY[c][1]}</p><h2>{name}</h2><p class="ad">{address}</p><p class="go">{SAY[c][0]}</p></div><button class="btn gold" type="button" onclick={()=>d.close()}>לסגור</button></dialog>
<dialog bind:this={tr} class="pick" aria-label="להוסיף לטיול" onclick={e=>e.target===tr&&tr.close()}><h2>לאיזה טיול?</h2>{#each trips as [k,t]}<div class="t"><b>{t.n}</b><div class="chips">{#each t.d as x,i}<button class="chip" type="button" disabled={x.includes(id)} onclick={()=>put(k,i)}>יום {i+1}{x.includes(id)?' (כבר שם)':''}</button>{/each}<button class="chip" type="button" onclick={()=>put(k,t.d.length)}>יום חדש</button></div></div>{/each}<div class="acts"><button class="btn" type="button" onclick={()=>put(newTrip(),0)}>טיול חדש</button><button class="btn alt" type="button" onclick={()=>tr.close()}>ביטול</button></div></dialog>
<style>.m{align-self:center;font-weight:700}.nt{flex-basis:100%}textarea{padding:10px 16px}
dialog{border:0;padding:0;color:var(--ink);background:var(--card)}dialog::backdrop{background:#0b1526cc}.taxi{width:100vw;height:100dvh;max-width:none;max-height:none;background:#fff;color:#000;padding:26px 22px;flex-direction:column;justify-content:space-between}.taxi[open]{display:flex}.taxi h2{font:800 clamp(2.6rem,13vw,6rem)/1.12 NotoKR,"Noto Sans KR","Apple SD Gothic Neo","Hiragino Sans","PingFang TC",sans-serif;margin:10px 0 18px;overflow-wrap:anywhere}.taxi p{font-size:1.4rem;margin:0}.taxi .ad{font-size:clamp(1.4rem,6vw,2.4rem);line-height:1.35;font-weight:600}.taxi .go{margin-top:28px;font-size:1.8rem;font-weight:700}
.pick{margin:auto;border-radius:22px;padding:22px;width:min(92vw,460px)}.pick h2{margin-bottom:12px}.t{padding-block:12px;border-top:1px solid var(--line)}.t b{display:block;margin-bottom:8px;font-size:1.1rem}.acts{display:flex;gap:10px;margin-top:18px}</style>
