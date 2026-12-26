// Every region named in the country files, the year plan and the lists must exist.
import fs from 'fs';import {REGIONS} from '../src/data/regions.meta.mjs';const ids=new Map(REGIONS.map(r=>[r.id,r.country]));let bad=0;const no=m=>{console.log('✗ '+m);bad++};
for(const c of ['kr','jp','tw']){const d=JSON.parse(fs.readFileSync(`src/data/country.${c}.json`));for(const f of d.festivals)if(f.region&&ids.get(f.region)!==c)no(`${c} festival ${f.id}: region ${f.region}`);for(const m of d.months)for(const g of m.go||[])if(ids.get(g)!==c)no(`${c} month ${m.m}: ${g}`)}
for(const x of JSON.parse(fs.readFileSync('src/data/year.json')))for(const g of [x.main,...x.also,...(x.away?[x.away]:[])])if(!ids.has(g))no(`year month ${x.m}: ${g}`);
if(!bad)console.log('✓ all region links exist');process.exit(bad?1:0);
