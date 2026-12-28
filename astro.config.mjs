import { defineConfig } from 'astro/config';

// Change `site` once the real domain is known: it feeds canonical and share links.
export default defineConfig({
  site: 'https://example.com',
  build: { inlineStylesheets: 'never' },
  vite: { build: { assetsInlineLimit: 0 } }, // keeps every script a file, so the CSP needs no 'unsafe-inline'
});
