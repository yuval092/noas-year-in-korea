import {events,ics,NAMES} from '../../../lib/cal.mjs';import {data} from '../../../lib/data.mjs';import {each} from '../../../i18n/index.mjs';
export const getStaticPaths=()=>each(()=>Object.keys(NAMES).map(c=>({params:{c}})));
export const GET=({params:{c,lang='en'}})=>{const {T,countries}=data(lang);return new Response(ics(events(lang).filter(e=>e.c===c),c==='il'?T('Jewish and Israeli days'):T('{x}: festivals and holidays',{x:countries[c].name}),lang),{headers:{'content-type':'text/calendar; charset=utf-8'}})};
