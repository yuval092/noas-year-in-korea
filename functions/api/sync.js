// One shared list for every device: each saved item is one row, and the newest change wins.
// GET gives everything, POST {items:{key:{v,t}}} adds changes and gives everything back. The table creates itself.
const say=(o,s=200)=>Response.json(o,{status:s,headers:{'cache-control':'no-store'}});
const KEY=/^(save|been|task|route|exp|set|trip|note):[\w.:/-]{1,120}$/;const MAX=1000000;
const TABLE='CREATE TABLE IF NOT EXISTS items(k TEXT PRIMARY KEY, v TEXT NOT NULL, t INTEGER NOT NULL)';
const PUT='INSERT INTO items(k,v,t) VALUES(?,?,?) ON CONFLICT(k) DO UPDATE SET v=excluded.v,t=excluded.t WHERE excluded.t>items.t';
const read=async db=>Object.fromEntries((await db.prepare('SELECT k,v,t FROM items').all()).results.map(r=>[r.k,{v:JSON.parse(r.v),t:r.t}]));
export async function onRequest({request,env}){
 // any D1 database connected to the site will do, whatever its variable name is
 const db=env.DB||Object.values(env).find(x=>x?.constructor?.name==='D1Database');
 if(!db)return say({ok:false,why:'No D1 database is connected to this site. See PUBLISHING.md, step 3.'});
 let rows=[];
 if(request.method==='POST'){let b;try{const s=await request.text();if(s.length>MAX)return say({ok:false,why:'too big'},413);b=JSON.parse(s)}catch{return say({ok:false,why:'bad json'},400)}
  for(const k in b?.items||{}){const x=b.items[k];if(!KEY.test(k)||!x||!Number.isFinite(x.t)||!('v' in x))continue;const v=JSON.stringify(x.v);if(v&&v.length<50000)rows.push([k,v,Math.trunc(x.t)])}}
 else if(request.method!=='GET')return say({ok:false,why:'method'},405);
 const work=async()=>{for(let i=0;i<rows.length;i+=50)await db.batch(rows.slice(i,i+50).map(r=>db.prepare(PUT).bind(...r)));return say({ok:true,items:await read(db)})};
 try{return await work()}catch(e){if(!/no such table/i.test(String(e?.message)))return say({ok:false,why:String(e?.message||e).slice(0,200)},500);await db.prepare(TABLE).run();return work()}
}
