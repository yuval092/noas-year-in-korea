// Her data: one flat map of items, each {v: value|null, t: time}. Newest wins, item by item.
export const KEY='fsk.v1';
export const merge=(a={},b={})=>{const o={...a};for(const k in b){const x=o[k],y=b[k];if(!x||y.t>x.t||(y.t===x.t&&JSON.stringify(y.v)>JSON.stringify(x.v)))o[k]=y}return o};
const OK=/^(save|been|task|route|exp|set|trip|note):[\w.:/-]{1,120}$/;
export const clean=o=>{const r={};if(o&&typeof o==='object')for(const k in o)if(OK.test(k)&&o[k]&&Number.isFinite(o[k].t)&&'v' in o[k])r[k]={v:o[k].v,t:o[k].t};return r};
let mem={};let storageOk=true;const subs=new Set();
function read(){try{return clean(JSON.parse(localStorage.getItem(KEY)||'{}'))}catch{storageOk=false;return{}}}
export function load(){mem=merge(mem,read());return mem}
function write(){try{localStorage.setItem(KEY,JSON.stringify(mem));storageOk=true}catch{storageOk=false}}
export const canStore=()=>storageOk;
export const get=k=>mem[k]?.v??null;
export const all=()=>mem;
export const list=p=>Object.entries(mem).filter(([k,x])=>k.startsWith(p+':')&&x.v!=null).map(([k,x])=>[k.slice(p.length+1),x.v,x.t]);
export function set(k,v,silent){load();mem={...mem,[k]:{v,t:Math.max(Date.now(),(mem[k]?.t||0)+1)}};write();emit(silent?'remote':'local')}
export function absorb(o){const before=JSON.stringify(mem);mem=merge(load(),clean(o));if(JSON.stringify(mem)!==before){write();emit('remote')}}
export function wipe(){mem={};try{localStorage.removeItem(KEY)}catch{}emit('remote')}
function emit(why){for(const f of subs)f(mem,why)}
export function subscribe(f){subs.add(f);f(mem,'init');return()=>subs.delete(f)}
if(typeof window!=='undefined'){load();window.addEventListener('storage',e=>{if(e.key===KEY){mem=merge(mem,read());emit('remote')}})}
