// Everyday words and old spellings, in both languages. Each points to the page that answers it; nothing here adds content.
const plain=t=>t.normalize('NFKD').replace(/[\u0300-\u036f\u0591-\u05C7]/g,'').normalize('NFC').replace(/['’`"״׳]/g,'').toLowerCase().replace(/[^\p{L}\p{N}]+/gu,' ').trim();
const OLD={pusan:'busan',kyongju:'gyeongju',inchon:'incheon',cheju:'jeju',taegu:'daegu',kwangju:'gwangju',taejon:'daejeon',chonju:'jeonju',tatoo:'tattoo',tatto:'tattoo','פוסאן':'בוסאן'};
export const alias=q=>q.replace(/[\p{L}]+/gu,w=>{const x=w.toLowerCase();if(OLD[x])return OLD[x];const m=x.match(/^([ובלמה])(.+)$/);return m&&m[2]==='פוסאן'?m[1]+OLD[m[2]]:w});
// asked about, but the site has nothing on it: better no results than wrong ones
const NONE=/(^| )(air (quality|pollution)|fine dust|contracepti\w*|birth control|איכות ה?אוויר|זיהום ה?אוויר|ה?גלולות|אמצעי מניעה|(חדר|מכון) כושר)( |$)/;
export const none=q=>NONE.test(plain(q));
// these words alone: the shorter forms Hebrew search tries for them mean something else (sand, number, book)
const ONLY=/^(אני )?חולה$|^(מספרה|תספורת)$/;
// [what was typed, page, title of the section when one address holds several]
const PAGES=[
 [/(^| )(sick|ill|fever|חולה)( |$)/,'/health/#s2'],
 [/(^| )(sick|ill|fever|חולה)( |$)/,'/health/'],
 [/english.*(doctor|clinic)|(doctor|clinic).*english|(רופא|רופאה|מרפאה).*אנגלית/,'/health/#s2'],
 [/(^| )(wallet|ארנק)( |$)|lost (my|a) |stolen|איבדתי|אבד לי|נגנב|גנבו/,'/emergency/'],
 [/hairdress|hair ?cut|hair salon|barber|מספרה|תספורת/,'/shopping-beauty/#s7'],
 [/tattoo|קעקוע/,'/jp/around/',/tattoo|קעקוע/i]];
const COST=/how much|cost|budget|price|כמה.*עולה|עלות|תקציב/,TRIP=/trip|travel|visit|טיול|לטייל/,RAIN=/(^| )(rain\w*|[בו]?ה?גשם|גשום)( |$)/;
// the region or area that the words name
function place(docs,g){const x=' '+g+' ';let best,len=2;for(const d of docs){if(d.k!=='Region'&&d.k!=='Area')continue;for(const n of [d.t,d.l,(d.n||'').replace(/[^a-z' -]/gi,' ')]){const p=plain(n||'');if(p.length>len&&[''  ,'ב','ל','מ'].some(a=>x.includes(' '+a+p+' '))){best=d;len=p.length}}}return best}
// documents to show first, in order
export function pins(docs,q){const g=plain(alias(q));const out=[],add=d=>d&&!out.includes(d)&&out.push(d);const bare=u=>u.replace(/^\/he\//,'/');
 const r=place(docs,g);add(r);
 if(r&&RAIN.test(g)){const id=r.u.split('/').at(-2);docs.filter(d=>d.k==='Route'&&d.u.includes(`/routes/${id}/`)&&/rain/.test(d.u)).sort((a,b)=>a.u.length-b.u.length).forEach(add)}
 for(const [re,u,t] of PAGES)if(re.test(g))add(docs.find(d=>bare(d.u)===u&&(!t||t.test(d.t))));
 if(COST.test(g)&&TRIP.test(g))for(const c of docs.filter(d=>d.k==='Country'&&[d.t,...(d.n||'').split(' ')].some(n=>n&&new RegExp(`(^| )[בל]?${plain(n)}( |$)`).test(g)))){const id=bare(c.u).split('/')[1];add(docs.find(d=>d.k==='Long trip'&&d.c===id));add(c)}
 return out}
export const first=(docs,q,rest)=>{const p=pins(docs,q).map(d=>({...d,id:d.i})),ids=new Set(p.map(d=>d.id));if(p.length&&ONLY.test(plain(q)))return p;return[...p,...rest.filter(d=>!ids.has(d.id))]};
// name matches only, for the moment before the full index is built
export function quick(docs,q,W){if(none(q))return[];const w=plain(alias(q)).split(' ').filter(Boolean);if(!w.length)return[];
 const hit=d=>{const n=(d.names??=' '+plain([d.t,d.l,d.n].filter(Boolean).join(' ')));return w.every(x=>['','ה','ב','ל','ו'].some(a=>n.includes(' '+a+x)))};
 return first(docs,q,docs.filter(hit).map(d=>({...d,id:d.i})).sort((a,b)=>(W[b.k]||1)-(W[a.k]||1)||(b.f||0)-(a.f||0)))}
