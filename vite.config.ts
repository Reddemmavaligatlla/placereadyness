import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

export default defineConfig({
  plugins: [react()],
  root: '.',
  build: {
    outDir: 'demo-dist',
  },
  resolve: {
    alias: {
      '@kodnest/design-system': path.resolve(__dirname, './src'),
    },
  },
});
