// Serves dist and runs the real sync function against a local copy of the Cloudflare database.
import {spawn} from 'child_process';import fs from 'fs';const env={...process.env,WRANGLER_SEND_METRICS:'false',CI:'1'};
const ID='00000000-0000-0000-0000-000000000000';fs.rmSync('.wrangler/state',{recursive:true,force:true});
const p=spawn('npx',['wrangler','pages','dev','dist','--compatibility-date','2026-12-01','--port','4788','--d1',`DB=${ID}`,'--persist-to','.wrangler/state'],{env,stdio:'inherit'});for(const s of ['SIGINT','SIGTERM','exit'])process.on(s,()=>p.kill());
