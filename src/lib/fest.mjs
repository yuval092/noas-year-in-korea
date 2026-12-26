export const FT={food:'אוכל',flowers:'פריחה',lights:'אורות',culture:'תרבות',music:'מוזיקה',season:'עונה',fire:'אש',snow:'שלג',temple:'מקדשים'};
// true when the last full date written in the text passed less than two months ago (older texts describe a yearly event)
const MN=['ינואר','פברואר','מרץ','אפריל','מאי','יוני','יולי','אוגוסט','ספטמבר','אוקטובר','נובמבר','דצמבר'];
export function ended(when,now){const d=[...String(when).matchAll(/(\d{1,2}) ב(\S+?) (20\d\d)/g)].map(m=>[MN.indexOf(m[2]),m]).filter(x=>x[0]>=0).map(([i,m])=>Date.UTC(+m[3],i,+m[1]));if(!d.length)return false;const e=Math.max(...d);return e<now&&now-e<60*864e5}
