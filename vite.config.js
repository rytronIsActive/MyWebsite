import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Relative base so the built site works at any path,
// e.g. https://<user>.github.io/MyWebsite/
export default defineConfig({
  base: './',
  plugins: [react()],
});
