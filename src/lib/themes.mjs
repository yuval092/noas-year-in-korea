// The looks she can pick in Settings. Colours live in src/styles/tokens.css.
export const THEMES=[['rose','Rose'],['peach','Peach'],['lilac','Lilac'],['sky','Sky']];
export const theme=t=>THEMES.some(x=>x[0]===t)?t:'rose';
// puts a theme on the page, and leaves it where boot.js finds it before the next page is drawn
export function wear(t){t=theme(t);const e=document.documentElement;const was=theme(e.dataset.theme);try{t==='rose'?localStorage.removeItem('theme'):localStorage.setItem('theme',t)}catch{}if(was===t)return false;t==='rose'?delete e.dataset.theme:e.dataset.theme=t;document.querySelector('meta[name=theme-color]')?.setAttribute('content',getComputedStyle(e).getPropertyValue('--ink').trim());return true}
