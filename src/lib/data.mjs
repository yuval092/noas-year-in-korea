import {REGIONS,COUNTRIES,CATS,CATACC} from '../data/regions.meta.mjs';import {level} from './weather.mjs';import {parse as yaml} from 'yaml';import {kindOf} from './kinds.mjs';import rates from '../data/rates.json';import {setRates} from './text.mjs';
setRates(rates.perShekel);
const files=import.meta.glob('../data/regions/*.json',{eager:true,import:'default'});
const countries=import.meta.glob('../data/country.*.json',{eager:true,import:'default'});
const md=import.meta.glob('../data/guides/*.md',{eager:true,query:'?raw',import:'default'});
// Places whose hours and prices were checked one by one: {d: date, by: 'official'|'second'|'none', url, title}
const factFile=import.meta.glob('../data/facts.json',{eager:true,import:'default'});const FACTS=Object.values(factFile)[0]||{};
export const regions=REGIONS.map(m=>{const d=files[`../data/regions/${m.id}.json`];return d?{...d,...m,vibe:d.vibe,scores:d.climate.months.map(level),url:`/${m.country}/${m.id}/`}:null}).filter(Boolean);
export const region=id=>regions.find(r=>r.id===id);
export const places=regions.flatMap(r=>r.places.map(p=>({...p,region:r.id,country:r.country,k:kindOf({...p,country:r.country}),accent:CATACC[p.category],regionHe:r.he,url:`/${r.country}/${r.id}/${p.id}/`,fact:FACTS[p.id]})));
const popFile=import.meta.glob('../data/pop.json',{eager:true,import:'default'});const POP=Object.values(popFile)[0]||{};
for(const r of regions){const L=places.filter(p=>p.region===r.id).sort((a,b)=>(b.fame||b.fit)-(a.fame||a.fit)||(POP[b.id]||0)-(POP[a.id]||0));L.forEach((p,i)=>p.rank=i+1)}
export const place=id=>places.find(p=>p.id===id);
export const routes=regions.flatMap(r=>r.routes.map(t=>({...t,key:`${r.id}/${t.id}`,region:r.id,country:r.country,accent:r.accent,regionHe:r.he,url:`/routes/${r.id}/${t.id}/`})));
export const country=id=>countries[`../data/country.${id}.json`];
export const festivals=Object.keys(COUNTRIES).flatMap(c=>(country(c)?.festivals||[]).map(f=>({...f,country:c})));
export const guides=Object.fromEntries(Object.entries(md).map(([k,v])=>{const id=k.split('/').pop().replace('.md','');const m=/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/.exec(v);return[id,{id,...yaml(m[1]),body:m[2],url:`/${id}/`}]}));
export {COUNTRIES,CATS,REGIONS};
export const TOUR=['','של מקומיים','בעיקר מקומיים','מעורב','תיירותי','תיירותי מאוד'];export const FAME=['','כמעט לא מוכר','מוכר באזור','מוכר למטיילים','מפורסם','אייקון'];
export const byRank=(a,b)=>a.rank-b.rank;
export const EFFORT={easy:'הליכה קלה',medium:'הליכה בינונית',hard:'הליכה מאומצת'};
export const byFit=(a,b)=>b.fit-a.fit||(['food','history','village'].includes(b.category)-['food','history','village'].includes(a.category));
