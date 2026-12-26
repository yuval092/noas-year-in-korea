// Her data: one flat map of items, each {v: value|null, t: time}. Newest wins, item by item. Trips are merged place by place.
import {pick,stamp,fix} from './tripmerge.mjs';
export const KEY='fsk.v1';
export const merge=(a={},b={})=>{const o={...a};for(const k in b)o[k]=pick(k,o[k],b[k]);return o};
const OK=/^(save|been|task|route|exp|set|trip|note):[\w.:/-]{1,120}$/;
export const clean=o=>{const r={};if(o&&typeof o==='object')for(const k in o)if(OK.test(k)&&o[k]&&Number.isFinite(o[k].t)&&'v' in o[k])r[k]={v:o[k].v,t:o[k].t};return r};
let mem={};let storageOk=true;const subs=new Set();
// how far this device's clock is from the server's, when it is wrong
let off=0;try{off=+localStorage.getItem('fsk.dt')||0}catch{}
function read(){try{return clean(JSON.parse(localStorage.getItem(KEY)||'{}'))}catch{storageOk=false;return{}}}
export function load(){mem=merge(mem,read());return mem}
function write(){try{localStorage.setItem(KEY,JSON.stringify(mem));storageOk=true}catch{storageOk=false}}
export const canStore=()=>storageOk;
export const get=k=>mem[k]?.v??null;
export const all=()=>mem;
export const list=p=>Object.entries(mem).filter(([k,x])=>k.startsWith(p+':')&&x.v!=null).map(([k,x])=>[k.slice(p.length+1),x.v,x.t]);
export function set(k,v,silent){load();const t=Math.max(Date.now()+off,(mem[k]?.t||0)+1);if(k.startsWith('trip:'))v=stamp(mem[k]?.v,v,t);mem={...mem,[k]:{v,t}};write();emit(silent?'remote':'local')}
export function absorb(o,now){const before=JSON.stringify(mem);load();o=clean(o);
 if(Number.isFinite(now)){off=Math.abs(now-Date.now())>30000?now-Date.now():0;try{localStorage.setItem('fsk.dt',off)}catch{}for(const x of [mem,o])for(const k in x)x[k]=fix(x[k],now)}
 mem=merge(mem,o);if(JSON.stringify(mem)!==before){write();emit('remote')}}
function emit(why){for(const f of subs)f(mem,why)}
export function subscribe(f){subs.add(f);f(mem,'init');return()=>subs.delete(f)}
if(typeof window!=='undefined'){load();window.addEventListener('storage',e=>{if(e.key===KEY){mem=merge(mem,read());emit('remote')}})}
