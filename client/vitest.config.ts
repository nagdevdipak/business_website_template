
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vitest/config';

export default defineConfig({
    base: '/business_website_template/',
  plugins: [react() as any, tailwindcss() as any],

  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: ['./src/test/setup.ts'],
    css: true,
  },

  server: {
    host: '0.0.0.0',
    allowedHosts: [
      'finance-better-seconds-application.trycloudflare.com',
    ],
  },
});
