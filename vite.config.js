import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  base: '/', // Use absolute paths for Express server
  css: {
    modules: {
      localsConvention: "camelCase"
    }
  },
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
  },
  publicDir: 'public', // Explicitly set public directory
});