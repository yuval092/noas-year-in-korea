import {events} from '../../../lib/cal.mjs';import {both} from '../../../i18n/index.mjs';export const getStaticPaths=both;
export const GET=({params:{lang='en'}})=>new Response(JSON.stringify(events(lang)),{headers:{'content-type':'application/json'}});
