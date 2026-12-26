// Everything the pages know, joined once per language at build time. data('en') or data('he').
import {COUNTRIES,AREAS} from '../data/areas.mjs';import {level} from './weather.mjs';import {placeLevels,code} from './months.mjs';import {parse as yaml} from 'yaml';import rates from '../data/rates.json';import {link,tr} from '../i18n/index.mjs';
import tEn from '../data/checklist.json';import eEn from '../data/emergency.json';import dEn from '../data/today.json';
const G=import.meta.glob('../data/**/*.json',{eager:true,import:'default'}),MD=import.meta.glob('../data/**/guides/*.md',{eager:true,query:'?raw',import:'default'});
const file=(lang,f)=>(lang==='he'&&G[`../data/he/${f}`])||G[`../data/${f}`];const md=(lang,id)=>(lang==='he'&&MD[`../data/he/guides/${id}.md`])||MD[`../data/guides/${id}.md`];
export {COUNTRIES,rates};
export const GUIDES=[['Arriving',[['visa','ticket'],['first-month','suitcase-rolling']]],['Every day',[['eating','bowl-food'],['health','heartbeat'],['safety','shield-check'],['shopping-beauty','shopping-bag'],['learning-korean','graduation-cap'],['work','wallet']]],['People and fun',[['meeting-people','chats-circle'],['going-out','moon-stars'],['kpop-drama','microphone-stage']]],['From home',[['israeli-life','star-of-david']]]];
export const pinClass=a=>({food:'food',night:'food',cafe:'food',mountain:'nature',sea:'nature',garden:'nature',lake:'nature'}[a]||'');
export const pinIcon=a=>({palace:'bank-fill',wall:'bank-fill',village:'house-line-fill',food:'bowl-food-fill',night:'moon-stars-fill',mountain:'mountains-fill',sea:'waves-fill',garden:'flower-lotus-fill',museum:'palette-fill',cafe:'coffee-fill',spring:'drop-fill',city:'buildings-fill',lake:'waves-fill',train:'train-simple-fill'}[a]);
const made={};
// every country, area, region and place has: en and he (always), name (in this language) and alt (in the other one)
export function data(lang='en'){if(made[lang])return made[lang];const he=lang==='he',to=link(lang),T=tr(lang);const named=o=>({...o,name:he?o.he:o.en,alt:he?o.en:o.he});
 const countries=Object.fromEntries(Object.entries(COUNTRIES).map(([c,o])=>[c,named({...o,c,url:to(`/${c}/`)})]));
 const areas=AREAS.map(a=>({...named(a),short:he?a.shortHe||a.he:a.short,url:to(`/explore/${a.id}/`)}));
 const regions=areas.flatMap(a=>a.r.map(id=>file(lang,`regions/${id}.json`)).filter(Boolean)).map(r=>({...named({...r,he:r.he.split(':')[0]}),url:to(`/${r.c}/${r.id}/`),levels:r.climate.map((c,i)=>level(c,r.months?.[i]?.adj||0,r.c))}));
 const cost=p=>p.free?T('Free'):p.amount?T('about ₪{n}',{n:Math.max(1,Math.round(p.amount/rates.perShekel[p.c]))}):'';
 const places=regions.flatMap(r=>r.places.map(p=>({...named(p),c:r.c,rg:r.id,region:r.name,url:`${r.url}${p.id}/`,levels:placeLevels(r.levels,p.months,p.rain)}))).map(p=>({...p,shekels:cost(p),mc:code(p.levels)}));
 const PB=new Map(places.map(p=>[p.id,p])),RB=new Map(regions.map(r=>[r.id,r])),AB=new Map(areas.map(a=>[a.id,a]));
 const routes=regions.flatMap(r=>r.routes.map(t=>({...t,key:`${r.id}/${t.id}`,rg:r.id,c:r.c,region:r.name,url:to(`/routes/${r.id}/${t.id}/`)})));
 const longs=Object.keys(COUNTRIES).flatMap(c=>{const L=file(lang,`long.${c}.json`)||[];let d;return L.map(t=>{d=0;const legs=t.legs.map((l,i)=>{const from=d+1;d+=l.days.length;const S=l.days.flatMap(x=>x.stops).map(i=>PB.get(i)).filter(p=>p&&p.rg===l.region);const R=RB.get(l.region),m=k=>S.length?S.reduce((a,p)=>a+p.ll[k],0)/S.length:R.pin[k];return{...l,n:i+1,from,to:d,ll:[m(0),m(1)],area:AB.get(R.area),r:R}});return{...t,legs,of:L.length,key:`long/${t.id}`,url:to(`/long/${t.id}/`)}})});
 const country=c=>file(lang,`country.${c}.json`);
 const guides=Object.fromEntries(Object.keys(MD).filter(k=>!k.includes('/he/')).map(k=>{const id=k.split('/').pop().slice(0,-3);const m=/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/.exec(md(lang,id));return[id,{id,...yaml(m[1]),body:m[2],url:to(`/${id}/`)}]}));
 return made[lang]={lang,he,to,T,countries,areas,area:id=>AB.get(id),regions,region:id=>RB.get(id),places,place:id=>PB.get(id),inRegion:id=>places.filter(p=>p.rg===id),routes,longs,long:id=>longs.find(t=>t.id===id),country,festivals:Object.keys(COUNTRIES).flatMap(c=>(country(c)?.festivals||[]).map(f=>({...f,c}))),guides,tasks:file(lang,'checklist.json')||tEn,emergency:file(lang,'emergency.json')||eEn,moments:[...(file(lang,'today.json')||dEn),...file(lang,'calendar.json').filter(e=>e.c==='il'&&e.s).map(e=>[e.s,e.n,e.t])],calendar:file(lang,'calendar.json')}}
