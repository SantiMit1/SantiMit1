import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://santimit.dev.ar',
  i18n: {
    defaultLocale: 'es',
    locales: ['es', 'en'],
    routing: { prefixDefaultLocale: false },
  },
  redirects: {
    '/es': '/',
  },
  vite: { plugins: [tailwindcss()] },
});
