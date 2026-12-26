// Stores only ciphertext under an id derived from the reader's private code.
const no=(s,m)=>new Response(m,{status:s,headers:{'cache-control':'no-store'}});
const MAX=300000,ROWS=500;
export async function onRequest({request,env,params}){
 if(!env.DB)return no(503,'sync is not configured');
 const id=params.id;if(typeof id!=='string'||!/^[0-9a-f]{64}$/.test(id))return no(400,'bad id');
 const site=request.headers.get('sec-fetch-site');if(site&&site!=='same-origin')return no(403,'forbidden');
 try{
  if(request.method==='GET'){const r=await env.DB.prepare('SELECT blob,rev FROM saves WHERE id=?').bind(id).first();return r?Response.json(r,{headers:{'cache-control':'no-store'}}):no(404,'none')}
  if(request.method==='PUT'){
   if(+(request.headers.get('content-length')||0)>MAX)return no(413,'too big');const t=await request.text();if(t.length>MAX)return no(413,'too big');
   let b;try{b=JSON.parse(t)}catch{return no(400,'bad json')}
   if(typeof b?.blob!=='string'||!/^[A-Za-z0-9+/]+={0,2}$/.test(b.blob)||!Number.isInteger(b.rev)||b.rev<0)return no(400,'bad body');
   let r;if(b.rev===0){const c=await env.DB.prepare('SELECT COUNT(*) AS n FROM saves').first();if(c.n>=ROWS)return no(507,'full');
    r=await env.DB.prepare('INSERT INTO saves(id,blob,rev,day) VALUES(?,?,1,?) ON CONFLICT(id) DO NOTHING').bind(id,b.blob,new Date().toISOString().slice(0,10)).run()}
   else r=await env.DB.prepare('UPDATE saves SET blob=?,rev=rev+1,day=? WHERE id=? AND rev=?').bind(b.blob,new Date().toISOString().slice(0,10),id,b.rev).run();
   return r.meta.changes?Response.json({rev:b.rev+1},{headers:{'cache-control':'no-store'}}):no(409,'conflict')}
  if(request.method==='DELETE'){await env.DB.prepare('DELETE FROM saves WHERE id=?').bind(id).run();return new Response(null,{status:204})}
  return no(405,'method not allowed');
 }catch{return no(500,'storage error')}
}
