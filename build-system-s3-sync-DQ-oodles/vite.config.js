// vite.config.js
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import { glob } from 'glob';

// Dynamically find all JSX files in templates directory
const templateFiles = glob.sync('templates/**/*.{jsx,js}');
const entries = {};

templateFiles.forEach(file => {
  // Create entry name preserving folder structure
  // e.g., templates/template1/home/Hero.jsx -> template1/home/Hero
  const relativePath = file.replace('templates/', '').replace(/\.(jsx|js)$/, '');
  const entryName = relativePath.replace(/\//g, '_'); // Replace slashes with underscores for entry names
  entries[entryName] = path.resolve(__dirname, file);
});

// Check build mode from environment variable
const buildMode = process.env.BUILD_MODE || 'external'; // 'external' or 'standalone'

export default defineConfig({
  plugins: [react()],
  css: {
    postcss: './postcss.config.js',
  },
  define: {
    'process.env.NODE_ENV': '"production"',
    'process': '{}',
    'global': 'globalThis'
  },
  build: {
    lib: {
      entry: entries,
      name: 'BuilderComponents',
      fileName: (format, entryName) => {
        // Restore folder structure in output with mode suffix
        const pathParts = entryName.split('_');
        const suffix = buildMode === 'standalone' ? '.standalone' : '';
        return `${pathParts.join('/')}${suffix}.bundle.js`;
      },
      formats: ['es'], // Force ES module format
    },
    outDir: buildMode === 'standalone' ? 'dist/standalone' : 'dist/external',
    rollupOptions: buildMode === 'standalone' ? {
      // Standalone mode - bundle everything including React
      output: {
        format: 'es',
      },
    } : {
      // External mode - keep React external but make it importable
      external: ['react', 'react-dom', 'react/jsx-runtime', 'react/jsx-dev-runtime'],
      output: {
        format: 'es',
        paths: {
          'react': 'https://esm.sh/react@18',
          'react-dom': 'https://esm.sh/react-dom@18',
          'react/jsx-runtime': 'https://esm.sh/react@18/jsx-runtime',
          'react/jsx-dev-runtime': 'https://esm.sh/react@18/jsx-dev-runtime'
        }
      },
    },
  },
});