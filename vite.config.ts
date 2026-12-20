import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  base: "/",
  plugins: [react()],
  optimizeDeps: {
    exclude: ['lucide-react'],
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          const packagePath = id.split('node_modules/')[1]?.split('/');
          if (!packagePath) return;

          const packageName = packagePath[0].startsWith('@')
            ? `${packagePath[0]}/${packagePath[1]}`
            : packagePath[0];

          if (['react', 'react-dom', 'scheduler'].includes(packageName)) return 'react-vendor';
          if (['framer-motion', 'motion-dom', 'motion-utils'].includes(packageName)) return 'motion-vendor';
          if (packageName === 'swiper') return 'swiper-vendor';
          if (packageName === 'lucide-react') return 'icons-vendor';
          if (['react-syntax-highlighter', 'prismjs', 'refractor'].includes(packageName)) return 'syntax-vendor';
          if (['react-markdown', 'remark-gfm', 'rehype-raw', 'unified'].includes(packageName)) return 'markdown-vendor';
          return 'vendor';
        },
      },
    },
  },
});
