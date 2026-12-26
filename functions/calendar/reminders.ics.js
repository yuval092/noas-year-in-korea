// Her reminders as a live calendar: the phone reads this address again and again, so a new landing date or a finished step reaches it by itself.
// ?lang=he for Hebrew, ?d= the landing date on her phone (used only when the database has none), ?on= the day she added it (rings once the day after).
import en from '../../src/data/checklist.json';import he from '../../src/data/he/checklist.json';import {file} from '../../src/lib/reminders.mjs';
export async function onRequestGet({request,env}){const u=new URL(request.url),q=k=>u.searchParams.get(k)||'',lang=q('lang')==='he'?'he':'en';let landing=q('d')||undefined;const done=new Set();
 const db=env.DB||Object.values(env).find(x=>x?.constructor?.name==='D1Database');
 if(db)try{for(const r of (await db.prepare("SELECT k,v FROM items WHERE k='set:landing' OR k LIKE 'task:%'").all()).results){const v=JSON.parse(r.v);if(v==null)continue;if(r.k==='set:landing')landing=v;else done.add(r.k.slice(5))}}catch(e){if(!/no such table/i.test(String(e?.message)))return new Response('Try again later',{status:503})}
 return new Response(file(lang==='he'?he:en,{landing,done,lang,site:u.origin,since:q('on')}),{headers:{'content-type':'text/calendar; charset=utf-8','content-disposition':'inline; filename="noa-reminders.ics"','cache-control':'no-store'}})}
