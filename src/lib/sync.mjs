// Everything she saves goes to the site's database by itself and shows up on every device. No code, no button.
import {all,absorb,subscribe} from './state.mjs';
const URL='/api/sync';let seen=null,busy=false,again=false,timer,fails=0;export let status='busy';const ws=new Set();
export const watch=f=>{ws.add(f);f(status);return()=>ws.delete(f)};const say=s=>{if(s!==status){status=s;ws.forEach(f=>f(s))}};
// what this device has and the database does not have yet
export const missing=(mine,theirs,max=300)=>{const o={};let n=0;for(const k in mine)if(!theirs[k]||mine[k].t>theirs[k].t){o[k]=mine[k];if(++n>=max)break}return o};
const send=(items,extra)=>fetch(URL,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({items}),...extra});
export async function run(){if(busy){again=true;return}busy=true;clearTimeout(timer);
 try{for(let i=0;i<20;i++){const d=seen?missing(all(),seen):{};const has=Object.keys(d).length;if(i&&!has)break;const r=await(has?send(d):fetch(URL,{cache:'no-store'}));const j=await r.json();if(!j.ok){say(r.status===200?'off':'error');break}seen=j.items;absorb(j.items,j.now);say('ok')}}
 catch{say(navigator.onLine===false?'offline':'error')}
 busy=false;if(again){again=false;soon(300)}else if(status==='error'){if(fails++<5)soon(1500*2**fails)}else fails=0}
export const soon=(ms=700)=>{clearTimeout(timer);timer=setTimeout(run,ms)};
let started=false;export function start(){if(started)return;started=true;subscribe((_,why)=>{if(why==='local')soon()});run();
 document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')run();else if(seen){const d=missing(all(),seen);if(Object.keys(d).length)send(d,{keepalive:true}).catch(()=>{})}});
 addEventListener('online',run);addEventListener('pageshow',e=>{if(e.persisted)run()});setInterval(()=>{if(document.visibilityState==='visible'&&status!=='off')run()},25000)}
