import {events,ics} from '../../../../lib/cal.mjs';import {each} from '../../../../i18n/index.mjs';
export const getStaticPaths=()=>each(l=>events(l).filter(e=>e.s).map(e=>({params:{id:e.id},props:{e}})));
export const GET=({params:{lang='en'},props:{e}})=>new Response(ics([e],e.n,lang),{headers:{'content-type':'text/calendar; charset=utf-8'}});
