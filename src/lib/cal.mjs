// The calendar: everything with a date, for the screen and for the phone's own calendar.
import {data} from './data.mjs';import {tr} from '../i18n/index.mjs';import {ics as write} from './ics.mjs';
export const NAMES={kr:'Korea',jp:'Japan',tw:'Taiwan',cn:'China',vn:'Vietnam',il:'Jewish and Israeli'};const LG={kr:'ko',jp:'ja',tw:'zh-Hant',cn:'zh-Hans',vn:'vi',il:'he'};
const made={};
export const events=(lang='en')=>{if(made[lang])return made[lang];const {calendar,region}=data(lang);return made[lang]=calendar.map(e=>{const r=e.r&&region(e.r);return{...e,lg:LG[e.c],...(r?{rn:r.name,ru:r.url}:{})}})};
export const ics=(L,name,lang='en')=>{const T=tr(lang);return write(L.filter(e=>e.s).map(e=>({id:`${e.id}-${e.s}`,s:e.s,e:e.e,name:e.n+(e.ok?'':` ${T('(expected)')}`),where:e.w,url:e.u,text:[e.ok?'':T('Dates not confirmed. {b}',{b:e.b}),e.t,e.tip].filter(Boolean).join('\n')})),name)};
