// vite.config.ts (REQUIRED FIXES)
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react-swc';
import path from 'path'; // Need to import path

export default defineConfig({
  plugins: [react()],
  
  // 💡 1. Base Path Fix: Ensures absolute paths start from the root
  base: '/', 
  
  // 💡 2. Path Aliases Fix: Ensures Rollup resolves paths like '@/components'
  resolve: {
    alias: {
      // Must define the root alias (typically '@/...')
      '@': path.resolve(__dirname, './src'),
    },
  },
  
  // 💡 3. Explicit Entry Point (High Success Rate Fix)
  build: {
    rollupOptions: {
      input: {
        main: path.resolve(__dirname, 'index.html'),
      },
    },
  },
});