import {get,set,list} from './state.mjs';import {tr} from '../i18n/index.mjs';
export function newTrip(n,lang='en'){const T=tr(lang);const k=crypto.randomUUID().slice(0,8);const c=list('trip').length+1;set('trip:'+k,{n:n||(c>1?T('Trip {n}',{n:c}):T('My first trip')),d:[[]],s:''});return k}
export function addTo(k,id,day=0){const t=get('trip:'+k);if(!t)return;const d=t.d.map(x=>[...x]);while(d.length<=day)d.push([]);if(!d[day].includes(id))d[day].push(id);set('trip:'+k,{...t,d})}
export const edit=(k,f)=>{const t=structuredClone(get('trip:'+k));f(t);set('trip:'+k,t)};
