import {marked} from 'marked';
const esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
const LANG={kr:'ko',jp:'ja',tw:'zh-Hant'};
const RUN=/([₩¥€£₪]\s?\d+(?:[.,]\d+)*(?:\s?[-–]\s?[₩¥€£₪]?\d+(?:[.,]\d+)*)?|NT\$\s?\d+(?:[.,]\d+)*(?:\s?[-–]\s?(?:NT\$)?\d+(?:[.,]\d+)*)?|\$\s?\d+(?:[.,]\d+)*|\d{1,2}:\d{2}\s?[-–]\s?\d{1,2}:\d{2}|\d+(?:[.,]\d+)*\s?[-–]\s?\d+(?:[.,]\d+)*|\+?\d{2,4}(?:-\d{3,4}){1,3})|([\u1100-\u11ff\u3040-\u30ff\u3400-\u9fff\uac00-\ud7a3](?:[\u1100-\u11ff\u3040-\u30ff\u3400-\u9fff\uac00-\ud7a3\d·・]|\s(?=[\uac00-\ud7a3\u3040-\u30ff\u3400-\u9fff]))*)/g;
export const bidi=(html,c='kr')=>html.split(/(<[^>]+>)/).map(x=>x.startsWith('<')?x:x.replace(RUN,(m,n,l)=>n?`<bdi dir="ltr" class="num">${m}</bdi>`:`<bdi lang="${LANG[c]||'ko'}" class="loc">${m}</bdi>`)).join('');
export const rich=(s,c='kr')=>bidi(esc(s||'').replace(/\*\*([^*]+)\*\*/g,'<strong>$1</strong>').replace(/==([^=]+)==/g,'<mark>$1</mark>'),c);
export function guide(md,c='kr'){let h=marked.parse(md.replace(/==([^=\n]+)==/g,'<mark>$1</mark>'),{gfm:true});
 h=h.replace(/<a href="(https?:[^"]+)"/g,'<a target="_blank" rel="noopener" href="$1"').replace(/<table>/g,'<div class="tbl" tabindex="0" role="region" aria-label="טבלה"><table>').replace(/<\/table>/g,'</table></div>');
 h=h.replace(/<blockquote>\s*<p><strong>(שימי לב|טיפ):?<\/strong>/g,(m,k)=>`<blockquote class="${k==='טיפ'?'tip':'warn'}"><p><strong>${k}:</strong>`);
 let i=0;const toc=[];h=h.replace(/<h2>(.*?)<\/h2>/g,(m,t)=>{const id='s'+(++i);toc.push({id,t:t.replace(/<[^>]+>/g,'')});return`<h2 id="${id}">${t}</h2>`});return{html:bidi(h,c),toc}}
const RATE={kr:['₩',404],jp:['¥',1],tw:['NT$',1]};
export const setRates=r=>{for(const k in r)RATE[k][1]=r[k]};
export const shekels=(n,c)=>n?`כ-₪${Math.max(1,Math.round(n/RATE[c][1])).toLocaleString('en-US')}`:'';
export const plain=s=>(s||'').replace(/\*\*|==/g,'');
