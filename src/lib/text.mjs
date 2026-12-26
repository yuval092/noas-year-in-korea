import {marked} from 'marked';import {link} from '../i18n/index.mjs';
const esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
const CJK=/((?:\d+(?:-\d+)*)?[\u1100-\u11ff\u3040-\u30ff\u3400-\u9fff\uac00-\ud7a3](?:[\u1100-\u11ff\u3040-\u30ff\u3400-\u9fff\uac00-\ud7a3·・々ー0-9]|-(?=\d)|\s(?=[\u1100-\u11ff\u3040-\u30ff\u3400-\u9fff\uac00-\ud7a3])|\s(?=\d+(?:[,.)]|號|$)))*(?:(?<=[요까])[?!])?)|((?:₩|¥|₪|₫|NT\$)\s?\d[\d,.]*\d|(?:₩|¥|₪|₫|NT\$)\s?\d)/g;
const LANG={kr:'ko',jp:'ja',tw:'zh-Hant',cn:'zh-Hans',vn:'vi'};
// marks Korean, Japanese and Chinese runs with their language, and keeps prices on one line
export const mark=(html,c='kr',he=false)=>html.split(/(<[^>]+>)/).map(x=>x.startsWith('<')?x:x.replace(CJK,(m,l)=>l?`<span dir="ltr" lang="${/[\uac00-\ud7a3]/.test(l)?'ko':LANG[c]}">${m}</span>`:he?m:`<span class="num">${m}</span>`)).join('');
// in Hebrew, prices, times and ranges stay left to right, or 6,000 to 8,000 would read backwards
const NUM=/(?:(?:₩|¥|₪|₫|NT\$|\$|\+)\s?)?\d[\d,.:/]*(?:\s?[-–]\s?(?:₩|¥|₪|₫|NT\$|\$)?\d[\d,.:/]*)*(?:°C?|%)?/g;
const NAME=/\b\d+ [A-Z][A-Za-z'’-]*(?:,? [A-Z0-9][A-Za-z0-9'’-]*)*/g;
export const ltr=h=>h.split(/(<[^>]+>)/).map(x=>x.startsWith('<')?x:x.replace(NAME,m=>`<bdi dir="ltr">${m}</bdi>`).replace(/([A-Za-z]\+)(?!\w)/g,'$1\u200E')).join('').split(/(<[^>]+>)/).map(x=>x.startsWith('<')?x:x.replace(NUM,m=>{const e=m.match(/[\s,.;:]*$/)[0],v=m.slice(0,m.length-e.length);return/[₩¥₪₫$+\-–]/.test(v)?`<bdi dir="ltr" class="num">${v}</bdi>${e}`:m})).join('');
export const rich=(s,c='kr',lang='en')=>lang==='he'?ltr(mark(esc(s||''),c,true)):mark(esc(s||''),c);
export function guide(md,lang='en'){const he=lang==='he',mk=x=>he?ltr(mark(x,'kr',true)):mark(x);let h=marked.parse(md.replace(/==([^=\n]+)==/g,'<mark>$1</mark>'),{gfm:true});
 h=h.replace(/<a href="(https?:[^"]+)"/g,'<a target="_blank" rel="noopener" href="$1"').replace(/<table>/g,`<div class="tbl" tabindex="0" role="region" aria-label="${he?'טבלה':'Table'}"><table>`).replace(/<\/table>/g,'</table></div>');
 if(he)h=h.replace(/<a href="(\/[^"]*)"/g,(m,u)=>`<a href="${link('he')(u)}"`);
 let i=0;const toc=[];h=h.replace(/<h2>(.*?)<\/h2>/g,(m,t)=>{const id='s'+(++i);toc.push({id,t:t.replace(/<[^>]+>/g,'')});return`<h2 id="${id}">${t}</h2>`});
 // sections, so that a long guide opens one part at a time and search can point at the right one
 const parts=h.split(/(?=<h2 id=)/);const intro=parts[0].startsWith('<h2')?'':parts.shift();
 return{toc,intro:mk(intro),parts:parts.map((p,k)=>({...toc[k],html:mk(p.replace(/<h2[^>]*>.*?<\/h2>/,''))}))}}
export const plain=h=>h.replace(/<[^>]+>/g,' ').replace(/&amp;/g,'&').replace(/&quot;/g,'"').replace(/&#39;/g,"'").replace(/\s+/g,' ').trim();
export const date=(d,lang='en')=>{const [y,m,x]=d.split('-').map(Number);return lang==='he'?`${x}.${m}.${y}`:`${x} ${['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'][m-1]} ${y}`};
