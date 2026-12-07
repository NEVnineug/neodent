// @ts-check
import { defineConfig } from 'astro/config';

// Production: https://neodent.com.ua at the root.
// GitHub Pages preview: SITE_URL=https://<user>.github.io BASE_PATH=/<repo> (see .github/workflows/pages.yml).
export default defineConfig({
  site: process.env.SITE_URL || 'https://neodent.com.ua',
  base: process.env.BASE_PATH || '/',
  trailingSlash: 'never',
  build: {
    format: 'file',
    inlineStylesheets: 'auto',
  },
  image: {
    // Responsive images are generated at build time (AVIF + WebP + JPEG fallback)
    responsiveStyles: false,
  },
  prefetch: {
    prefetchAll: true,
    defaultStrategy: 'hover',
  },
  scopedStyleStrategy: 'class',
  devToolbar: { enabled: false },
});
