// The landing date. She can change it on her own page; that choice stays on her phone.
export const LANDING='2027-02-21';
const D=864e5;export const parse=s=>{const m=/^(\d{4})-(\d\d)-(\d\d)$/.exec(s||'');if(!m)return null;const t=Date.UTC(+m[1],m[2]-1,+m[3]);const d=new Date(t);return d.getUTCMonth()===m[2]-1?t:null};
export const today=(d=new Date())=>Date.UTC(d.getFullYear(),d.getMonth(),d.getDate());
export const iso=t=>new Date(t).toISOString().slice(0,10);
// day 0 = landing day
export function phase(landing,now=today()){const l=parse(landing);if(l==null)return{phase:'before',day:null,known:false};const day=Math.round((now-l)/D);
 const phase=day<0?'before':day<7?'week1':day<=30?'month1':day>=366?'after':day>=305?'last':'living';return{phase,day,known:true,month:Math.floor(day/30.44)+1}}
export const due=(landing,off)=>{const l=parse(landing);return l==null||off==null?null:l+off*D};
// a legal limit (task.limit, days after landing). Offices are closed at the weekend, so the last day to go is the Friday before.
export const deadline=(landing,t)=>{let d=due(landing,t.limit);if(d!=null)while([0,6].includes(new Date(d).getUTCDay()))d-=864e5;return d};
const ORDER=['visa','before','week1','month1','later'];
export function nextTasks(tasks,done,landing,now=today()){const p=phase(landing,now);const past=p.known&&p.day>=0;const pre=new Set(past?tasks.filter(t=>['visa','before'].includes(t.phase)).map(t=>t.id):[]);const isDone=t=>done.has(t.id)||pre.has(t.id);const byId=new Map(tasks.map(t=>[t.id,t]));
 const open=tasks.filter(t=>!isDone(t));const soon=t=>past&&t.limit!=null&&t.limit-p.day<=30;const free=open.filter(t=>soon(t)||(t.after||[]).every(a=>!byId.has(a)||done.has(a)||pre.has(a)));
 const rank=t=>{const o=ORDER.indexOf(t.phase);if(!p.known)return o*1e4+tasks.indexOf(t);const late=(t.day??0)-p.day;if(soon(t))return -1e7+t.limit;return (late<0?-1e5:0)+(t.day??0)*10+tasks.indexOf(t)/100};
 let pool=free;if(past)pool=free.filter(t=>(soon(t)||t.phase!=='later'||(t.day??0)-p.day<=45));else pool=free.filter(t=>['visa','before'].includes(t.phase));
 return pool.sort((a,b)=>rank(a)-rank(b))}
