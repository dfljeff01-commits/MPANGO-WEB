import { leads } from './leads';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react-swc';
import path from 'node:path';
import { advisor } from './advisor';

export default defineConfig({
  server: {
    host: '::',
    port: 8080,
  },
  plugins: [react(), {
    name: 'wholesale-advisor',
    configureServer(server) { server.middlewares.use('/api/trial', leads); server.middlewares.use('/api/advisor', advisor); },
    configurePreviewServer(server) { server.middlewares.use('/api/trial', leads); server.middlewares.use('/api/advisor', advisor); },
  }],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
});
