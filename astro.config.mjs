import { defineConfig } from 'astro/config';

// The deploy workflow sets both from GitHub Pages, so a custom domain or a renamed repo needs no change here.
export default defineConfig({
  site: process.env.SITE_ORIGIN || 'https://snilemb.github.io',
  base: process.env.SITE_BASE || '/',
  build: { inlineStylesheets: 'never' },
  vite: { build: { assetsInlineLimit: 0 } }, // keeps every script a file, so the CSP needs no 'unsafe-inline'
});
