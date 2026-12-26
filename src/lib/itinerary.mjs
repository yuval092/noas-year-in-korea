// The visa travel plan: twelve months from the landing date, each with a base and trips that suit the season.
import {parse,iso} from './phase.mjs';import {MONTHS} from './months.mjs';const D=864e5;
const add=(t,n)=>{const d=new Date(t),day=d.getUTCDate();const x=new Date(Date.UTC(d.getUTCFullYear(),d.getUTCMonth()+n,1));const last=new Date(Date.UTC(x.getUTCFullYear(),x.getUTCMonth()+1,0)).getUTCDate();return Date.UTC(x.getUTCFullYear(),x.getUTCMonth(),Math.min(day,last))};
export const periods=(from,to)=>{const a=parse(from);if(a==null)return[];const end=parse(to)??add(a,12)-D;const o=[];for(let i=0;i<12;i++){const s=add(a,i),e=Math.min(add(a,i+1)-D,end);if(s>end)break;o.push({s:iso(s),e:iso(i===11?Math.max(e,Math.min(end,add(a,12)-D)):e)})}return o};
export const leave=from=>{const a=parse(from);return a==null?'':iso(add(a,12)-D)};
export const day=s=>{const d=new Date(s);return`${d.getUTCDate()} ${MONTHS[d.getUTCMonth()]}`};export const span=p=>{const y=s=>s.slice(0,4);return y(p.s)===y(p.e)?`${day(p.s)} to ${day(p.e)} ${y(p.e)}`:`${day(p.s)} ${y(p.s)} to ${day(p.e)} ${y(p.e)}`};
const VAL={G:3,O:1.8,M:.3,N:-2.5};export const fit=(r,p)=>{const a=new Date(p.s),b=new Date(p.e);const L=new Date(Date.UTC(a.getUTCFullYear(),a.getUTCMonth()+1,1))-a>14*D?a:b;return VAL[r.m[L.getUTCMonth()]]};
// a festival fits when its whole run, or most of it, is inside the month
export const fests=(r,p)=>(r.f||[]).filter(f=>f.s>=p.s&&f.s<=p.e);
export const STYLES={one:'One home in Seoul',three:'Three homes',empty:'Start empty'};
const HOME={one:()=>'seoul',three:i=>i<4?'seoul':i<7?'jeju':i<10?'busan':'seoul'};const CITY={seoul:['seoul-historic','seoul-east','seoul-west','seoul-south'],jeju:['jeju','jeju-south'],busan:['busan']};
export const BASES={seoul:'Seoul',busan:'Busan',jeju:'Jeju',gangneung:'Gangneung',jeonju:'Jeonju',daegu:'Daegu',daejeon:'Daejeon',gyeongju:'Gyeongju'};
export function suggest(style,P,R){if(style==='empty')return P.map(()=>({base:'seoul',trips:[],note:''}));const used={},last=[];return P.map((p,i)=>{const base=HOME[style](i);if(i===0)return{base,trips:[],note:''};if(i===P.length-1)return{base,trips:[],note:''};const near=CITY[base]||[];
 const L=R.filter(r=>!r.id.startsWith('seoul-')&&!near.includes(r.id)&&r.id!=='dmz').map(r=>({r,v:fit(r,p)*2+(fests(r,p).length?2.2:0)+r.pop*.5-(used[r.id]||0)*7-(last.includes(r.area)?1.2:0)-(base==='jeju'&&r.id!=='busan'?.6:0)})).sort((a,b)=>b.v-a.v);const n=L[1]&&fit(L[1].r,p)>=1.8?2:1;const pick=[L[0]];const second=L.slice(1).find(x=>x.r.area!==L[0].r.area);if(n===2&&second)pick.push(second);last.length=0;for(const x of pick){used[x.r.id]=(used[x.r.id]||0)+1;last.push(x.r.area)}return{base,trips:pick.map(x=>x.r.id),note:''}})}
// "A and B" becomes "A" only when A is clearly a whole name by itself; "Sokcho Tourist and Fishery Market" stays
export const short=n=>{const s=n.replace(/ by day$/,'');const [a,b]=s.split(' and ');return b&&!a.includes(',')&&/ (Palace|Park|Market|Beach|Fortress|Car|Tunnel|Pond|Village|Alley|Lake|Island|Station|Cave)$/.test(a)?a:s};const run=f=>f.s===f.e?day(f.s):f.s.slice(0,7)===f.e.slice(0,7)?`${new Date(f.s).getUTCDate()}-${day(f.e)}`:`${day(f.s)} to ${day(f.e)}`;const list=a=>a.length<2?a.join(''):a.slice(0,-1).join(', ')+' and '+a.at(-1);
export function text(m,i,P,R){if(m.own)return m.own;const p=P[i],by=id=>R.find(r=>r.id===id),B=BASES[m.base]||m.base,o=[];const prev=i&&P[i-1];
 if(i===0)o.push(`Arrive in Korea on ${day(p.s)}. Find a room in ${B}, register my residence and settle in. Explore the city: ${list((by('seoul-historic')?.top||[]).slice(0,3).map(short))}.`);
 else if(i===P.length-1)o.push(`Return to my favourite places in and around ${B}, close my room and bank account, and leave Korea on or before ${day(p.e)} ${p.e.slice(0,4)}.`);
 else o.push(m.moved?`Move to ${B} and explore the area.`:`Based in ${B}.`);
 for(const id of m.trips||[]){const r=by(id);if(!r)continue;const f=fests(r,p)[0];const T=[...new Set(r.top.map(short))].filter(t=>!f||!f.n.startsWith(t.replace(/ Festival$/,''))).slice(0,3);o.push(`Trip to ${r.en.replace(/^The /,'the ')}: ${list(T)}.${f?` ${f.n} (${f.ok?'':'expected '}${run(f)}).`:''}`)}
 if(m.note?.trim())o.push(m.note.trim());return o.join(' ')}
export const moved=M=>M.map((m,i)=>({...m,moved:i>0&&M[i-1].base!==m.base}));
