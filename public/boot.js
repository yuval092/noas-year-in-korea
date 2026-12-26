// Runs before the first paint: remembers where she came from, names the back button, and picks the direction of movement.
(function(){var s,l,d=document.documentElement;try{s=sessionStorage;l=localStorage}catch(e){return}
var lg=l.getItem('lang'),pn=location.pathname,ih=/^\/he(\/|$)/.test(pn);if((lg==='he'&&!ih)||(lg==='en'&&ih)){location.replace((ih?pn.slice(3)||'/':'/he'+pn)+location.search+location.hash);return}
var th=l.getItem('theme');if(/^[a-z]{2,12}$/.test(th||''))d.dataset.theme=th;if(l.getItem('side')==='0')d.classList.add('slim');if(l.getItem('map')==='0')d.classList.add('nomap');
var app=matchMedia('(display-mode: standalone)').matches||navigator.standalone;if(app)document.documentElement.classList.add('app');
try{if(app&&/^\/(he\/)?$/.test(pn)&&!s.getItem('on')){var last=JSON.parse(l.getItem('last')||'null');if(last&&Date.now()-last.t<18e5&&last.u!==pn){s.setItem('on','1');location.replace(last.u);return}}s.setItem('on','1')}catch(e){}
var nav=performance.getEntriesByType&&performance.getEntriesByType('navigation')[0];var dir=s.getItem('dir')||(nav&&nav.type==='back_forward'?'back':'');s.removeItem('dir');
addEventListener('pagereveal',function(e){if(e.viewTransition&&dir&&e.viewTransition.types)e.viewTransition.types.add(dir)});
document.addEventListener('DOMContentLoaded',function(){var mt=th&&document.querySelector('meta[name=theme-color]');if(mt)mt.content=getComputedStyle(d).getPropertyValue('--ink').trim();var b=document.querySelector('[data-back]');if(!b)return;try{var f=JSON.parse(s.getItem('bk:'+location.pathname)||'null');if(f&&f.u.split(/[?#]/)[0]!==location.pathname){b.href=f.u;b.querySelector('span').textContent=f.t;b.dataset.from=f.u}}catch(e){}})})();
