// Search in Hebrew: one letter prefixes, plurals and spelling are forgiven. English and Korean names still work.
import MiniSearch from 'minisearch';import {alias,none,first,quick} from './words.mjs';
const F={'ך':'כ','ם':'מ','ן':'נ','ף':'פ','ץ':'צ'};
const norm=t=>t.normalize('NFKD').replace(/[\u0300-\u036f\u0591-\u05C7]/g,'').normalize('NFC').replace(/[ךםןףץ]/g,c=>F[c]).replace(/["'׳״’`]/g,'').toLowerCase().replace(/đ/g,'d');
const col=w=>w.replace(/וו/g,'ו').replace(/יי/g,'י');
const SY=Object.fromEntries(Object.entries({'בתי':'בית','מסעדות':'מסעדה','ערים':'עיר','נשים':'אישה','מעיינות':'מעיין','סאול':'סיאול'}).map(([a,b])=>[col(norm(a)),col(norm(b))]));
export const variants=w=>{const o=new Set();let x=w;for(let i=0;i<4;i++){const c=col(x);o.add(c);if(SY[c])o.add(SY[c]);if(x.length>3&&/[הת]$/.test(x))o.add(col(x.replace(/ו?ת$|ה$/,'')));if(!(x.length>3&&/^[ובהלמש]/.test(x)))break;x=x.slice(1)}return[...o].filter(z=>z.length>1||/[\p{N}\uac00-\ud7a3\u4e00-\u9fff]/u.test(z))};
export const tok=t=>norm(t).split(/[^\p{L}\p{N}]+/u).filter(Boolean);
// Korean to Latin letters, so "bibimbap" or "tteokbokki" finds the dish by its Korean name
const I=['g','kk','n','d','tt','r','m','b','pp','s','ss','','j','jj','ch','k','t','p','h'],V=['a','ae','ya','yae','eo','e','yeo','ye','o','wa','wae','oe','yo','u','wo','we','wi','yu','eu','ui','i'],E=['','k','k','k','n','n','n','t','l','k','m','l','l','l','p','l','m','p','p','t','t','ng','t','t','k','t','p','t'];
const MV={1:'g',2:'kk',4:'n',7:'d',8:'r',16:'m',17:'b',19:'s',20:'ss',22:'j',23:'ch',24:'k',25:'t',26:'p'};
export const roman=t=>t.replace(/[\uac00-\ud7a3]+/g,w=>{const c=[...w].map(x=>{const n=x.charCodeAt(0)-0xac00;return[Math.floor(n/588),Math.floor(n%588/28),n%28]});return c.map(([a,b,d],i)=>{const nx=c[i+1],pv=c[i-1];const on=a===5&&pv&&pv[2]===8?'l':I[a];return on+V[b]+(nx&&nx[0]===11&&MV[d]?MV[d]:E[d])}).join('')});
// what people type in English for things that are written in Hebrew
const EN={ramen:'ראמן',sushi:'סושי',udon:'אודון',soba:'סובה',gyoza:'גיוזה',mandu:'מאנדו',okonomiyaki:'אוקונומיאקי',takoyaki:'טאקויאקי',tempura:'טמפורה',tonkatsu:'טונקאצו',onsen:'אונסן',hanok:'האנוק',temple:'מקדש',palace:'ארמון',market:'שוק',beach:'חוף',coffee:'קפה',cafe:'קפה',boba:'בועות',hanbok:'האנבוק',visa:'ויזה'};
// 전주비빔밥 is also found as 비빔밥
const tails=t=>t.replace(/[\uac00-\ud7a3]{4,}/g,w=>[w,...Array.from({length:w.length-2},(_,i)=>w.slice(i+1)).filter(x=>x.length>=2)].join(' '));
const geresh=t=>t.normalize('NFC').replace(/[׳’`]/g,"'").replace(/[^\p{L}\p{N}']+/gu,' ').trim().toLowerCase();
const fold=t=>col(norm(t)).replace(/ג/g,'ק').replace(/ט/g,'ת').replace(/ק+/g,'ק').replace(/(?<=.)א/g,'');
const cjk=/[\uac00-\ud7a3\u3040-\u30ff\u4e00-\u9fff]/;
const W={Region:3.2,Country:3.4,Area:2.6,Guide:1.5,Living:1.7,Task:1.2,Place:1.25,Food:1,Route:.8,'Long trip':1.1,Festival:1};
const BIG=['Country','Area','Region'];
export const names=(docs,q)=>quick(docs,q,W);
// words repeat a lot, so each is worked out once
const STOP=new Set('אני שלי את יש לי איפה איך כמה מה של עם על זה'.split(' ').map(w=>norm(w)));
export function makeIndex(docs,later){const seen=new Map,once=w=>seen.get(w)||(seen.set(w,variants(w)),seen.get(w));const m=new MiniSearch({idField:'i',fields:['t','n','s','g'],storeFields:['t','n','s','k','u','a','l','c','x','r','f'],tokenize:tok,processTerm:once});
 const all=docs.map((d,i)=>{const n=[d.n,d.l&&!d.n?.includes(d.l)?d.l:''].filter(Boolean).join(' ');return{...d,i,n:/[\uac00-\ud7a3]/.test(n)?`${tails(n)} ${roman(tails(n))}`:n}});
 m.docs=docs.map((d,i)=>({...d,i,f:tok(d.t).map(fold)}));if(later)return m.addAllAsync(all,{chunkSize:40}).then(()=>m);m.addAll(all);return m}
// is this exactly the name of the thing: the Hebrew one, the local one, or what is left of the other names (the English one)
const named=(d,g)=>{if(!d)return false;if(geresh(d.t)===g||(d.l&&geresh(d.l)===g))return true;let n=d.n||'';if(d.l)n=n.split(d.l).join(' ');const x=geresh(n);return x===g||x.startsWith(g+' ')&&!/[a-z]/.test(x.slice(g.length))||x.endsWith(' '+g)&&!/[a-z]/.test(x.slice(0,-g.length))};
export function find(m,q){if(none(q))return[];q=alias(q);return first(m.docs,q,search(m,q))}
function search(m,q){let w=tok(q);const k=w.filter(x=>!STOP.has(x));if(k.length)w=k;if(!w.length)return[];const go=mode=>m.search({combineWith:mode,queries:w.map(x=>({combineWith:'OR',prefix:t=>t===col(x)&&(x.length>1||cjk.test(x)),fuzzy:x.length>5&&!cjk.test(x)&&!/[א-ת]/.test(x)?.15:false,boost:{t:4,n:3,g:1.5},tokenize:y=>[y],processTerm:y=>y,queries:[...variants(x),...(EN[x]?variants(norm(EN[x])):[])]}))});
 const g=geresh(q);
 // countries, areas and regions with exactly this name come first, then places with it, then the rest
 const tier=x=>{const d=m.docs[x.id];return named(d,g)?BIG.includes(d.k)?2:d.k==='Place'?1:0:0};
 const has=t=>{const x=' '+geresh(t)+' ';return x.includes(` ${g} `)?2:x.includes(' '+g)?1:0};
 const rank=L=>L.map(x=>({...x,tier:tier(x)})).sort((a,b)=>b.tier-a.tier||(a.tier===2?BIG.indexOf(a.k)-BIG.indexOf(b.k):0)||b.score-a.score);
 const scored=r=>rank(r.map(x=>{const y=has(x.t);return{...x,hit:y,score:x.score*(W[x.k]||1)*(y===2?3:y?1.6:1)}}));
 // forgives ג/ק, ט/ת, a missing א and an added "gung"
 const Fw=w.map(x=>fold(x).replace(/(?<=.{4})קונק$/,'')).filter(x=>x.length>2);
 const hits=()=>Fw.length&&/[א-ת]/.test(q)?rank(m.docs.filter(d=>Fw.every(x=>d.f.some(y=>y===x||(x.length>3&&y.startsWith(x))))).slice(0,20).map(d=>({...d,id:d.i,score:W[d.k]||1}))):[];
 const r=go('AND');
 if(r.length){const o=scored(r);if(o.some(x=>x.hit||x.tier))return o;const h=hits(),ids=new Set(h.map(x=>x.id));return[...h,...o.filter(x=>!ids.has(x.id))]}
 const h=hits();return h.length?h:scored(go('OR')).slice(0,12)}
