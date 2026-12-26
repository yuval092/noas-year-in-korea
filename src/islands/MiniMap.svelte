<script>
import {onMount} from 'svelte';import {mount} from '../lib/map.mjs';import {use} from '../i18n/index.mjs';let {p,lang='en'}=$props();const {T,to}=use(lang);let el;onMount(()=>{let M,g=false;(async()=>{try{M=await mount(el,{center:[p.ll[1],p.ll[0]],zoom:13.2,still:true,places:[p],cluster:false,lang});if(g)return M.remove();await M.done;M.select(p.id,{fly:false})}catch{}})();return()=>{g=true;M?.remove()}});
</script>
<div class="w"><div bind:this={el} class="m" aria-hidden="true" inert></div><a href={to(`/map/?at=${p.id}`)} aria-label={T('Open {p} on the map',{p:p.n})}></a></div>
<style>.w{position:relative;height:160px;border-radius:var(--r-list);overflow:hidden;background:var(--land)}.m{position:absolute!important;inset:0}a{position:absolute;inset:0}.m :global(.maplibregl-ctrl){margin:0 4px 4px}</style>
