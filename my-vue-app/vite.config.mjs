// Vite in place of Vue CLI (in maintenance mode since 2023). As before, the build goes straight into Cordova's www/
// folder, with relative paths (Cordova loads the app from files).
import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';

export default defineConfig({
  plugins: [vue()],
  base: './',
  build: { outDir: '../www', emptyOutDir: true },
});
