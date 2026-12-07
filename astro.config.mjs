// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://neodent.com.ua',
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
