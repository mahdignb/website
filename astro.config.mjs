import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

import react from '@astrojs/react';

export default defineConfig({
  site: 'https://mahdignb.ir',
  base: '/',
  output: 'static',
  build: { inlineStylesheets: 'always' },
  redirects: {
    '/work': '/systems/',
    '/now': '/about/#exploring',
  },
  markdown: { syntaxHighlight: 'shiki' },
  vite: { plugins: [tailwindcss()] },
  devToolbar: { enabled: false },
  integrations: [react()],
});
