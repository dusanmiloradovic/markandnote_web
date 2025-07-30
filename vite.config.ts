import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import viteTsconfigPaths from 'vite-tsconfig-paths';
import svgr from 'vite-plugin-svgr';
import { resolve } from 'path';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    react(),
    viteTsconfigPaths(),
    svgr(),
  ],
  publicDir: 'public',
  server: {
    port: 3000,
    open: true,
    proxy: {
      '/api': {
        target: 'https://tagthissite.com',
        changeOrigin: true,
      },
    },
  },
  define: {
    // Handle CRA environment variables
    'process.env.NODE_ENV': JSON.stringify(process.env.NODE_ENV || 'development'),
    'process.env.PUBLIC_URL': JSON.stringify(process.env.PUBLIC_URL || ''),
    // Map REACT_APP_ environment variables to VITE_ format
    // These will need to be defined in .env files with VITE_ prefix
    'process.env.REACT_APP_APPLICATION_ROOT': JSON.stringify(process.env.VITE_APPLICATION_ROOT || ''),
    'process.env.REACT_APP_THUMBNAILS_ROOT': JSON.stringify(process.env.VITE_THUMBNAILS_ROOT || ''),
    'process.env.REACT_APP_ROOT_API_URL': JSON.stringify(process.env.VITE_ROOT_API_URL || ''),
    'process.env.REACT_APP_PRODUCT_TIER1': JSON.stringify(process.env.VITE_PRODUCT_TIER1 || ''),
    'process.env.REACT_APP_PRODUCT_TIER2': JSON.stringify(process.env.VITE_PRODUCT_TIER2 || ''),
    // Polyfill for global object which is available in Node.js but not in browsers
    global: 'window',
  },
  build: {
    outDir: 'build', // Match CRA's default output directory
    sourcemap: process.env.NODE_ENV !== 'production',
  },
});
