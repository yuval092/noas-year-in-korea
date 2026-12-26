import {z} from 'zod';
import {CATS} from '../data/regions.meta.mjs';
const words=s=>s.split(/\s+/).filter(Boolean).length;
const src=z.object({title:z.string().min(2),url:z.string().url(),lang:z.string().min(2).max(5)});
const name=z.object({he:z.string().min(2),local:z.string().min(1),en:z.string().min(2)});
const body=(lo,hi)=>z.array(z.string().min(10)).min(1).superRefine((a,c)=>{const n=words(a.join(' '));if(n<lo||n>hi)c.addIssue({code:'custom',message:`text is ${n} words, must be ${lo}-${hi}`})});
const body1=(lo,hi)=>z.string().superRefine((a,c)=>{const n=words(a);if(n<lo||n>hi)c.addIssue({code:'custom',message:`text is ${n} words, must be ${lo}-${hi}`})});
export const place=z.object({
 id:z.string().regex(/^[a-z0-9-]+$/),name,
 summary:z.string().min(40).max(190),
 body:body(85,270),
 tip:z.string().min(20).max(320),
 category:z.enum(Object.keys(CATS)),tags:z.array(z.string()).min(1).max(6),
 coords:z.tuple([z.number(),z.number()]),address:z.string().min(4),
 sources:z.array(src).min(2),checked:z.string().regex(/^2026-12-\d\d$|^2027-/),
 fit:z.number().int().min(1).max(5),fitWhy:z.string().min(10).max(160),
 effort:z.enum(['easy','medium','hard']),
 months:z.array(z.number().int().min(1).max(12)).min(1),
 access:z.string().min(15).max(360),
 price:z.string().max(120).optional(),priceAmount:z.number().min(0).optional(),
 hours:z.string().max(160).optional(),closed:z.string().max(120).optional(),duration:z.string().max(60).optional(),
 story:body1(40,140).optional(),do:z.array(z.object({t:z.string().min(3).max(60),x:z.string().min(20).max(260)})).min(3).max(6).optional(),
 eat:z.array(z.object({he:z.string().min(2),local:z.string().min(1),x:z.string().min(10).max(220)})).max(4).optional(),
 best:z.string().min(15).max(260).optional(),skip:z.string().min(15).max(260).optional(),shot:z.string().min(15).max(240).optional(),
 fame:z.number().int().min(1).max(5).optional(),touristy:z.number().int().min(1).max(5).optional(),crowd:z.string().min(20).max(220).optional(),
 rain:z.boolean().optional(),hidden:z.boolean().optional(),safety:z.string().max(240).optional()
}).strict();
export const region=z.object({
 id:z.string(),vibe:z.string().min(20).max(140),intro:body(90,260),
 forYou:z.object({score:z.number().int().min(1).max(5),why:z.string().min(30).max(320)}),
 climate:z.object({station:z.string(),url:z.string().url(),months:z.array(z.tuple([z.number(),z.number(),z.number()])).length(12),note:z.string().min(30).max(360)}),
 gettingThere:z.array(z.object({from:z.string(),how:z.string().min(15).max(320)})).min(1),
 gettingAround:z.string().min(30).max(420),
 stay:z.array(z.object({area:z.string(),why:z.string().min(20).max(320)})).min(1).max(5),
 food:z.array(z.object({he:z.string(),local:z.string(),text:z.string().min(20).max(260)})).min(3).max(8),
 meet:z.array(z.object({title:z.string(),text:z.string().min(20).max(320),url:z.string().url().optional()})),
 places:z.array(place).min(8),
 routes:z.array(z.object({id:z.string().regex(/^[a-z0-9-]+$/),title:z.string(),summary:z.string().min(20).max(240),months:z.array(z.number().int().min(1).max(12)).min(1),
  days:z.array(z.object({title:z.string(),main:z.string(),also:z.array(z.string()).max(3),text:z.string().min(40).max(520)})).min(1).max(5)})).min(2),
 sources:z.array(src).min(3)
}).strict();
