import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { viteStaticCopy } from 'vite-plugin-static-copy';
import path from 'path';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react(),
    viteStaticCopy({
      targets: [
        {
          src: path.resolve(__dirname, 'dist/index.html'),
          dest: '.', // copy as 404.html later
          rename: '404.html',
        },
        {
          src: path.resolve(__dirname, 'dist/index.html'),
          dest: '.', // copy as 404.html later
          rename: '404.html',
        }
      ],
      hook: 'writeBundle',
    }),
  ],
  optimizeDeps: {
    exclude: ['lucide-react'],
  },
  server:{
    port:3001
  },
  base: '/'
});
