import {events,ics,NAMES} from '../../lib/cal.mjs';export const getStaticPaths=()=>Object.keys(NAMES).map(c=>({params:{c}}));
export const GET=({params:{c}})=>new Response(ics(events.filter(e=>e.c===c),c==='il'?'Jewish and Israeli days':`${NAMES[c]}: festivals and holidays`),{headers:{'content-type':'text/calendar; charset=utf-8'}});
