import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

const page = (p) => fileURLToPath(new URL(p, import.meta.url));

// Two pages: the story at / and the speaking page at /speaking/.
export default defineConfig({
  plugins: [react()],
  server: { port: 5173, strictPort: true },
  build: {
    rollupOptions: {
      input: { main: page('./index.html'), speaking: page('./speaking/index.html') },
    },
  },
});
