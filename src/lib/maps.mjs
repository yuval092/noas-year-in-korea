// Google Maps search for a place, so that the right one opens with its photos.
// Korea: English and Korean name together open the place page itself. Japan and Taiwan: local name and city.
const CITY={kr:/(?:^|\s)(?:(서울|부산|대구|인천|광주|대전|울산|세종)\S*|(\S+[시군])(?=\s|$))/,jp:/^(?:..[都道府県]|...県)?(.*?[市区町村])/,tw:/^(..[市縣])/};
export const first=l=>l.split(/[·,、，・(（/]/)[0].trim();
const enFirst=e=>e.split(/,| and | & |\s\(|:/)[0].trim();
export const city=p=>{const m=CITY[p.country].exec(p.address);return m?(m[1]||m[2]):''};
// names that exist in many towns need the town
const COMMON=/중앙시장|중앙동|벽화|야시장|전통시장|오일장|5일장|거리$|골목|시장$|공원$|온천$|해변|해수욕장|카페|책방|성당|향교|읍성|수목원|박물관$|미술관$|공방|마을$/;
export function gphotos(p){const n=first(p.name.local),c=city(p);let q;
 if(p.country==='kr'){const has=c&&n.includes(c.replace(/[시군]$/,''));q=`${enFirst(p.name.en)} ${n}${COMMON.test(n)&&!has&&c?' '+c:''}`}
 else q=c&&!n.includes(c)?`${n} ${c}`:n;
 return'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(q.trim())}
