<script lang="ts">
import { onMount } from 'svelte';
import { App } from '@capacitor/app';
import { Capacitor } from '@capacitor/core';
let frame:HTMLIFrameElement;
const native=Capacitor.isNativePlatform();
const src='./legacy/index.html'+(native?'?native=1':'');
onMount(()=>{const listener=native?App.addListener('backButton',()=>{const child=frame?.contentWindow as (Window & {recallizerNativeBack?:()=>boolean})|null;if(child?.recallizerNativeBack?.())void App.exitApp()}):null;return()=>{void listener?.then(h=>h.remove())}});
</script>
<iframe bind:this={frame} {src} title="Recallizer learning workspace"></iframe>
<style>
:global(html),:global(body),:global(#app){margin:0;width:100%;height:100%;overflow:hidden;background:#14191e}iframe{display:block;border:0;width:100%;height:100%;height:100dvh}
</style>