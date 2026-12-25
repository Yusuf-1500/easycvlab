import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://www.easycvlab.com',
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'tr', 'es', 'de', 'fr', 'pt', 'it', 'pl', 'ru', 'ar', 'ja'],
    routing: {
      prefixDefaultLocale: false,
    },
  },
  integrations: [sitemap()],
  vite: {
    plugins: [tailwindcss()],
  },
});