import { defineConfig } from '@vben/vite-config';

export default defineConfig(async () => {
  return {
    application: {},
    vite: {
      server: {
        proxy: {
          '/api': {
            changeOrigin: true,
            rewrite: (path) => path.replace(/^\/api/, ''),
            target: 'http://10.136.7.114:18084/api',
            ws: true,
          },
          '/upload-api': {
            changeOrigin: true,
            rewrite: (path) => path.replace(/^\/upload-api/, ''),
            target: 'https://api3.boot.jeecg.com',
            ws: true,
          },
        },
      },
    },
  };
});
