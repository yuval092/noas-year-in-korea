import {defineConfig} from 'astro/config';import svelte from '@astrojs/svelte';import tw from '@tailwindcss/vite';
export default defineConfig({output:'static',trailingSlash:'always',build:{format:'directory'},integrations:[svelte()],vite:{plugins:[tw()],build:{chunkSizeWarningLimit:1400}}});
