// The calendar: everything with a date, for the screen and for the phone's own calendar.
import {data} from './data.mjs';import {tr} from '../i18n/index.mjs';
export const NAMES={kr:'Korea',jp:'Japan',tw:'Taiwan',il:'Jewish and Israeli'};const LG={kr:'ko',jp:'ja',tw:'zh-Hant',il:'he'};
const made={};
export const events=(lang='en')=>{if(made[lang])return made[lang];const {calendar,region}=data(lang);return made[lang]=calendar.map(e=>{const r=e.r&&region(e.r);return{...e,lg:LG[e.c],...(r?{rn:r.name,ru:r.url}:{})}})};
const esc=s=>String(s||'').replace(/\\/g,'\\\\').replace(/([,;])/g,'\\$1').replace(/\n/g,'\\n');const next=s=>new Date(Date.parse(s)+864e5).toISOString().slice(0,10).replaceAll('-','');
const fold=l=>{const o=[];let b='';for(const c of l){if(new TextEncoder().encode(b+c).length>72){o.push(b);b=' '}b+=c}o.push(b);return o.join('\r\n')};
export const ics=(L,name,lang='en')=>{const T=tr(lang);return['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Noa\'s Year in Korea//EN','CALSCALE:GREGORIAN','METHOD:PUBLISH',`X-WR-CALNAME:${esc(name)}`,'REFRESH-INTERVAL;VALUE=DURATION:P1D',...L.filter(e=>e.s).flatMap(e=>['BEGIN:VEVENT',`UID:${e.id}-${e.s}@noas-year-in-korea`,'DTSTAMP:20261226T000000Z',`DTSTART;VALUE=DATE:${e.s.replaceAll('-','')}`,`DTEND;VALUE=DATE:${next(e.e)}`,`SUMMARY:${esc(e.n+(e.ok?'':` ${T('(expected)')}`))}`,...(e.w?[`LOCATION:${esc(e.w)}`]:[]),`DESCRIPTION:${esc([e.ok?'':T('Dates not confirmed. {b}',{b:e.b}),e.t,e.tip].filter(Boolean).join('\n'))}`,...(e.u?[`URL:${e.u}`]:[]),'TRANSP:TRANSPARENT','END:VEVENT']),'END:VCALENDAR'].map(fold).join('\r\n')+'\r\n'};
