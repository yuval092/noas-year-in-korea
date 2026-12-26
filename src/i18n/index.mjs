// Two languages, one site. English lives at /, Hebrew at /he/. The English text is the key: T('Saved') looks up its Hebrew.
// the Hebrew is kept in small files, one per part of the site
const he=Object.assign({},...Object.values(import.meta.glob('./he/*.json',{eager:true,import:'default'})));
export const LANGS=['en','he'];
export const langOf=path=>path==='/he'||path?.startsWith('/he/')?'he':'en';
export const bare=path=>langOf(path)==='he'?path.slice(3)||'/':path;
const SHARED=/^\/(_astro|maps|map\/style|ml|api|icon)/;
// a link inside the site, in the language of the page
export const link=lang=>u=>lang==='he'&&u?.startsWith('/')&&!u.startsWith('//')&&langOf(u)!=='he'&&!SHARED.test(u)?'/he'+u:u;
// T('{n} places',{n:3}). With a number called n, 'One place' forms are written as T(n===1?'One place':'{n} places',{n})
export const tr=lang=>(s,v)=>{let t=lang==='he'?he[s]??s:s;if(v)for(const k in v)t=t.replaceAll(`{${k}}`,v[k]);return t};
export const use=(lang='en')=>({lang,he:lang==='he',T:tr(lang),to:link(lang)});
// pages: export const getStaticPaths=both   or   ()=>each(D=>[...])
const param=l=>l==='en'?undefined:l;
export const both=()=>LANGS.map(l=>({params:{lang:param(l)}}));
export const each=f=>LANGS.flatMap(l=>f(l).map(x=>({...x,params:{...x.params,lang:param(l)}})));
