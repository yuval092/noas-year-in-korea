// What is special today: Korean dates, and her own milestones counted from the landing date.
import {parse,iso} from './phase.mjs';const D=864e5;
export const seoulToday=(d=new Date())=>{const [y,m,x]=new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Seoul'}).format(d).split('-').map(Number);return Date.UTC(y,m-1,x)};
const MINE=[[-30,'חודש לטיסה','מתחילים רשימה של מה לא לארוז.'],[-7,'עוד שבוע','הדרכון בתיק, צילום שלו בטלפון, ומשהו קטן מהבית שמריח כמו הבית.'],[0,'היום נוחתים','מים, סים, מיטה. כל השאר יחכה למחר.'],[6,'שבוע ראשון מאחורייך','מגיע לך ארוחה טובה במקום שכבר יודעת להגיע אליו בלי מפה.'],[99,'מאה ימים','בקוריאה חוגגים מאה ימים כמו יום הולדת. עוגה, חובה.'],[182,'חצי שנה','אמצע הדרך. רגע טוב להסתכל אחורה ביומן, ולבחור מה עוד לא היה.'],[299,'שלוש מאות ימים','עכשיו בוחרים לאן חוזרים בפעם השנייה.'],[364,'שנה שלמה','כל הכבוד. באמת.']];
export function moments(list,landing,now=seoulToday()){const o=[];const l=parse(landing);if(l!=null)for(const [d,h,t] of MINE)if(l+d*D===now)o.push({h,t,mine:true,in:0});
 for(const [k,h,t] of list)if(parse(k)===now)o.push({h,t,in:0});
 if(!o.length){const n=list.map(([k,h,t])=>({h,t,in:Math.round((parse(k)-now)/D)})).filter(x=>x.in>0&&x.in<=6).sort((a,b)=>a.in-b.in)[0];if(n)o.push(n)}return o}
export const hello=h=>h<5?'לילה טוב':h<12?'בוקר טוב':h<17?'צהריים טובים':h<21?'ערב טוב':'לילה טוב';
export {iso};
