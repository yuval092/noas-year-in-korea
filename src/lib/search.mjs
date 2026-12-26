import MiniSearch from 'minisearch';
const F={'ך':'כ','ם':'מ','ן':'נ','ף':'פ','ץ':'צ'};
const norm=t=>t.normalize('NFKD').replace(/[\u0591-\u05C7]/g,'').normalize('NFC').replace(/[ךםןףץ]/g,c=>F[c]).replace(/["'׳״’`]/g,'').toLowerCase();
const col=w=>w.replace(/וו/g,'ו').replace(/יי/g,'י');
const SYN={'בתי':'בית','מסעדות':'מסעדה','ערים':'עיר','אמא':'','נשים':'אישה'};const SY=Object.fromEntries(Object.entries(SYN).map(([a,b])=>[col(norm(a)),col(norm(b))]));
export const variants=w=>{const o=new Set();let x=w;for(let i=0;i<4;i++){const c=col(x);o.add(c);if(SY[c])o.add(SY[c]);if(x.length>3&&/[הת]$/.test(x))o.add(col(x.replace(/ו?ת$|ה$/,'')));if(!(x.length>3&&/^[ובהלכמש]/.test(x)))break;x=x.slice(1)}return[...o].filter(z=>z.length>1||/[\uac00-\ud7a3\u4e00-\u9fff]/.test(z))};
export const tok=t=>norm(t).split(/[^\p{L}\p{N}]+/u).filter(Boolean);
// Korean to Latin letters, so "bibimbap" or "tteokbokki" finds the dish by its Korean name
const I=['g','kk','n','d','tt','r','m','b','pp','s','ss','','j','jj','ch','k','t','p','h'],V=['a','ae','ya','yae','eo','e','yeo','ye','o','wa','wae','oe','yo','u','wo','we','wi','yu','eu','ui','i'],E=['','k','k','k','n','n','n','t','l','k','m','l','l','l','p','l','m','p','p','t','t','ng','t','t','k','t','p','t'];
const MV={1:'g',2:'kk',4:'n',7:'d',8:'r',16:'m',17:'b',19:'s',20:'ss',22:'j',23:'ch',24:'k',25:'t',26:'p'};
export const roman=t=>t.replace(/[\uac00-\ud7a3]+/g,w=>{const c=[...w].map(x=>{const n=x.charCodeAt(0)-0xac00;return[Math.floor(n/588),Math.floor(n%588/28),n%28]});return c.map(([a,b,d],i)=>{const nx=c[i+1];const pv=c[i-1];const on=a===5&&pv&&pv[2]===8?'l':I[a];return on+V[b]+(nx&&nx[0]===11&&MV[d]?MV[d]:E[d])}).join('')});
// what people type in English for dishes that are listed in Hebrew
const EN={ramen:'ראמן',sushi:'סושי',udon:'אודון',soba:'סובה',gyoza:'גיוזה',mandu:'מאנדו',okonomiyaki:'אוקונומיאקי',takoyaki:'טאקויאקי',tempura:'טמפורה',tonkatsu:'טונקאצו',onsen:'אונסן',hanok:'האנוק',temple:'מקדש',palace:'ארמון',market:'שוק',beach:'חוף',coffee:'קפה',cafe:'קפה',boba:'בועות',hanbok:'האנבוק',visa:'ויזה'};
// 전주비빔밥 is also found as 비빔밥
const tails=t=>t.replace(/[\uac00-\ud7a3]{4,}/g,w=>[w,...Array.from({length:w.length-2},(_,i)=>w.slice(i+1)).filter(x=>x.length>=2)].join(' '));const geresh=t=>t.replace(/[׳’`]/g,"'").toLowerCase();
const fold=t=>col(norm(t)).replace(/ג/g,'ק').replace(/ט/g,'ת').replace(/ק+/g,'ק').replace(/(?<=.)א/g,'');
export function makeIndex(docs){const m=new MiniSearch({idField:'i',fields:['t','n','s','g'],storeFields:['t','n','s','k','u','c','l','e'],tokenize:tok,processTerm:variants});m.addAll(docs.map((d,i)=>({...d,n:/[\uac00-\ud7a3]/.test(d.n||'')?`${d.n} ${roman(tails(d.n))}`:d.n,i})));m.folded=docs.map((d,i)=>({...d,i,f:tok(d.t).map(fold)}));return m}
export function find(m,q){const w=tok(q);if(!w.length)return[];const go=mode=>m.search({combineWith:mode,queries:w.map(x=>({combineWith:'OR',prefix:x.length>1||/[\uac00-\ud7a3\u3040-\u30ff\u4e00-\u9fff]/.test(x),fuzzy:x.length>5?.15:false,boost:{t:4,n:3,g:1.5},tokenize:y=>[y],processTerm:y=>y,queries:[...variants(x),...(EN[x]?variants(norm(EN[x])):[])]}))});let r=go('AND');
 // the exact name as written, with its geresh, comes first; a region named that way comes before everything
 const g=geresh(q.trim());const ex=t=>{const x=' '+geresh(t).replace(/[^\p{L}\p{N}']+/gu,' ')+' ';return x.includes(` ${g} `)?2:x.includes(' '+g)?1:0};
 // forgives ג/ק, ט/ת, a missing א and an added "gung"
 const F=w.map(x=>fold(x).replace(/(?<=.{4})קונק$/,'')).filter(x=>x.length>2);const hits=F.length?m.folded.filter(d=>F.every(x=>d.f.some(y=>y===x||(x.length>3&&y.startsWith(x))))).slice(0,20).map(d=>({...d,id:d.i,score:1})).sort((a,b)=>(b.k==='אזור')-(a.k==='אזור')):[];
 if(r.length){const o=r.map(x=>{const y=ex(x.t);return{...x,hit:y,score:x.score*(y===2?3:y?1.6:1)*(y&&x.k==='אזור'?20:1)}}).sort((a,b)=>b.score-a.score);if(o.some(x=>x.hit)||!/[א-ת]/.test(q)||!hits.length)return o;const ids=new Set(hits.map(x=>x.id));return[...hits,...o.filter(x=>!ids.has(x.id))]}
 if(hits.length)return hits;
 r=go('OR').slice(0,10);return r}
