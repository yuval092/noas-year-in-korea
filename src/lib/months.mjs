// The month strip: one drawing per level, and the reason behind it.
export const MONTHS=['January','February','March','April','May','June','July','August','September','October','November','December'];
export const LEVEL={great:'Great',ok:'Good',maybe:'If you must',no:'Skip'};
const petals=[0,72,144,216,288].map(a=>`<ellipse cy="-6.4" rx="4.4" ry="5.6" fill="#E3A1B2" transform="rotate(${a})"/>`).join('');
const D={great:petals+'<circle r="2.8" fill="#E8C48E"/>',ok:'<path d="M0 12V2" stroke="#5F8778" stroke-width="2.2" stroke-linecap="round"/><path d="M0-10c5 4 6 8 0 13-6-5-5-9 0-13z" fill="#C58A9A"/><path d="M-5 0c0 4 2 6 5 6s5-2 5-6c-2 2-3 3-5 3s-3-1-5-3z" fill="#8FB8A8"/>',maybe:'<path d="M0 12V-2" stroke="#5F8778" stroke-width="2.2" stroke-linecap="round"/><path d="M0 2c-1-6 3-9 8-9 0 6-3 9-8 9z" fill="#8FB8A8"/>',no:'<circle cy="7" r="2.4" fill="#77737B"/>'};
export const bloom=l=>`<svg viewBox="-14 -14 28 28" aria-hidden="true" class="bl ${l}">${D[l]}</svg>`;
// climate entry: [average daily high in °C, humidity %, rain in mm]
export const why=([t,h,r])=>{const a=[`${Math.round(t)}° by day`];if(t>=26&&h>=75)a.push('very humid');else if(t>=26&&h>=70)a.push('humid');else if(t<4)a.push('freezing nights');if(r>=250)a.push('heavy rain');else if(r>=170)a.push('a lot of rain');else if(r>=100)a.push('some rain');else if(r<30)a.push('dry');return a.join(', ')};
// a destination: the region's weather, held back in months that do not suit the place itself
export const placeLevels=(region,months,rain)=>region.map((l,i)=>{const on=months.includes(i+1);if(rain)return on?(l==='no'||l==='maybe'?'ok':l):'maybe';if(on)return l==='no'?'maybe':l;return l==='no'?'no':'maybe'});
export const code=L=>L.map(l=>({great:'G',ok:'O',maybe:'M',no:'N'}[l])).join('');
export const good=(c,m)=>'GO'.includes(c[m-1]);
export const range=ms=>{const s=new Set(ms),o=[];if(s.size===12)return'all year';for(let i=1;i<=12;i++)if(s.has(i)&&!s.has(i===1?12:i-1)){let e=i;while(s.has(e%12+1))e=e%12+1;o.push(i===e?MONTHS[i-1]:e===i%12+1?`${MONTHS[i-1]} and ${MONTHS[e-1]}`:`${MONTHS[i-1]} to ${MONTHS[e-1]}`)}return o.join(', ')};
