import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://luchrv.dev',
  build: {
    format: 'file',
  },
  integrations: [
    sitemap({
      serialize(item) {
        if (item.url !== 'https://luchrv.dev/' && !item.url.endsWith('/') && !item.url.endsWith('.html')) {
          item.url = `${item.url}.html`;
        }
        return item;
      },
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
