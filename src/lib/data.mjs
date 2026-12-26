// Everything the pages know, joined once at build time.
import {COUNTRIES,AREAS} from '../data/areas.mjs';import {level} from './weather.mjs';import {placeLevels,code} from './months.mjs';import {parse as yaml} from 'yaml';import rates from '../data/rates.json';
const R=import.meta.glob('../data/regions/*.json',{eager:true,import:'default'});const CN=import.meta.glob('../data/country.*.json',{eager:true,import:'default'});const MD=import.meta.glob('../data/guides/*.md',{eager:true,query:'?raw',import:'default'});
export {COUNTRIES};
export const areas=AREAS.map(a=>({...a,url:`/explore/${a.id}/`}));export const area=id=>areas.find(a=>a.id===id);
export const regions=areas.flatMap(a=>a.r.map(id=>R[`../data/regions/${id}.json`]).filter(Boolean)).map(r=>({...r,url:`/${r.c}/${r.id}/`,levels:r.climate.map(level)}));
export const region=id=>regions.find(r=>r.id===id);
const cost=p=>p.free?'Free':p.amount?`about ₪${Math.max(1,Math.round(p.amount/rates.perShekel[p.c]))}`:'';
export const places=regions.flatMap(r=>r.places.map(p=>({...p,c:r.c,rg:r.id,region:r.en,url:`${r.url}${p.id}/`,levels:placeLevels(r.levels,p.months,p.rain)}))).map(p=>({...p,shekels:cost(p),mc:code(p.levels)}));
const BY=new Map(places.map(p=>[p.id,p]));export const place=id=>BY.get(id);export const inRegion=id=>places.filter(p=>p.rg===id);
export const routes=regions.flatMap(r=>r.routes.map(t=>({...t,key:`${r.id}/${t.id}`,rg:r.id,c:r.c,region:r.en,url:`/routes/${r.id}/${t.id}/`})));
export const country=c=>CN[`../data/country.${c}.json`];
export const festivals=Object.keys(COUNTRIES).flatMap(c=>(country(c)?.festivals||[]).map(f=>({...f,c})));
export const GUIDES=[['Arriving',[['visa','ticket'],['first-month','suitcase-rolling']]],['Every day',[['eating','bowl-food'],['health','heartbeat'],['safety','shield-check'],['shopping-beauty','shopping-bag'],['learning-korean','graduation-cap'],['work','wallet']]],['People and fun',[['meeting-people','chats-circle'],['going-out','moon-stars'],['kpop-drama','microphone-stage']]],['From home',[['israeli-life','star-of-david']]]];
export const guides=Object.fromEntries(Object.entries(MD).map(([k,v])=>{const id=k.split('/').pop().slice(0,-3);const m=/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/.exec(v);return[id,{id,...yaml(m[1]),body:m[2],url:`/${id}/`}]}));
export const CAT={food:'food',night:'night',mountain:'nature',sea:'nature',garden:'nature',lake:'nature',spring:'nature'};
export const pinClass=a=>({food:'food',night:'food',cafe:'food',mountain:'nature',sea:'nature',garden:'nature',lake:'nature'}[a]||'');
export const pinIcon=a=>({palace:'bank-fill',village:'house-line-fill',food:'bowl-food-fill',night:'moon-stars-fill',mountain:'mountains-fill',sea:'waves-fill',garden:'flower-lotus-fill',museum:'palette-fill',cafe:'coffee-fill',spring:'drop-fill',city:'buildings-fill',lake:'waves-fill',train:'train-simple-fill'}[a]);
export {rates};
