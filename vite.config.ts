import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  
  optimizeDeps: {
    exclude: ['lucide-react'],
  },

  // اضافه کردن این بخش
  assetsInclude: ['**/*.jpg', '**/*.jpeg', '**/*.png', '**/*.gif', '**/*.svg'],

  // همچنین این تنظیم را اضافه کنید
  resolve: {
    alias: {
      '@': '/src',
    },
  },
});