import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import path from 'path';

export default defineConfig(({ mode }) => {
  // loads env variables safely
  loadEnv(mode, process.cwd(), '');

  return {
    plugins: [react(), tailwindcss()],

    // IMPORTANT: must match GitHub repo name exactly
    base: '/Racccoon/',

    resolve: {
      alias: {
        '@': path.resolve(__dirname, './src'),
      },
    },

    build: {
      outDir: 'dist',
      emptyOutDir: true,
      assetsDir: 'assets',
    },
  };
});
