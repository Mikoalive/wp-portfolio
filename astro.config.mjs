import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// Domain produksi diisi lewat SITE_URL saat build (Cloudflare Pages).
// CF_PAGES_URL dipakai otomatis di preview deploy.
const site =
  process.env.SITE_URL ?? process.env.CF_PAGES_URL ?? 'https://wp-portfolio.pages.dev';

export default defineConfig({
  site,
  output: 'static',
  i18n: {
    locales: ['id', 'en'],
    defaultLocale: 'id',
    routing: {
      prefixDefaultLocale: false,
    },
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
