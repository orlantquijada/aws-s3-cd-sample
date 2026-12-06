// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  output: 'static',
  trailingSlash: 'never',
  build: {
    // Emit dist/product.html, dist/legal.html, etc. so S3/CloudFront serves
    // the exact same .html URLs as the original static site.
    format: 'file',
  },
});
