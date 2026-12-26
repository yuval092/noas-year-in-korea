import {events} from '../../lib/cal.mjs';export const GET=()=>new Response(JSON.stringify(events),{headers:{'content-type':'application/json'}});
