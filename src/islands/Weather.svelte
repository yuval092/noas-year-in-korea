<script>
import {onMount} from 'svelte';import {sky,word,air} from '../lib/sky.mjs';let {ll,k,calm}=$props();let s=$state(null);onMount(()=>{sky(ll,k).then(x=>s=x).catch(()=>{})});
const t=$derived(s?`Today: ${word(s.code)[1]}, ${s.t}°${Math.abs(s.feel-s.t)>2?`, feels like ${s.feel}°`:''}. This week ${Math.min(...s.days.map(d=>d.lo))}° to ${Math.max(...s.days.map(d=>d.hi))}°${s.days.some(d=>d.r>=60)?', with rain':''}. ${air(s.pm)}`:calm);
</script>
<p class="s" style="margin-top:9px">{t}</p>
