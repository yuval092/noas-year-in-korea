import {marked} from 'marked';
const esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
const CJK=/([\u1100-\u11ff\u3040-\u30ff\u3400-\u9fff\uac00-\ud7a3](?:[\u1100-\u11ff\u3040-\u30ff\u3400-\u9fff\uac00-\ud7a3·・々ー0-9]|\s(?=[\uac00-\ud7a3\u3040-\u30ff\u3400-\u9fff]))*)|((?:₩|¥|₪|NT\$)\s?\d[\d,.]*\d|(?:₩|¥|₪|NT\$)\s?\d)/g;
const LANG={kr:'ko',jp:'ja',tw:'zh-Hant'};
// marks Korean, Japanese and Chinese runs with their language, and keeps prices on one line
export const mark=(html,c='kr')=>html.split(/(<[^>]+>)/).map(x=>x.startsWith('<')?x:x.replace(CJK,(m,l)=>l?`<span lang="${/[\uac00-\ud7a3]/.test(l)?'ko':LANG[c]}">${m}</span>`:`<span class="num">${m}</span>`)).join('');
export const rich=(s,c='kr')=>mark(esc(s||''),c);
export function guide(md){let h=marked.parse(md.replace(/==([^=\n]+)==/g,'<mark>$1</mark>'),{gfm:true});
 h=h.replace(/<a href="(https?:[^"]+)"/g,'<a target="_blank" rel="noopener" href="$1"').replace(/<table>/g,'<div class="tbl" tabindex="0" role="region" aria-label="Table"><table>').replace(/<\/table>/g,'</table></div>');
 let i=0;const toc=[];h=h.replace(/<h2>(.*?)<\/h2>/g,(m,t)=>{const id='s'+(++i);toc.push({id,t:t.replace(/<[^>]+>/g,'')});return`<h2 id="${id}">${t}</h2>`});
 // sections, so that a long guide opens one part at a time and search can point at the right one
 const parts=h.split(/(?=<h2 id=)/);const intro=parts[0].startsWith('<h2')?'':parts.shift();
 return{toc,intro:mark(intro),parts:parts.map((p,k)=>({...toc[k],html:mark(p.replace(/<h2[^>]*>.*?<\/h2>/,''))}))}}
export const plain=h=>h.replace(/<[^>]+>/g,' ').replace(/&amp;/g,'&').replace(/&quot;/g,'"').replace(/&#39;/g,"'").replace(/\s+/g,' ').trim();
export const date=d=>{const [y,m,x]=d.split('-').map(Number);return`${x} ${['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'][m-1]} ${y}`};
