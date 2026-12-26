// climate entry: [mean daily max °C, humidity %, rain mm]
export function points([t,h,r]){let p=0;p+=t>=30?3:t>=28?2:t>=26?1:0;if(t>=26)p+=h>=75?2:h>=70?1:0;else if(t>=20)p+=h>=76?1:0;p+=r>=250?2:r>=170?1:0;p+=t<4?2:t<11?1:0;return p}
export const level=c=>{const p=points(c);return p===0?'great':p<3?'ok':p<5?'maybe':'no'};
export const LEVEL_HE={great:'מעולה',ok:'בסדר',maybe:'אולי',no:'ממש לא'};
export const MONTHS=['ינואר','פברואר','מרץ','אפריל','מאי','יוני','יולי','אוגוסט','ספטמבר','אוקטובר','נובמבר','דצמבר'];
