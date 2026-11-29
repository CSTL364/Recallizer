import { defineConfig } from 'vite';
import { svelte } from '@sveltejs/vite-plugin-svelte';
export default defineConfig({base:'./',plugins:[svelte()],define:{__APP_VERSION__:JSON.stringify('4.0.0-alpha.21')}});
