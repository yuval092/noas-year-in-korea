// Her reminders: the steps that hurt when they are late, counted from the landing date. A step she marked as done is left out.
import {LANDING,parse,due,deadline,iso} from './phase.mjs';import {ics} from './ics.mjs';
// step -> how many days before to ring, always at 9:00
export const RING={'police-certificate':[1,0],'health-insurance-year':[1,0],'apostille':[1,0],'embassy-submit':[7,1,0],'short-stay':[0],'save-documents':[0],'arc-registration':[7,0],'lease-report':[7,0],'national-health-insurance':[0],'room-contract-check':[7,0],'pension-and-tax':[0],'close-room':[7,0],'close-phone':[0],'return-arc':[1,0]};
const flat=s=>s.replace(/\[([^\]]+)\]\([^)]*\)/g,'$1');
const S={name:['Noa’s reminders','התזכורות של נועה'],more:['Mark it as done on the site and it leaves the calendar.','כשתסמני באתר שזה בוצע, זה יירד מהיומן.'],
 arc:['Last day to register for your ARC','היום האחרון להירשם ל-ARC'],arcT:['This is a legal limit: 90 days after you land. Go to the immigration office with your passport, a copy of it, a photo, proof of address and money for the fee. Questions: call 1345.','זה גבול שקבוע בחוק: 90 יום אחרי הנחיתה. לכי למשרד ההגירה עם הדרכון, צילום שלו, תמונה, הוכחת כתובת וכסף לאגרה. שאלות: 1345.'],
 nhi:['National health insurance starts','ביטוח הבריאות הלאומי מתחיל'],nhiT:['From the seventh month in Korea you must have it, also on your visa. Ask NHIS, the national insurance office, how and when you pay.','מהחודש השביעי בקוריאה חייבים בו, גם בוויזה שלך. תשאלי ב-NHIS, משרד הביטוח הלאומי, איך ומתי משלמים.'],
 end:['Your year in Korea ends in one month','עוד חודש נגמרת השנה שלך בקוריאה'],endT:['The visa cannot be extended. The exact last day is written on your ARC, so check it and check your flight home.','את הוויזה אי אפשר להאריך. היום האחרון המדויק כתוב על ה-ARC, אז תבדקי אותו ואת הטיסה הביתה.'],
 on:['Your reminders work 🎉','התזכורות שלך עובדות 🎉'],onT:['If your phone rang at 9:00, everything is ready. If not, open the settings of this calendar on your phone and turn its alerts on.','אם הטלפון צלצל ב-9:00, הכול מוכן. אם לא, פתחי בטלפון את ההגדרות של היומן הזה והפעילי את ההתראות.']};
// the same day of the month, n months later; the last day when the month is shorter
const month=(l,n)=>{const d=new Date(l),t=Date.UTC(d.getUTCFullYear(),d.getUTCMonth()+n+1,0);return Math.min(Date.UTC(d.getUTCFullYear(),d.getUTCMonth()+n,d.getUTCDate()),t)};
export function reminders(tasks,{landing=LANDING,done=new Set(),lang='en',site='',since=''}={}){const l=parse(landing)==null?LANDING:landing,at=parse(l),i=lang==='he'?1:0,pre=site+(i?'/he':''),t=k=>S[k][i],o=[];
 const own=(id,day,k,alarms,step)=>o.push({id:'remind-'+id,s:iso(day),name:t(k),text:t(k+'T'),url:step?`${pre}/todo/#${step}`:'',alarms});
 for(const x of tasks){if(!RING[x.id]||done.has(x.id))continue;o.push({id:'remind-'+x.id,s:iso(due(l,x.day)),name:x.title,text:[x.limit||x.id==='national-health-insurance'?'':flat(x.why),...x.how.map(h=>'• '+flat(h)),t('more')].filter(Boolean).join('\n'),url:`${pre}/todo/#${x.id}`,alarms:RING[x.id]});if(x.limit)own('arc-last',deadline(l,x),'arc',[30,14,7,1,0],x.id)}
 if(!done.has('national-health-insurance'))own('insurance',month(at,6),'nhi',[7,0],'national-health-insurance');
 if(!done.has('return-arc'))own('year-end',month(at,11),'end',[0],'return-arc');
 const s=parse(since);if(s!=null)own('test',s+864e5,'on',[0]);
 return o.sort((a,b)=>a.s.localeCompare(b.s))}
export const file=(tasks,o)=>ics(reminders(tasks,o),S.name[o?.lang==='he'?1:0],'PT6H');
