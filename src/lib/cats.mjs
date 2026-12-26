// What a place is. The first label of a place is its main one, and it can have up to two more.
import {tr} from '../i18n/index.mjs';
import {CATS} from '../data/cats.mjs';export {CATS};
const M=new Map(CATS.map(x=>[x[0],x]));export const emoji=id=>M.get(id)?.[2]||'';export const catName=(id,lang='en')=>tr(lang)(M.get(id)?.[1]||id);
// the ones with their own button on the map. The rest are one tap further
export const MAIN=['food','temple','palace','village','museum','garden','mountain','sea','city','shopping'];
