import {data} from '../../../lib/data.mjs';import {guide,plain} from '../../../lib/text.mjs';import {catName} from '../../../lib/cats.mjs';import {both} from '../../../i18n/index.mjs';export const getStaticPaths=both;
// t is the title in this language, n holds the other names to search by. k stays English, the Search island translates it.
function build(lang){const {T,to,he,areas,regions,places,routes,longs,countries,country,festivals,guides,tasks,emergency}=data(lang),E=data('en');
const names=(...a)=>a.filter(Boolean).join(' ');const C=Object.keys(countries);
return [...C.map(c=>{const o=countries[c];return{u:o.url,t:o.name,l:o.local,n:names(he&&o.en,o.local,o.he),s:country(c).tagline,g:'',k:'Country',a:'map'}}),
...areas.map(a=>({u:a.url,t:a.name,n:he?names(a.en,a.he,a.short):a.short,s:T('{c}, {n} regions',{c:countries[a.c].name,n:a.r.length}),g:'',k:'Area',a:a.art})),
...regions.map(r=>({u:r.url,t:r.name,l:r.local,n:names(he&&r.en,r.local,r.he),s:r.tagline,g:r.intro,k:'Region',a:r.places[0].art,c:r.c})),
...places.map(p=>({u:p.url,t:p.name,l:p.local,n:names(he&&p.en,p.local,p.he),s:p.short,x:p.cats,r:p.rank,f:p.fame,g:[p.region,...p.cats.flatMap(c=>[catName(c,lang),catName(c)]),p.desc,...p.do.map(d=>d.t),...p.eat.map(e=>`${e.name} ${e.local}`)].join(' '),k:'Place',a:p.art,c:p.c})),
...regions.flatMap(r=>r.food.map((f,i)=>({u:`${r.url}eat/`,t:f.name,l:f.local,n:names(he&&E.region(r.id).food[i]?.name,f.local),s:`${r.name}. ${f.text}`,g:'',k:'Food',a:'food',c:r.c}))),
...routes.map(t=>({u:t.url,t:t.title,n:he?E.routes.find(x=>x.key===t.key)?.title||'':'',s:T(t.days.length===1?'{r}, one day':'{r}, {n} days',{r:t.region,n:t.days.length}),g:t.summary,k:'Route',a:'map'})),
...longs.map(t=>({u:t.url,t:t.title,n:he?E.long(t.id).title:'',s:T('{r}, {n} days',{r:countries[t.c].name,n:t.days}),g:t.summary+' '+t.legs.map(l=>l.base).join(' '),k:'Long trip',a:'suitcase',c:t.c})),
...festivals.map(f=>({u:to(`/${f.c}/festivals/#${f.id}`),t:f.name,l:f.local,n:names(he&&E.festivals.find(x=>x.id===f.id)?.name,f.local),s:`${f.where}. ${f.when}`,g:f.text,k:'Festival',a:'night',c:f.c})),
...Object.values(guides).flatMap(g=>{const p=guide(g.body,lang);return[{u:g.url,t:g.title,n:he?E.guides[g.id].title:'',s:g.lead,g:p.toc.map(x=>x.t).join(' '),k:'Guide',a:'suitcase'},...p.parts.map(x=>({u:`${g.url}#${x.id}`,t:x.t,n:'',s:T('In {x}',{x:g.title}),g:plain(x.html).slice(0,1500),k:'Living',a:'suitcase'}))]}),
...C.flatMap(c=>[...country(c).around,...country(c).practical].map(x=>({u:to(`/${c}/around/`),t:x.title,n:'',s:x.text,g:T('getting around transport'),k:'Living',a:'train',c}))),
...tasks.map(t=>({u:to(`/todo/#${t.id}`),t:t.title,n:'',s:t.why,g:t.how.join(' '),k:'Task',a:'suitcase'})),
{u:to('/emergency/'),t:T('Emergency'),n:(he?'Emergency ':'')+'112 119 1330 1339 1345 1366',s:T('Police, ambulance, hospitals and phrases'),g:T('police ambulance fire doctor hospital embassy stolen lost passport help')+' '+emergency.numbers.map(n=>n.title).join(' '),k:'Guide',a:'offline'}]}
export const GET=({params:{lang='en'}})=>new Response(JSON.stringify(build(lang)),{headers:{'content-type':'application/json'}});
