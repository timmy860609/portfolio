import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import vue from '@astrojs/vue';

export default defineConfig({
  site: 'https://timmylee.io',
  redirects: {
    '/projects/mobile-bank-2': '/projects/mobile-bank/',
    '/projects/hiring-2026': '/projects/hiring/',
    '/projects/vip-platform': '/projects/life-platform/',
  },
  compressHTML: true,
  integrations: [vue(), sitemap()],
});
