// What a page or a component needs, in the language of its address: const {T,to,lang,he,regions,place,...}=ctx(Astro)
import {data} from '../lib/data.mjs';import {langOf} from './index.mjs';
export const ctx=A=>data(langOf(A.url.pathname));
