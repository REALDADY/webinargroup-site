// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

const EXCLUDED = ['/coming-soon/', '/404/', '/404'];

export default defineConfig({
  site: 'https://webinargroup.ae',
  trailingSlash: 'always',
  output: 'static',
  build: {
    format: 'directory',
  },
  image: {
    service: {
      entrypoint: 'astro/assets/services/sharp',
      // Per-format encoder defaults (components don't pass `quality`, so these apply).
      // AVIF needs a lower numeric quality than WebP/JPEG for equivalent visual quality.
      config: {
        jpeg: { quality: 74, mozjpeg: true },
        webp: { quality: 72, effort: 5 },
        avif: { quality: 48, effort: 3 },
        png: { compressionLevel: 9 },
      },
    },
  },
  integrations: [
    sitemap({
      filter: (page) => !EXCLUDED.some((path) => new URL(page).pathname === path),
    }),
  ],
});
