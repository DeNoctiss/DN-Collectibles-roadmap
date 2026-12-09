import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  // Relative assets work on both a subdomain and static hosting.
  base: './',
  build: {
    rollupOptions: {
      input: ['index.html', 'completed.html', 'utopiashow.html'],
    },
  },
});
