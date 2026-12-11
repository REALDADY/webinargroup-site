/**
 * Generates the favicon / app-icon set in /public from the square brand mark.
 * The source logo has a dark roof on a transparent background, so icons are
 * composited onto a warm off-white tile to stay legible in dark browser UIs.
 *
 * Run manually when the logo changes:  node scripts/generate-icons.mjs
 * (Source files in src/assets/original/ are only read, never modified.)
 */
import sharp from 'sharp';
import { writeFile, mkdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const SRC = `${root}src/assets/original/cropped-Screenshot_20260701_110924_Drive_-_Projects_WGC3.png`;
const OUT = `${root}public/`;
const BG = '#f6f4ee';

/** Square icon with padding, on an (optionally rounded) light tile. */
async function icon(size, { padding = 0.14, radius = 0.22 } = {}) {
  const inner = Math.round(size * (1 - padding * 2));
  const mark = await sharp(SRC).resize(inner, inner, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } }).png().toBuffer();
  const r = Math.round(size * radius);
  const tile = Buffer.from(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}"><rect width="${size}" height="${size}" rx="${r}" ry="${r}" fill="${BG}"/></svg>`,
  );
  const offset = Math.round((size - inner) / 2);
  return sharp(tile).composite([{ input: mark, left: offset, top: offset }]).png({ compressionLevel: 9 }).toBuffer();
}

/** Minimal ICO container wrapping PNG images (supported by all modern browsers). */
function toIco(pngs) {
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(pngs.length, 4);
  const entries = [];
  let offset = 6 + 16 * pngs.length;
  for (const { size, buf } of pngs) {
    const e = Buffer.alloc(16);
    e.writeUInt8(size >= 256 ? 0 : size, 0);
    e.writeUInt8(size >= 256 ? 0 : size, 1);
    e.writeUInt8(0, 2);
    e.writeUInt8(0, 3);
    e.writeUInt16LE(1, 4);
    e.writeUInt16LE(32, 6);
    e.writeUInt32LE(buf.length, 8);
    e.writeUInt32LE(offset, 12);
    offset += buf.length;
    entries.push(e);
  }
  return Buffer.concat([header, ...entries, ...pngs.map((p) => p.buf)]);
}

await mkdir(OUT, { recursive: true });
const i16 = await icon(16, { padding: 0.06, radius: 0.18 });
const i32 = await icon(32, { padding: 0.08, radius: 0.2 });
const i48 = await icon(48, { padding: 0.1, radius: 0.2 });
await writeFile(`${OUT}favicon.ico`, toIco([
  { size: 16, buf: i16 },
  { size: 32, buf: i32 },
  { size: 48, buf: i48 },
]));
await writeFile(`${OUT}favicon-32x32.png`, i32);
// Apple applies its own mask, so no rounded corners here.
await writeFile(`${OUT}apple-touch-icon.png`, await icon(180, { padding: 0.12, radius: 0 }));
await writeFile(`${OUT}icon-192.png`, await icon(192));
await writeFile(`${OUT}icon-512.png`, await icon(512));
// Maskable icon: larger safe-zone padding, full-bleed background.
await writeFile(`${OUT}icon-maskable-512.png`, await icon(512, { padding: 0.22, radius: 0 }));
console.log('Icons written to public/');
