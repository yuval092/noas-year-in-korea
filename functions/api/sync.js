// One shared list for every device: each saved item is one row, and the newest change wins.
// GET gives everything, POST {items:{key:{v,t}}} adds changes and gives everything back. The table creates itself.
// Trips are merged place by place. Times from a clock that runs ahead become the server's time, which is sent back as now.
import {pick,fix} from '../../src/lib/tripmerge.mjs';
const say=(o,s=200)=>Response.json(o,{status:s,headers:{'cache-control':'no-store'}});
const KEY=/^(save|been|task|route|exp|set|trip|note):[\w.:/-]{1,120}$/;const MAX=1000000;
const TABLE='CREATE TABLE IF NOT EXISTS items(k TEXT PRIMARY KEY, v TEXT NOT NULL, t INTEGER NOT NULL)';
const PUT='INSERT INTO items(k,v,t) VALUES(?,?,?) ON CONFLICT(k) DO UPDATE SET v=excluded.v,t=excluded.t WHERE excluded.t>items.t';
const read=async db=>Object.fromEntries((await db.prepare('SELECT k,v,t FROM items').all()).results.map(r=>[r.k,{v:JSON.parse(r.v),t:r.t}]));
export async function onRequest({request,env}){
 // any D1 database connected to the site will do, whatever its variable name is
 const db=env.DB||Object.values(env).find(x=>x?.constructor?.name==='D1Database');
 if(!db)return say({ok:false,why:'No D1 database is connected to this site. See PUBLISHING.md, step 3.'});
 let rows=[];const now=Date.now();
 if(request.method==='POST'){let b;try{const s=await request.text();if(s.length>MAX)return say({ok:false,why:'too big'},413);b=JSON.parse(s)}catch{return say({ok:false,why:'bad json'},400)}
  for(const k in b?.items||{}){const x=b.items[k];if(!KEY.test(k)||!x||!Number.isFinite(x.t)||!('v' in x))continue;const y=fix(x,now),v=JSON.stringify(y.v);if(v&&v.length<50000)rows.push([k,v,Math.trunc(y.t)])}}
 else if(request.method!=='GET')return say({ok:false,why:'method'},405);
 const trips=async()=>{for(const r of rows)if(r[0].startsWith('trip:')){const o=await db.prepare('SELECT v,t FROM items WHERE k=?').bind(r[0]).first();if(!o)continue;const m=pick(r[0],{v:JSON.parse(o.v),t:o.t},{v:JSON.parse(r[1]),t:r[2]});r[1]=JSON.stringify(m.v);r[2]=m.t}};
 const work=async()=>{await db.prepare('UPDATE items SET t=?1 WHERE t>?1+60000').bind(now).run();await trips();for(let i=0;i<rows.length;i+=50)await db.batch(rows.slice(i,i+50).map(r=>db.prepare(PUT).bind(...r)));return say({ok:true,now,items:await read(db)})};
 try{return await work()}catch(e){if(!/no such table/i.test(String(e?.message)))return say({ok:false,why:String(e?.message||e).slice(0,200)},500);await db.prepare(TABLE).run();return work()}
}
