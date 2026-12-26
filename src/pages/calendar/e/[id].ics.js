import {events,ics} from '../../../lib/cal.mjs';export const getStaticPaths=()=>events.filter(e=>e.s).map(e=>({params:{id:e.id},props:{e}}));
export const GET=({props:{e}})=>new Response(ics([e],e.n),{headers:{'content-type':'text/calendar; charset=utf-8'}});
