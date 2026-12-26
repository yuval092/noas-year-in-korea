<script>
// One tap puts her reminders into the phone's own calendar, as a live calendar that follows the landing date and her finished steps.
import {onMount} from 'svelte';import {icon} from '../lib/icons.mjs';import {get,subscribe} from '../lib/state.mjs';import {LANDING,iso,today} from '../lib/phase.mjs';import {use} from '../i18n/index.mjs';
let {lang='en'}=$props();const {T}=use(lang);let v=$state(0),apple=$state(true),host=$state(''),tapped=$state(false);
onMount(()=>{host=location.host;apple=/iPhone|iPad|Macintosh/.test(navigator.userAgent);return subscribe(()=>v++)});
const q=$derived((v,new URLSearchParams({...(lang==='he'?{lang}:{}),d:host&&get('set:landing')||LANDING,on:iso(today())}).toString()));const href=$derived((apple&&host?`webcal://${host}`:'')+`/calendar/reminders.ics?${q}`);
</script>
<section class="rem" id="reminders"><div class="h">{@html icon('bell-ringing')}<h2>{T('Reminders on your phone')}</h2></div><p>{T('Your phone rings at 9:00 before every important date: the visa, your ARC, health insurance and leaving your room.')}</p>
<a class="btn" {href} onclick={()=>tapped=true}>{T('Add to my calendar')}</a>
{#if tapped}<div class="how" role="status"><p>{apple?T('Now tap Subscribe on your phone. If you see “Remove Alarms”, leave it off.'):T('Open the file that was downloaded and add all the events.')}</p><p>{T('A test reminder rings tomorrow at 9:00.')}</p><p>{apple?T('A new landing date, or a step you mark as done, reaches your calendar by itself, usually within a day.'):T('This file does not change later. If your landing date changes, delete these events and add them again.')}</p></div>{/if}</section>
<style>.rem{background:var(--accent-wash);border-radius:var(--r-sheet);padding:18px 20px 16px;margin:20px 0 6px;color:var(--on-wash)}.h{display:flex;align-items:center;gap:10px;margin-bottom:6px}.h h2{font-size:1.25rem;color:var(--text)}.h :global(.i){width:24px;height:24px;color:var(--accent)}.btn{margin:14px 0 4px}.how{background:var(--accent-wash-2);color:var(--text);border-radius:var(--r-btn);padding:12px 14px;display:grid;gap:6px;margin:10px 0 4px}</style>
