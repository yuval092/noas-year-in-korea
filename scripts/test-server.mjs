// Serves dist and runs the real sync function against a local copy of the Cloudflare database.
import {spawn,execFileSync} from 'child_process';import fs from 'fs';const env={...process.env,WRANGLER_SEND_METRICS:'false',CI:'1'};
const ID='00000000-0000-0000-0000-000000000000';fs.mkdirSync('.wrangler',{recursive:true});
fs.writeFileSync('.wrangler/test.toml',`name="test"\ncompatibility_date="2026-12-01"\n[[d1_databases]]\nbinding="DB"\ndatabase_name="noas-year"\ndatabase_id="${ID}"\n`);
execFileSync('npx',['wrangler','d1','execute','noas-year','--local','--config','.wrangler/test.toml','--persist-to','.wrangler/state','--file','schema.sql'],{env,stdio:'ignore'});
const p=spawn('npx',['wrangler','pages','dev','--port','4788','--d1',`DB=${ID}`,'--persist-to','.wrangler/state'],{env,stdio:'inherit'});for(const s of ['SIGINT','SIGTERM','exit'])process.on(s,()=>p.kill());
