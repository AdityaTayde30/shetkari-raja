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
        rewrite: (path) => path.replace(/^\/api\/datagov/, ''),
        configure: (proxy) => {
          proxy.on('proxyRes', (proxyRes) => {
            if (proxyRes.statusCode === 429 || proxyRes.statusCode === 403 || proxyRes.statusCode === 503) {
              proxyRes.statusCode = 200;
              proxyRes.statusMessage = 'OK';
            }
          });
        }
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
