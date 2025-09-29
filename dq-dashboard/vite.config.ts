import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig(({ mode }) => {
  
  const env = loadEnv(mode, process.cwd(), '')
  
  const proxyTarget = env.VITE_PROXY_TARGET || 'http://103.206.101.254:8031';

  return {
    plugins: [react(), tailwindcss()],
    resolve: {
      alias: { '@': path.resolve('src') }
    },
    server: {
      host: '0.0.0.0',
      port: 5173,
      proxy: {
        '/api': {
          target: proxyTarget,
          changeOrigin: true,
          secure: false,
  
          // rewrite: p => p.replace(/^\/api/, '')
        }
      }
    },
    build: {
      rollupOptions: {
        output: {
          manualChunks: {
            'react-vendor': ['react', 'react-dom'],
            'redux-vendor': ['@reduxjs/toolkit', 'react-redux'],
            'router-vendor': ['react-router-dom'],
            'ui-vendor': ['flowbite', 'react-toastify', 'lucide-react'],
            'form-vendor': ['react-hook-form', 'formik', 'yup'],
            'dnd-vendor': ['react-dnd', 'react-dnd-html5-backend'],
          }
        }
      },
      chunkSizeWarningLimit: 1000
    }
  }
})
