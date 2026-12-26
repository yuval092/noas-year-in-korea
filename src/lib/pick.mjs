// "Surprise me": scores places for right now. Pure, so it can be tested.
import {km} from './geo.mjs';
export const MOOD={eat:['food','cafe'],old:['history','village'],quiet:['village','cafe','photo'],city:['kpop','shop','night','games','meet'],make:['workshop','art']};
export function pick(P,{c='kr',mood='',m=1,rain=false,quiet=false,near=null,max=0,skip=new Set(),been=new Set(),rnd=Math.random}={}){
 const L=P.filter(p=>(near&&max?km(near,p.ll)<=max:!c||p.c===c)&&!skip.has(p.id)&&!been.has(p.id)&&(!mood||MOOD[mood].includes(p.cat))&&(!rain||p.rain)&&(!quiet||p.tour<=2)&&(p.months.includes(m)||p.rain));
 if(!L.length)return null;const w=L.map(p=>p.fit**1.6*(p.months.includes(m)?1.6:1)*(near?1/(1+km(near,p.ll)/6):1));let x=rnd()*w.reduce((a,b)=>a+b,0);for(let i=0;i<L.length;i++){x-=w[i];if(x<=0)return L[i]}return L.at(-1)}
