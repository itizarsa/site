import { defineConfig } from 'astro/config'
import mdx from '@astrojs/mdx'
import sitemap from '@astrojs/sitemap'
import syntaxTheme from './syntax-theme.json'

import tailwindcss from '@tailwindcss/vite'

// https://astro.build/config
export default defineConfig({
  markdown: {
    shikiConfig: {
      theme: syntaxTheme,
    },
  },

  prefetch: {
    defaultStrategy: 'hover',
    prefetchAll: true,
  },

  site: 'https://arshath.me',

  // Serve every page at a canonical URL with no trailing slash
  // (/articles/foo, not /articles/foo/) so canonical === og:url === the
  // served URL, and internal links no longer redirect.
  trailingSlash: 'never',
  build: { format: 'file' },

  integrations: [mdx(), sitemap()],

  vite: {
    plugins: [tailwindcss()],
  },
})
