import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import vercel from '@astrojs/vercel';

export default defineConfig({
  site: 'https://www.cristianaros.dev',
  compressHTML: true,
  output: 'static',
  integrations: [tailwind()],
  prefetch: {
    prefetchAll: true,
    defaultStrategy: 'load',
  },
  build: {
    inlineStylesheets: 'always',
  },
  vite: {
    build: {
      assetsInlineLimit: 0,
    },
  },
  adapter: vercel({
    webAnalytics: { enabled: true },
  }),
});
