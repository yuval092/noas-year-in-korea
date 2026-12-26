// Live weather and air, from Open-Meteo. Cached for an hour; fails silently.
import {tr} from '../i18n/index.mjs';
const W=[[0,'clear'],[2,'partly cloudy'],[3,'cloudy'],[48,'foggy'],[57,'drizzle'],[67,'rain'],[77,'snow'],[82,'showers'],[86,'snow showers'],[99,'thunderstorms']];
export const word=(c,lang='en')=>{const [n,w]=W.find(x=>c<=x[0])||W.at(-1);return[n,tr(lang)(w)]};
export const air=(p,lang='en')=>{const T=tr(lang);return p==null||p<=35?'':p<=75?T('The air is not clean today, a mask helps.'):T('The air is bad today, stay inside if you can.')};
// a minus sign stays in front of its number in Hebrew too
export const deg=(s,lang)=>lang==='he'?s.replace(/-?\d+°/g,m=>`\u2066${m}\u2069`):s;
export const mark=c=>['☀️','⛅','☁️','🌫️','🌦️','🌧️','❄️','🌧️','🌨️','⛈️'][Math.max(0,W.findIndex(x=>c<=x[0]))];
// Korea's own steps for fine dust (PM2.5)
export const clean=(p,lang='en')=>{const T=tr(lang),n=p<=15?0:p<=35?1:p<=75?2:3;return{n,t:[T('Clean air'),T('Air is OK'),T('Air is not clean'),T('Bad air')][n],tip:air(p,lang)}};
export async function sky([a,b],key){const K='sky:'+key;try{const o=JSON.parse(sessionStorage.getItem(K));if(o&&Date.now()-o.t<36e5)return o.v}catch{}
 const J=u=>fetch(u,{signal:AbortSignal.timeout?.(9000)}).then(r=>{if(!r.ok)throw 0;return r.json()});const q=`latitude=${a.toFixed(2)}&longitude=${b.toFixed(2)}`;
 const [w,q2]=await Promise.all([J(`https://api.open-meteo.com/v1/forecast?${q}&current=temperature_2m,apparent_temperature,weather_code&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max&timezone=auto&forecast_days=5`),J(`https://air-quality-api.open-meteo.com/v1/air-quality?${q}&current=pm2_5`).catch(()=>null)]);
 const v={t:Math.round(w.current.temperature_2m),feel:Math.round(w.current.apparent_temperature),code:w.current.weather_code,rain:w.daily.precipitation_probability_max[0]??0,pm:q2?.current?.pm2_5??null,days:w.daily.time.map((d,i)=>({d,c:w.daily.weather_code[i],hi:Math.round(w.daily.temperature_2m_max[i]),lo:Math.round(w.daily.temperature_2m_min[i]),r:w.daily.precipitation_probability_max[i]??0}))};
 try{sessionStorage.setItem(K,JSON.stringify({t:Date.now(),v}))}catch{}return v}
