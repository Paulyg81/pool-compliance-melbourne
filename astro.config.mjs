import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://poolcompliancemelbourne.com.au',
  integrations: [sitemap()],
  vite: {
    plugins: [tailwindcss()],
  },
  output: 'static',
  build: {
    // Inline the (small) site stylesheet so pages render without a blocking CSS request.
    inlineStylesheets: 'always',
  },
});
