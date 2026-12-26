// A private start link. Everything sits after the # in the address, so it never reaches any server.
import {parse} from './phase.mjs';
const enc=s=>btoa(String.fromCharCode(...new TextEncoder().encode(s))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
const dec=s=>new TextDecoder('utf-8',{fatal:true}).decode(Uint8Array.from(atob(s.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0)));
export const pack=({l,n='',f=''})=>'#hi='+enc(JSON.stringify({l:l||'',n:n.trim().slice(0,1500),f:f.trim().slice(0,40)}));
export function unpack(h){const d=/^#land=(\d{4}-\d\d-\d\d)$/.exec(h||'');if(d)return parse(d[1])==null?null:{l:d[1],n:'',f:''};
 const m=/^#hi=([\w-]{8,8000})$/.exec(h||'');if(!m)return null;try{const o=JSON.parse(dec(m[1]));const l=typeof o.l==='string'&&parse(o.l)!=null?o.l:'';const n=typeof o.n==='string'?o.n.slice(0,1500):'';const f=typeof o.f==='string'?o.f.slice(0,40):'';return l||n?{l,n,f}:null}catch{return null}}
