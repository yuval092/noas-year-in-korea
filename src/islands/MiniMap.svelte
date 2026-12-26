<script>
import {onMount} from 'svelte';import {mount} from '../lib/map.mjs';let {p}=$props();let el;onMount(()=>{let M,g=false;(async()=>{try{M=await mount(el,{center:[p.ll[1],p.ll[0]],zoom:13.2,still:true,places:[p],cluster:false});if(g)return M.remove();await M.done;M.select(p.id,{fly:false})}catch{}})();return()=>{g=true;M?.remove()}});
</script>
<div class="w"><div bind:this={el} class="m" aria-hidden="true" inert></div><a href={`/map/?at=${p.id}`} aria-label={`Open ${p.n} on the map`}></a></div>
<style>.w{position:relative;height:160px;border-radius:var(--r-list);overflow:hidden;background:var(--land)}.m{position:absolute!important;inset:0}a{position:absolute;inset:0}.m :global(.maplibregl-ctrl){margin:0 4px 4px 0}</style>
