import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    host: true,
    port: 3000,
    open: false,
    proxy: {
      '/api/datagov': {
        target: 'https://api.data.gov.in',
        changeOrigin: true,
        secure: false,
        rewrite: (path) => path.replace(/^\/api\/datagov/, '')
      },
      '/api/roboflow': {
        target: 'https://detect.roboflow.com',
        changeOrigin: true,
        secure: false,
        rewrite: (path) => path.replace(/^\/api\/roboflow/, '')
      }
    }
  }
});
