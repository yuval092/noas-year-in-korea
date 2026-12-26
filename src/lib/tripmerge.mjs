// Two devices can change one trip at the same time, so trips are merged place by place. Used by the app and by functions/api/sync.js.
// m={placeId:[when put in or taken out, when moved], '@d':days added or removed, '@n':name, '@s':start date}. Old trips have no m.
export const isTrip=v=>!!v&&Array.isArray(v.d)&&v.d.every(Array.isArray);
const same=v=>JSON.stringify(v,(k,x)=>x&&typeof x==='object'&&!Array.isArray(x)?Object.fromEntries(Object.keys(x).sort().map(k=>[k,x[k]])):x);
const newer=(x,y)=>y.t>x.t||(y.t===x.t&&same(y.v)>same(x.v));
// the longest run of places that kept their order: the others moved
const kept=(a,b)=>{const L=Array.from({length:a.length+1},()=>Array(b.length+1).fill(0));for(let i=a.length-1;i>=0;i--)for(let j=b.length-1;j>=0;j--)L[i][j]=a[i]===b[j]?L[i+1][j+1]+1:Math.max(L[i+1][j],L[i][j+1]);const s=new Set;for(let i=0,j=0;i<a.length&&j<b.length;)if(a[i]===b[j]){s.add(a[i]);i++;j++}else if(L[i+1][j]>=L[i][j+1])i++;else j++;return s};
// b is her new version of a, made at time t: note what changed
export function stamp(a,b,t){if(!isTrip(a)||!isTrip(b))return b;const m={...a.m,...b.m},A=new Set(a.d.flat()),B=new Set(b.d.flat());
 for(const k of ['n','s'])if(a[k]!==b[k])m['@'+k]=t;
 // which old day each new day was
 const from=b.d.map((_,i)=>i);if(a.d.length!==b.d.length){m['@d']=t;from.fill(-1);const used=new Set;for(const [,,i,j] of b.d.flatMap((x,i)=>a.d.map((o,j)=>[x.filter(id=>o.includes(id)).length,Math.abs(i-j),i,j])).sort((p,q)=>q[0]-p[0]||p[1]-q[1]))if(from[i]<0&&!used.has(j)){from[i]=j;used.add(j)}}
 b.d.forEach((x,i)=>{const s=kept(a.d[from[i]]||[],x);for(const id of x)if(A.has(id)&&!s.has(id))m[id]=[m[id]?.[0]||0,t]});
 for(const id of [...A,...B])if(A.has(id)!==B.has(id))m[id]=[t,t];
 return Object.keys(m).length?{...b,m}:b}
// The newer trip is the base (or the one whose days were added or removed last). Newer changes to single places from the other one go on top.
function both(x,y){const [hi,lo]=newer(x,y)?[y,x]:[x,y];const days=(lo.v.m?.['@d']||0)>(hi.v.m?.['@d']||0);const S=days?lo.v:hi.v,O=days?hi.v:lo.v,ms=S.m||{},mo=O.m||{},m={...ms},take=new Set,inS=new Set(S.d.flat()),inO=new Set(O.d.flat());
 for(const k in mo){if(k[0]==='@'){m[k]=Math.max(mo[k],ms[k]||0);continue}const [p=0,q=0]=[].concat(mo[k]),[a=0,b=0]=[].concat(ms[k]||[]);m[k]=[Math.max(p,a),Math.max(q,b)];if(p>a||(q>b&&inS.has(k)&&inO.has(k)))take.add(k)}
 const d=S.d.map(z=>z.filter(id=>!take.has(id)));
 // put it next to the same neighbour, or else on the same day
 O.d.forEach((z,i)=>z.forEach((id,j)=>{if(!take.has(id))return;const near=[...z.slice(0,j).reverse().map(n=>[n,1]),...z.slice(j+1).map(n=>[n,0])];for(const [n,after] of near){const day=d.find(q=>q.includes(n));if(day){day.splice(day.indexOf(n)+after,0,id);return}}const to=days?Math.min(i,d.length-1):i;while(d.length<=to)d.push([]);d[to].push(id)}));
 const v={...lo.v,...hi.v,d};for(const k of ['n','s']){const p=mo['@'+k]||0,a=ms['@'+k]||0;v[k]=p>a?O[k]:a>p?S[k]:hi.v[k]}if(Object.keys(m).length)v.m=m;
 return same(v)===same(hi.v)?hi:{v,t:hi.t+1}}
// one saved item against another: two trips are merged, anything else: the newest wins
export const pick=(k,x,y)=>!x?y:k.startsWith('trip:')&&isTrip(x.v)&&isTrip(y.v)?both(x,y):newer(x,y)?y:x;
// a time from a device whose clock runs ahead becomes "now"
export const fix=(x,now)=>{const c=t=>t>now+60000?now:t;let v=x.v;if(isTrip(v)&&v.m)v={...v,m:Object.fromEntries(Object.entries(v.m).map(([k,s])=>[k,Array.isArray(s)?s.map(c):c(s)]))};return{v,t:c(x.t)}};
