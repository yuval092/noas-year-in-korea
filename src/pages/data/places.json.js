import {places} from '../../lib/data.mjs';
export const GET=()=>new Response(JSON.stringify(places.map(p=>({id:p.id,c:p.c,r:p.rg,rn:p.region,n:p.en,l:p.local,s:p.short,a:p.art,ll:p.ll,m:p.mc,f:p.fame,k:p.rank,q:p.quiet?1:0,w:p.rain?1:0,x:p.free?1:0,p:p.price&&p.price.length<22?p.price:p.free?'Free':'',t:p.time||'',cd:p.closedDays,u:p.url}))),{headers:{'content-type':'application/json'}});
