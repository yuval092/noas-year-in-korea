<script>
import {pack} from '../lib/gift.mjs';let n=$state(''),f=$state(''),msg=$state('');const ok=$derived(n.trim());const link=$derived(ok?(typeof location==='undefined'?'':location.origin)+'/'+pack({n,f}):'');
async function copy(){try{await navigator.clipboard.writeText(link);msg='הקישור הועתק. אפשר לשלוח.'}catch{msg='ההעתקה לא הצליחה. אפשר לסמן את הקישור ולהעתיק ידנית.'}}
</script>
<label for="gn">כמה מילים בשבילה</label><textarea id="gn" class="field" rows="7" maxlength="1500" bind:value={n}></textarea>
<label for="gf">חתימה</label><input id="gf" class="field d" maxlength="40" bind:value={f}>
<p style="margin-top:18px"><button class="btn" type="button" disabled={!ok} onclick={copy}>להעתיק את הקישור</button></p><p aria-live="polite"><b>{msg}</b></p>
{#if link}<p class="lk" dir="ltr">{link}</p>{/if}
<style>label{display:block;font-weight:700;margin:16px 0 4px}.d{max-width:280px}.lk{overflow-wrap:anywhere;font:500 .85rem/1.5 ui-monospace,Menlo,monospace;background:var(--card);border-radius:14px;padding:14px;max-height:9em;overflow:auto;user-select:all}</style>
