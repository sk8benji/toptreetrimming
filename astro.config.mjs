import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Production domain & 1:1 URL preservation rules:
// - Locked to https://toptreetrimming.com
// - trailingSlash: 'always' + directory format to match WordPress & Cloudflare Pages 1:1
// - 53 indexable URLs included in sitemap
const NOINDEX_PATHS = ['/thank-you/', '/terms-of-service/'];

export default defineConfig({
  site: 'https://toptreetrimming.com',
  output: 'static',
  trailingSlash: 'always',
  build: {
    format: 'directory',
  },
  integrations: [
    sitemap({
      filter: (page) => !NOINDEX_PATHS.some((p) => page.endsWith(p)),
    }),
  ],
});
