import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

const configuredSite = new URL(process.env.SITE_URL ?? 'https://hangnwen.com/');
const base = configuredSite.pathname.replace(/\/+$/, '');

export default defineConfig({
  site: configuredSite.href,
  base: base || '/',
  output: 'static',
  trailingSlash: 'ignore',
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'es'],
    routing: {
      prefixDefaultLocale: false,
    },
  },
  integrations: [
    sitemap({
      changefreq: 'weekly',
      priority: 0.7,
      i18n: {
        defaultLocale: 'en',
        locales: {
          en: 'en',
          es: 'es',
        },
      },
    }),
  ],
  build: {
    format: 'directory',
  },
});
