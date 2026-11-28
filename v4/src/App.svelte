<script lang="ts">
import { onMount } from 'svelte';
import { App } from '@capacitor/app';
import { Capacitor } from '@capacitor/core';
type Page = 'Home'|'Recall'|'Study'|'Progress'|'Settings';
const pages:Page[]=['Home','Recall','Study','Progress','Settings'];
let stack:Page[]=$state(['Home']);
let page=$derived(stack[stack.length-1]);
let session=$state(false);
let dialog=$state(false);
function navigate(p:Page){if(p!==page){stack=[...stack,p];if(!Capacitor.isNativePlatform())history.pushState({page:p},'');}}
function back(){if(dialog){dialog=false;return}if(session){dialog=true;return}if(stack.length>1){stack=stack.slice(0,-1);return}if(Capacitor.isNativePlatform())void App.exitApp();}
onMount(()=>{let disposed=false;const native=Capacitor.isNativePlatform();const listener=native?App.addListener('backButton',back):null;const pop=()=>{back();if(session)history.pushState({page},'')};if(!native)window.addEventListener('popstate',pop);return()=>{disposed=true;void listener?.then(h=>h.remove());window.removeEventListener('popstate',pop)}});
function start(){session=true;if(!Capacitor.isNativePlatform())history.pushState({page,session:true},'')}
function leave(){dialog=false;session=false;stack=['Home'];}
</script>
<main><small>RECALLIZER · 4.0 ALPHA 1</small><h1>{page}</h1>
{#if session}<button onclick={()=>dialog=true} aria-label="Exit session">×</button><h2>Navigation test session</h2><p>This is a test shell, not a migrated lesson.</p>
{:else}<section><h2>{page==='Home'?'A new foundation':page}</h2><p>Migration preview. Existing learning data and features remain in the legacy app.</p>{#if page==='Recall'||page==='Study'}<button onclick={start}>Test session navigation</button>{/if}</section>{/if}</main>
{#if !session}<nav>{#each pages as p}<button class:active={p===page} onclick={()=>navigate(p)}>{p}</button>{/each}</nav>{/if}
{#if dialog}<div class="overlay"><section role="alertdialog" aria-label="Exit session"><h2>Exit session?</h2><p>This is a navigation test.</p><button onclick={()=>dialog=false}>Continue learning</button><button onclick={leave}>Exit session</button></section></div>{/if}
<style>
:global(*){box-sizing:border-box}:global(body){margin:0;background:#14191e;color:#e6edf2;font:16px system-ui,sans-serif}main{max-width:720px;margin:auto;padding:calc(24px + env(safe-area-inset-top)) 20px 100px}small,p{color:#a9b7c2}section{background:#202830;border:1px solid #34414c;border-radius:18px;padding:20px}button{font:inherit;color:inherit;background:#344756;border:0;border-radius:12px;padding:12px;cursor:pointer}nav{position:fixed;bottom:0;left:0;right:0;display:flex;justify-content:center;background:#202830;padding:8px 4px calc(8px + env(safe-area-inset-bottom));gap:4px}nav button{background:transparent;font-size:12px;flex:1;max-width:140px;padding:12px 2px}nav .active{background:#526d82}.overlay{position:fixed;inset:0;background:#0009;display:grid;place-items:center;padding:20px}.overlay section{width:min(100%,380px)}.overlay button{display:block;width:100%;margin-top:10px}
</style>