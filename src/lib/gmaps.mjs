// Google Maps links. They need no key and open the app when it is installed.
const CITY={kr:/(?:^|\s)(?:(서울|부산|대구|인천|광주|대전|울산|세종)\S*|(\S+[시군])(?=\s|$))/,jp:/^(?:..[都道府県]|...県)?(.*?[市区町村])/,tw:/^(..[市縣])/,cn:/^(?:[^省市区]{2,3}省|[^区]{2,8}自治区)?([^市州]{1,12}?[市州])/,vn:/([^,]+?)(?:,\s*(?:Việt Nam|Vietnam))?\s*\d*$/};
export const first=l=>l.split(/[·,、，・(（/]/)[0].trim();const enFirst=e=>e.split(/,| and | & |\s\(|:/)[0].trim();
export const city=p=>{const m=CITY[p.c].exec(p.address);return m?(m[1]||m[2]):''};
const COMMON=/중앙시장|중앙동|벽화|야시장|전통시장|오일장|5일장|거리$|골목|시장$|공원$|온천$|해변|해수욕장|카페|책방|성당|향교|읍성|수목원|박물관$|미술관$|공방|마을$/;
export function query(p){const n=first(p.local),c=city(p);if(p.c==='kr'){const has=c&&n.includes(c.replace(/[시군]$/,''));return`${enFirst(p.en)} ${n}${COMMON.test(n)&&!has&&c?' '+c:''}`.trim()}return(c&&!n.includes(c)?`${n} ${c}`:n).trim()}
export const photos=p=>'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(query(p));
export const directions=p=>`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(query(p))}${p.c==='vn'?'':'&travelmode=transit'}`;
export const area=(en,local)=>'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(`${en} ${first(local)}`);
