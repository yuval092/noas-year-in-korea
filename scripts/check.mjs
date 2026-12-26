import fs from 'fs';import {region} from '../src/lib/schema.mjs';import {REGIONS} from '../src/data/regions.meta.mjs';
const args=process.argv.slice(2);const all=args.includes('--all');const dir='src/data/regions/';
const ids=all?REGIONS.map(r=>r.id):args;let bad=0,warnN=0;const seen=new Map();
for(const id of ids){const m=REGIONS.find(r=>r.id===id);const f=dir+id+'.json';const E=[],W=[];
 if(!m){console.log('unknown region',id);bad++;continue}
 if(!fs.existsSync(f)){console.log(`✗ ${id}: file missing`);bad++;continue}
 let d;try{d=JSON.parse(fs.readFileSync(f,'utf8'))}catch(e){console.log(`✗ ${id}: ${e.message}`);bad++;continue}
 const r=region.safeParse(d);if(!r.success)for(const i of r.error.issues)E.push(i.path.join('.')+': '+i.message);
 if(d.id!==id)E.push('id must be '+id);
 const kr=m.country==='kr';const P=d.places||[];const pid=new Set();
 if(d._split)E.push('remove the _split key when the region texts are rewritten for the new borders');if(P.length<12)E.push(`only ${P.length} places, need 12`);
 for(const p of P){if(pid.has(p.id))E.push('duplicate place '+p.id);pid.add(p.id);
  if(seen.has(p.id))E.push(`place id ${p.id} already used in ${seen.get(p.id)}`);seen.set(p.id,id);
  const [a,b]=p.coords||[];const x=m.bbox;if(!(a>=x[0]&&a<=x[2]&&b>=x[1]&&b<=x[3]))E.push(`${p.id}: coords outside region`);
  if(new Set((p.sources||[]).map(s=>{try{return s.url}catch{return''}})).size<2)E.push(p.id+': needs two different sources');
  const L=kr?/[\uac00-\ud7a3]/:/[\u4e00-\u9fff\u3040-\u30ff]/;if(!L.test(p.name?.local||''))E.push(p.id+': local name not in local script');
  if(kr&&!L.test(p.address||''))E.push(p.id+': address must be in Korean');
  if(!/[א-ת]/.test(p.name?.he||''))E.push(p.id+': Hebrew name missing');
  if((p.sources||[]).every(s=>!['ko','ja','zh'].includes(s.lang)&&!/(go\.kr|or\.kr|visit|\.go\.jp|\.lg\.jp|gov\.tw|unesco)/.test(s.url)))E.push(p.id+': needs one local-language or official source');
  if(p.priceAmount!=null&&!p.price)E.push(p.id+': priceAmount without price');
 }
 for(const p of P)for(const k of ['story','do','best','fame','touristy','crowd'])if(p[k]==null)E.push(`${p.id}: missing ${k}`);
 for(const p of P){if(p.fame>=4&&p.hidden)E.push(p.id+': hidden:true contradicts fame '+p.fame);const st=(p.story||'')+(p.body||[]).join(' ');const sen=st.split(/[.!?]\s/).map(x=>x.trim()).filter(x=>x.length>45);if(new Set(sen).size<sen.length)E.push(p.id+': same sentence twice')}
 if(P.length>=12&&P.every(p=>p.fame!=null)){if(P.filter(p=>p.fame>=4).length<2)E.push('the famous sights are missing: need at least 2 places with fame 4-5, or lower scores were given too strictly');if(new Set(P.map(p=>p.fame)).size<3)E.push('fame scores are not spread');if(new Set(P.map(p=>p.touristy)).size<3)E.push('touristy scores are not spread')}
 if(P.filter(p=>p.hidden).length<3)E.push('needs at least 3 places with hidden:true');
 if(P.filter(p=>p.rain).length<2)E.push('needs at least 2 rain-proof places');
 for(const t of d.routes||[])for(const y of t.days||[]){for(const q of [y.main,...(y.also||[])])if(!pid.has(q))E.push(`route ${t.id}: unknown place ${q}`)}
 const lens=new Set((d.routes||[]).map(t=>t.days?.length));if(!(lens.has(1)&&lens.has(2)))E.push('needs a 1-day and a 2-day route');
 const txt=JSON.stringify(d);if(/[\u2014]/.test(txt))E.push('long dash (—) is not allowed');if(/\*[^*\s][^*]*\*(?!\*)/.test(txt.replace(/\*\*/g,'')))W.push('single-star italics');
 if(/(תיירים כמוך|חוויה בלתי נשכחת|גן עדן|פנינה נסתרת|חובה לכל|שילוב מושלם|לא תאמיני)/.test(txt))W.push('cliché phrase found');
 if((txt.match(/==/g)||[]).length%2)E.push('unbalanced == highlight');if((txt.match(/\*\*/g)||[]).length%2)E.push('unbalanced ** bold');
 const talk=txt.match(/[^."]{0,30}(ראיתי|לא מצאתי|מצאתי |לא בדקתי|לא אימתתי|לא הצלחתי|לפי החיפוש|המקורות שלי|הייתי שם|כשביקרתי|טעמתי)[^."]{0,30}/g);if(talk)E.push('text talks about the research or claims a visit: '+talk.slice(0,5).join(' | '));
 console.log(`${E.length?'✗':'✓'} ${id}: ${P.length} places, ${(d.routes||[]).length} routes`+(W.length?`  (warnings: ${W.join('; ')})`:''));E.slice(0,40).forEach(e=>console.log('   - '+e));if(E.length)bad++;warnN+=W.length}
process.exit(bad?1:0);
