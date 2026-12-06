import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import vercel from '@astrojs/vercel';

export default defineConfig({
  site: 'https://alarmesprointec.ca',
  trailingSlash: 'always',
  output: 'static',
  adapter: vercel({ webAnalytics: { enabled: true } }),
  integrations: [react()],
  build: { format: 'directory', inlineStylesheets: 'always' },
  prefetch: { prefetchAll: false, defaultStrategy: 'hover' },
  compressHTML: true,
});
