// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://mugaire.com',
  trailingSlash: 'always',
  build: { format: 'directory', inlineStylesheets: 'always' },
  compressHTML: true,
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' },
  image: { layout: 'constrained' },
  integrations: [
    sitemap({
      // gracias y 404 no se indexan
      filter: (page) => !/\/(gracias|404)\/?$/.test(page),
    }),
  ],
});
