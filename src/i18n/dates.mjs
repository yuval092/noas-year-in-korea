// Dates in both languages.
const EN=['January','February','March','April','May','June','July','August','September','October','November','December'],HE=['ינואר','פברואר','מרץ','אפריל','מאי','יוני','יולי','אוגוסט','ספטמבר','אוקטובר','נובמבר','דצמבר'];
const DE=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'],DH=['יום ראשון','יום שני','יום שלישי','יום רביעי','יום חמישי','יום שישי','שבת'],SH=['א׳','ב׳','ג׳','ד׳','ה׳','ו׳','ש׳'];
export const MONTHS=EN;export const months=lang=>lang==='he'?HE:EN;export const days=lang=>lang==='he'?DH:DE;export const daysShort=lang=>lang==='he'?SH:DE.map(d=>d.slice(0,3));export const letter=(lang,i)=>lang==='he'?String(i+1):EN[i][0];
export const short=(lang,i)=>lang==='he'?HE[i]:EN[i].slice(0,3);
const D=t=>new Date(t);
// 5 April / 5 באפריל     5 Apr / 5 באפריל     Tue 6 Apr / ג׳ 6.4
export const day=(lang,t)=>lang==='he'?`${D(t).getUTCDate()} ב${HE[D(t).getUTCMonth()]}`:`${D(t).getUTCDate()} ${EN[D(t).getUTCMonth()]}`;
export const dayShort=(lang,t)=>lang==='he'?`${D(t).getUTCDate()}.${D(t).getUTCMonth()+1}`:`${D(t).getUTCDate()} ${EN[D(t).getUTCMonth()].slice(0,3)}`;
export const dayWeek=(lang,t)=>`${daysShort(lang)[D(t).getUTCDay()]} ${dayShort(lang,t)}`;
export const full=(lang,t)=>lang==='he'?`${DH[D(t).getUTCDay()]}, ${day(lang,t)}`:`${DE[D(t).getUTCDay()]} ${day(lang,t)}`;
export const inMonth=(lang,i)=>lang==='he'?`ב${HE[i]}`:`in ${EN[i]}`;
// [3,4,5,10] -> March to May, October / מרץ עד מאי, אוקטובר
export const range=(ms,lang='en')=>{const M=months(lang),he=lang==='he',s=new Set(ms),o=[];if(s.size===12)return he?'כל השנה':'all year';for(let i=1;i<=12;i++)if(s.has(i)&&!s.has(i===1?12:i-1)){let e=i;while(s.has(e%12+1))e=e%12+1;o.push(i===e?M[i-1]:e===i%12+1?`${M[i-1]} ${he?'ו':'and '}${M[e-1]}`:`${M[i-1]} ${he?'עד':'to'} ${M[e-1]}`)}return o.join(', ')};
