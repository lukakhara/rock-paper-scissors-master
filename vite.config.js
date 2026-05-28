// vite.config.js
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(),tailwindcss()],
  base: '/rock-paper-scissors-master/',
  assetsInclude: ['**/*.svg'], // Explicitly include SVGs
});