// Post-build step for the GitHub Pages preview ONLY (not used for the real webinargroup.ae deploy).
// Pages serves this repo under /<repo>/, so root-relative paths in dist/ are prefixed with
// PAGES_BASE, and the preview is marked noindex so it never competes with webinargroup.ae in search.
// Canonicals and JSON-LD keep pointing at https://webinargroup.ae on purpose.
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { join, extname, basename } from 'node:path';

const BASE = (process.env.PAGES_BASE || '').replace(/\/$/, '');
if (!BASE.startsWith('/')) throw new Error('Set PAGES_BASE, e.g. /webinargroup-site');
const DIST = new URL('../dist/', import.meta.url).pathname;
const B = BASE.slice(1).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

async function* walk(dir) {
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) yield* walk(p);
    else yield p;
  }
}

// A root-relative path "/x": not "//x" (protocol-relative) and not already prefixed.
const ROOT = `/(?!/)(?!${B}/)`;
const attr = new RegExp(`(\\s(?:href|src|action|poster|data-[a-z-]+)=["'])${ROOT}`, 'g');
const srcset = new RegExp(`(\\s(?:srcset|imagesrcset)=)(["'])([^"']*)\\2`, 'g');
const astroAny = new RegExp(`(["'\\s(,=])/_astro/`, 'g');
const cssUrl = new RegExp(`url\\((["']?)${ROOT}`, 'g');

let files = 0;
for await (const file of walk(DIST)) {
  const ext = extname(file);
  let s = await readFile(file, 'utf8').catch(() => null);
  if (s === null || !['.html', '.css', '.webmanifest', '.js', '.txt'].includes(ext)) continue;
  const before = s;
  if (ext === '.html') {
    s = s.replace(attr, `$1${BASE}/`);
    s = s.replace(srcset, (_m, a, q, v) =>
      a + q + v.replace(new RegExp(`(^|,\\s*)${ROOT}`, 'g'), `$1${BASE}/`) + q);
    s = s.replace(astroAny, `$1${BASE}/_astro/`);
    s = s.replace(cssUrl, `url($1${BASE}/`);
    s = s.replace(new RegExp(`(content="\\d+;\\s*url=)${ROOT}`, 'g'), `$1${BASE}/`);
    s = s.replace(/<meta name="robots" content="[^"]*"\s*\/?>/, '<meta name="robots" content="noindex, nofollow">');
  } else if (ext === '.css') {
    s = s.replace(cssUrl, `url($1${BASE}/`);
  } else if (ext === '.webmanifest') {
    s = s.replace(/"\/(?!\/)/g, `"${BASE}/`);
  } else if (ext === '.js') {
    s = s.replace(astroAny, `$1${BASE}/_astro/`);
  } else if (basename(file) === 'robots.txt') {
    s = 'User-agent: *\nDisallow: /\n';
  }
  if (s !== before) {
    await writeFile(file, s);
    files++;
  }
}
console.log(`gh-pages-rebase: rewrote ${files} files under base ${BASE}`);
