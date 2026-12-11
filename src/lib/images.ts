import type { ImageMetadata } from 'astro';

/** All mirrored live-site images, resolved at build time (metadata only; files emit when used). */
// Unused files are excluded so Vite doesn't copy their (large) originals into dist/.
const originals = import.meta.glob<{ default: ImageMetadata }>(
  [
    '../assets/original/*.{jpg,jpeg,png,webp,avif}',
    '!**/landscape-1.jpeg', // truncated JPEG — see note in src/data/projects.ts
    '!**/Screenshot_20260701_110924_Drive_-_Projects_WGC11.png', // duplicate of the -scaled logo
    '!**/house-blueprint-design-on-blue-background-*.png', // decorative graphic, not used in this design
  ],
  { eager: true },
);
const stock = import.meta.glob<{ default: ImageMetadata }>(
  ['../assets/stock/*.{jpg,jpeg,png,webp}', '!**/unsplash-home-hero-a.jpg'], // container-port photo, unused
  { eager: true },
);

/** Look up an image from src/assets/original by filename. Throws at build time if missing. */
export function img(file: string): ImageMetadata {
  const mod = originals[`../assets/original/${file}`];
  if (!mod) throw new Error(`Image not found in src/assets/original: ${file}`);
  return mod.default;
}

/** Look up a licensed stock image from src/assets/stock (see CREDITS.md). */
export function stockImg(file: string): ImageMetadata {
  const mod = stock[`../assets/stock/${file}`];
  if (!mod) throw new Error(`Image not found in src/assets/stock: ${file}`);
  return mod.default;
}

export const LOGO_HORIZONTAL = 'Screenshot_20260701_110924_Drive_-_Projects_WGC11-scaled.png';
export const LOGO_STACKED = 'Screenshot_20260701_110924_Drive_-_Projects_WGC11-2048x499-11.png';
export const LOGO_ICON = 'cropped-Screenshot_20260701_110924_Drive_-_Projects_WGC3.png';
