// End-to-end encrypted sync. The code never leaves the device; the server gets a derived id and ciphertext.
import {all,absorb,subscribe} from './state.mjs';
const A='ABCDEFGHJKMNPQRSTVWXYZ23456789';const te=new TextEncoder(),td=new TextDecoder();
export const CODE_KEY='fsk.code';
export const newCode=()=>{let s='';while(s.length<28){for(const b of crypto.getRandomValues(new Uint8Array(40)))if(b<240&&s.length<28)s+=A[b%30]}return s.match(/.{4}/g).join('-')};
export const normCode=c=>{const s=(c||'').toUpperCase().replace(/[^A-Z0-9]/g,'');return s.length===28&&[...s].every(x=>A.includes(x))?s.match(/.{4}/g).join('-'):null};
const hex=b=>[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('');
const b64=u=>{let s='';for(let i=0;i<u.length;i+=8192)s+=String.fromCharCode(...u.subarray(i,i+8192));return btoa(s)};
const unb=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
export async function keys(code){const base=await crypto.subtle.importKey('raw',te.encode(code),'HKDF',false,['deriveBits','deriveKey']);const p=i=>({name:'HKDF',hash:'SHA-256',salt:te.encode('noas-year-in-korea'),info:te.encode(i)});
 return{id:hex(await crypto.subtle.deriveBits(p('id'),base,256)),key:await crypto.subtle.deriveKey(p('enc'),base,{name:'AES-GCM',length:256},false,['encrypt','decrypt'])}}
export async function seal(key,o){const iv=crypto.getRandomValues(new Uint8Array(12));const c=new Uint8Array(await crypto.subtle.encrypt({name:'AES-GCM',iv},key,te.encode(JSON.stringify(o))));const u=new Uint8Array(12+c.length);u.set(iv);u.set(c,12);return b64(u)}
export async function open(key,s){const u=unb(s);return JSON.parse(td.decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:u.subarray(0,12)},key,u.subarray(12))))}
let K=null,rev=0,busy=false,again=false,timer;export let status='off';const ws=new Set();
export const watch=f=>{ws.add(f);f(status);return()=>ws.delete(f)};const say=s=>{status=s;ws.forEach(f=>f(s))};
export const code=()=>{try{return normCode(localStorage.getItem(CODE_KEY))}catch{return null}};
const url=()=>'/api/sync/'+K.id;
export async function pull(){const r=await fetch(url(),{cache:'no-store'});if(r.status===404){rev=0;return false}if(!r.ok)throw Error('http '+r.status);const d=await r.json();if(typeof d.blob!=='string')throw Error('bad');rev=d.rev;const o=await open(K.key,d.blob);absorb(o);return true}
export async function run(){if(!K)return;if(busy){again=true;return}busy=true;say('busy');try{await pull();for(let i=0;i<4;i++){const r=await fetch(url(),{method:'PUT',headers:{'content-type':'application/json'},body:JSON.stringify({blob:await seal(K.key,all()),rev})});if(r.ok){rev=(await r.json()).rev;say('ok');break}if(r.status===409){await pull();continue}throw Error('http '+r.status)}}catch(e){say(navigator.onLine===false?'offline':/ 503$/.test(e?.message)?'unset':'error')}busy=false;if(again){again=false;soon()}}
export const soon=()=>{clearTimeout(timer);timer=setTimeout(run,1500)};
export async function connect(c){const n=normCode(c);if(!n)throw Error('code');K=await keys(n);rev=0;try{localStorage.setItem(CODE_KEY,n)}catch{}await run();return status}
export async function disconnect(erase){if(erase&&K){const r=await fetch(url(),{method:'DELETE'});if(!r.ok&&r.status!==404)throw Error('http '+r.status)}K=null;rev=0;try{localStorage.removeItem(CODE_KEY)}catch{}say('off')}
let started=false;export async function start(){if(started)return;started=true;subscribe((_,why)=>{if(why==='local'&&K)soon()});const c=code();if(c){K=await keys(c);run()}document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'&&K)run()});addEventListener('online',()=>K&&run())}
