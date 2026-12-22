import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://luchrv.dev',
  build: {
    format: 'file',
  },
  integrations: [
    sitemap({
      serialize(page) {
        if (page.url !== 'https://luchrv.dev/' && !page.url.endsWith('/') && !page.url.endsWith('.html')) {
          page.url = `${page.url}.html`;
        }
        return page;
      },
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
