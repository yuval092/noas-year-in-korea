// Is a place closed on this date? closedDays: [{d:0-6, n?:[1-5] which in the month, m?:[1-12] months, part?:true}]
export const DAYS=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
const hit=(rules,t,part)=>{if(t==null||!rules?.length)return false;const d=new Date(t),w=d.getUTCDay(),k=Math.ceil(d.getUTCDate()/7),mo=d.getUTCMonth()+1;return rules.some(r=>r.d===w&&!!r.part===part&&(!r.n||r.n.includes(k))&&(!r.m||r.m.includes(mo)))};
export const isClosed=(rules,t)=>hit(rules,t,false);export const isPart=(rules,t)=>hit(rules,t,true);
