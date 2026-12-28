import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig({
  // GitHub Pages serves the site from /<repository>/.
  base: process.env.GITHUB_ACTIONS ? '/tse-ecommerce/' : '/',
  plugins: [react(), tailwindcss()],
});
