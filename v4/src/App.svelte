<script lang="ts">
import { onMount } from 'svelte';
import { App } from '@capacitor/app';
import { Capacitor } from '@capacitor/core';
import { CapacitorUpdater } from '@capgo/capacitor-updater';
import { checkUpdate } from './ota';
let frame:HTMLIFrameElement;
let ready=false;
function loaded(){if(!native)return;const child=frame.contentWindow as any;if(typeof child?.recallizerNativeBack!=='function')return;ready=true;void CapacitorUpdater.notifyAppReady().then(()=>tick());}
function tick(){if(!ready)return;const child=frame?.contentWindow as any;void checkUpdate(()=>child?.recallizerOTAIdle?.()===true,(s)=>{const el=child?.document.getElementById('updateStatus');if(el)el.textContent=s})}
const native=Capacitor.isNativePlatform();
const src='./legacy/index.html'+(native?'?native=1':'');
onMount(()=>{const listener=native?App.addListener('backButton',()=>{const child=frame?.contentWindow as (Window & {recallizerNativeBack?:()=>boolean})|null;if(child?.recallizerNativeBack?.())void App.exitApp()}):null;const interval=native?setInterval(tick,300000):undefined;return()=>{clearInterval(interval);void listener?.then(h=>h.remove())}});
</script>
<iframe bind:this={frame} {src} onload={loaded} title="Recallizer learning workspace"></iframe>
<style>
:global(html),:global(body),:global(#app){margin:0;width:100%;height:100%;overflow:hidden;background:#14191e}iframe{display:block;border:0;width:100%;height:100%;height:100dvh}
</style>