import {test,expect} from 'vitest';import fs from 'fs';
import {pack,unpack} from '../src/lib/gift.mjs';import {moments,hello} from '../src/lib/moments.mjs';import {art,sprite} from '../src/lib/art.mjs';import {kindOf} from '../src/lib/kinds.mjs';import {REGIONS} from '../src/data/regions.meta.mjs';import {phase,LANDING} from '../src/lib/phase.mjs';
const cal=JSON.parse(fs.readFileSync('src/data/today.json'));const U=(y,m,d)=>Date.UTC(y,m-1,d);
test('a letter survives the link, Hebrew and emoji included',()=>{const l={l:'',n:'נועה,\nתיהני! 🌸 "ציטוט" & <b>',f:'אדם'};expect(unpack(pack(l))).toEqual(l)});
test('broken or empty links are ignored',()=>{for(const h of ['','#','#hi=','#hi=!!!!!!!!!','#hi=AAAAAAAAAAAA','#land=2027-13-40','#sync=abc'])expect(unpack(h)).toBeNull()});
test('the site knows the landing date',()=>{expect(phase(LANDING,U(2026,12,26)).day).toBe(-57);expect(phase(LANDING,U(2027,2,21)).day).toBe(0)});
test('landing day is also the full moon holiday',()=>{const m=moments(cal,LANDING,U(2027,2,21)).map(x=>x.h);expect(m).toContain('היום נוחתים');expect(m).toContain('בורום הגדול')});
test('a hundred days in Korea is marked',()=>{expect(moments(cal,LANDING,U(2027,5,31))[0].h).toBe('מאה ימים')});
test('a coming date shows only within six days',()=>{expect(moments(cal,LANDING,U(2027,3,10))[0]).toMatchObject({h:'יום לבן',in:4});expect(moments(cal,LANDING,U(2027,8,25))).toEqual([])});
test('greetings follow the clock',()=>{expect([3,8,13,19,23].map(hello)).toEqual(['לילה טוב','בוקר טוב','צהריים טובים','ערב טוב','לילה טוב'])});
test('dates in the calendar are valid and in order',()=>{const d=cal.map(x=>x[0]);expect([...d].sort()).toEqual(d);for(const x of d)expect(new Date(x+'T00:00:00Z').toISOString().slice(0,10)).toBe(x)});
test('every place has a picture and every part of it exists',()=>{const have=new Set([...sprite().matchAll(/id="a-(\w+)"/g)].map(m=>m[1]));const seen=new Set();for(const r of REGIONS){const f=`src/data/regions/${r.id}.json`;if(!fs.existsSync(f))continue;for(const p of JSON.parse(fs.readFileSync(f)).places){const k=kindOf({...p,country:r.country});seen.add(k);const s=art(p.id,k,r.country);expect(s).not.toMatch(/undefined|NaN/);for(const m of s.matchAll(/#a-(\w+)/g))expect(have.has(m[1]),m[1]).toBe(true)}}expect(seen.size).toBeGreaterThan(28)});
test('the small sprite holds what the page uses',()=>{const h=art('x','market','kr');const s=sprite(h);for(const m of h.matchAll(/#a-(\w+)/g))expect(s).toContain(`id="a-${m[1]}"`);if(h.includes('#a-lstr'))expect(s).toContain('id="a-lan"');expect(sprite('<p></p>')).toBe('')});
test('the year plan has twelve months',()=>{const Y=JSON.parse(fs.readFileSync('src/data/year.json'));expect(Y.map(y=>y.m).sort((a,b)=>a-b)).toEqual([1,2,3,4,5,6,7,8,9,10,11,12])});

import {makeIndex as MI,find as FI,roman} from '../src/lib/search.mjs';import {nextTasks as NT,today as TD} from '../src/lib/phase.mjs';import {level as LV} from '../src/lib/weather.mjs';
test('search forgives spelling and puts the named city first',()=>{expect(roman('비빔밥')).toBe('bibimbap');expect(roman('떡볶이')).toBe('tteokbokki');
 const ix=MI([{u:'a',t:"מוזיאון הפרהיסטוריה ג'ונגוק",n:'',s:'',g:'',k:'מקום'},{u:'b',t:"ג'ונג'ו ומזרח ג'ולה",n:'전주',s:'',g:'',k:'אזור'},{u:'c',t:'ארמון קיונגבוק',n:'경복궁',s:'',g:'',k:'מקום'},{u:'d',t:'ביבימבאפ',n:'비빔밥',s:'',g:'',k:'אוכל'}]);
 expect(FI(ix,"ג'ונג'ו")[0].u).toBe('b');expect(FI(ix,'bibimbap')[0].u).toBe('d');expect(FI(MI([{u:'z',t:'x',n:'전주비빔밥',s:'',g:'',k:''}]),'bibimbap')[0].u).toBe('z');expect(FI(ix,'גיונגבוקגונג')[0].u).toBe('c');expect(FI(ix,'Gyeongbokgung')[0].u).toBe('c')});
test('after landing the visa steps no longer lead',()=>{const T=[{id:'v',phase:'visa',day:-60},{id:'b',phase:'before',day:-5,after:['v']},{id:'w',phase:'week1',day:2,after:['b']}];const L='2027-02-21';
 expect(NT(T,new Set(),L,Date.UTC(2027,1,21))[0].id).toBe('w');expect(NT(T,new Set(),L,Date.UTC(2027,0,1))[0].id).toBe('v')});
test('cold months are fine, mild ones are great',()=>{expect(LV([8.2,47,35])).toBe('ok');expect(LV([22,68,156])).toBe('great');expect(LV([29.5,79,267])).toBe('no')});

import {ended} from '../src/lib/fest.mjs';
test('a festival that is over is not suggested',()=>{const n=Date.UTC(2027,1,21);expect(ended('8 בינואר עד 9 בפברואר 2027, 9:00-17:00',n)).toBe(true);expect(ended('20 בפברואר עד 7 במרץ 2027',n)).toBe(false);expect(ended('11 בדצמבר 2026 עד 31 בינואר 2027',Date.UTC(2027,11,5))).toBe(false);expect(ended('בדרך כלל באפריל',n)).toBe(false)});
