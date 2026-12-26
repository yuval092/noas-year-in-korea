// The month strip: how good a month is, in colour and in words, with the reason behind it.
import {MONTHS,months,range} from '../i18n/dates.mjs';import {tr} from '../i18n/index.mjs';
export {MONTHS,range};
export const LEVEL={great:'Great',ok:'Good',maybe:'So-so',no:'Avoid'};export const STEPS=Object.keys(LEVEL);
export const word=(l,lang='en')=>tr(lang)(LEVEL[l]);
// a small square in the month's colour, for lists and tables
export const dot=l=>`<i class="wd ${l}" aria-hidden="true"></i>`;
// the flower of the site, now only a drawing
export const flower=()=>`<svg viewBox="-14 -14 28 28" aria-hidden="true" class="bl">${[0,72,144,216,288].map(a=>`<ellipse cy="-6.4" rx="4.4" ry="5.6" fill="var(--accent)" transform="rotate(${a})"/>`).join('')}<circle r="2.8" fill="var(--lantern)"/></svg>`;
// a destination: the region's weather, held back in months that do not suit the place itself
export const placeLevels=(region,ms,rain)=>region.map((l,i)=>{const on=ms.includes(i+1);if(rain)return on?(l==='no'||l==='maybe'?'ok':l):'maybe';if(on)return l==='no'?'maybe':l;return l==='no'?'no':'maybe'});
export const code=L=>L.map(l=>({great:'G',ok:'O',maybe:'M',no:'N'}[l])).join('');export const fromCode=c=>({G:'great',O:'ok',M:'maybe',N:'no'}[c]);
export const good=(c,m)=>'GO'.includes(c[m-1]);
export const best=(c,lang='en')=>{const L=[...c],k=L.includes('G')?'G':'O';return range(L.flatMap((x,i)=>x===k?[i+1]:[]),lang)};
export const name=(i,lang='en')=>months(lang)[i];
