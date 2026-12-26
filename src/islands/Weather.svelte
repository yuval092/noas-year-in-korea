<script>
import {onMount} from 'svelte';import {sky,word,air,deg} from '../lib/sky.mjs';import {use} from '../i18n/index.mjs';let {ll,k,calm,lang='en'}=$props();const {T}=use(lang);let s=$state(null);onMount(()=>{sky(ll,k).then(x=>s=x).catch(()=>{})});
const t=$derived(s?[T(Math.abs(s.feel-s.t)>2?'Today: {w}, {t}°, feels like {f}°.':'Today: {w}, {t}°.',{w:word(s.code,lang)[1],t:s.t,f:s.feel}),T(s.days.some(d=>d.r>=60)?'This week {a}° to {b}°, with rain.':'This week {a}° to {b}°.',{a:Math.min(...s.days.map(d=>d.lo)),b:Math.max(...s.days.map(d=>d.hi))}),air(s.pm,lang)].filter(Boolean).map(x=>deg(x,lang)).join(' '):calm);
</script>
<p class="s" style="margin-top:9px">{t}</p>
