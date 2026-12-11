/**
 * Project gallery data (migrated from the live site's gallery script).
 * Image filenames refer to files in src/assets/original/.
 */

export type ProjectCategory = 'build' | 'reno' | 'pool';

export const CATEGORIES: { key: ProjectCategory; label: string; short: string }[] = [
  { key: 'build', label: 'Residential Villa Construction', short: 'Villa Construction' },
  { key: 'reno', label: 'Renovation Projects', short: 'Renovation' },
  { key: 'pool', label: 'Pool & Landscape', short: 'Pool & Landscape' },
];

export interface Project {
  slug: string;
  category: ProjectCategory;
  name: string;
  location: string;
  imgs: string[];
}

interface RawProject {
  name: string;
  location: string;
  imgs: string[];
}

const RAW: Record<ProjectCategory, RawProject[]> = {
  build: [
    { name: 'Mr. Abdullah Al Hammadi', location: 'Madinat Al Riyadh, Abu Dhabi', imgs: ['3d-image.jpg', 'real-site-image.jpg'] },
    { name: 'Mr. Abu Yousaf', location: 'Al Falah, Abu Dhabi', imgs: ['3d-image-1.jpg', 'real-site-image-1.jpg'] },
    { name: 'Mr. Bisma Bawa', location: 'Saadiyat Reserve, Abu Dhabi', imgs: ['Mr-Bisma-Dawa-3d-image.jpg', 'Site-Image.jpg'] },
    {
      name: 'Mr. Hamed Al Marzooqi',
      location: 'Al Bahya Old, Abu Dhabi',
      imgs: [
        'Mr-Hamed-Al-Marzooqi.jpeg',
        'WhatsApp-Image-2026-07-05-at-9.56.50-PM.jpeg',
        'WhatsApp-Image-2026-07-05-at-9.56.50-PM-1.jpeg',
        'WhatsApp-Image-2026-07-05-at-9.56.51-PM.jpeg',
        'WhatsApp-Image-2026-07-05-at-9.56.51-PM-1.jpeg',
        'WhatsApp-Image-2026-07-05-at-9.56.51-PM-3.jpeg',
        'WhatsApp-Image-2026-07-05-at-9.56.52-PM.jpeg',
        'WhatsApp-Image-2026-07-05-at-9.56.52-PM-1.jpeg',
        'WhatsApp-Image-2026-07-05-at-9.56.52-PM-4.jpeg',
        'WhatsApp-Image-2026-07-05-at-9.56.53-PM.jpeg',
        'WhatsApp-Image-2026-07-05-at-9.56.53-PM-1.jpeg',
        'WhatsApp-Image-2026-07-05-at-9.56.54-PM.jpeg',
        'WhatsApp-Image-2026-07-05-at-9.56.56-PM-1.jpeg',
        'WhatsApp-Image-2026-07-05-at-9.56.56-PM-3.jpeg',
        'WhatsApp-Image-2026-07-05-at-9.56.57-PM.jpeg',
        'WhatsApp-Image-2026-07-05-at-9.56.57-PM-1.jpeg',
        'WhatsApp-Image-2026-07-05-at-9.56.58-PM.jpeg',
        'WhatsApp-Image-2026-07-05-at-9.56.58-PM-1.jpeg',
        'WhatsApp-Image-2026-07-05-at-9.56.59-PM.jpeg',
        'WhatsApp-Image-2026-07-05-at-9.57.01-PM.jpeg',
        'WhatsApp-Image-2026-07-05-at-9.57.01-PM-1.jpeg',
        'WhatsApp-Image-2026-07-05-at-9.57.02-PM.jpeg',
        'WhatsApp-Image-2026-07-05-at-9.57.02-PM-1.jpeg',
        'WhatsApp-Image-2026-07-05-at-9.57.02-PM-4.jpeg',
        'WhatsApp-Image-2026-07-05-at-9.57.02-PM-5.jpeg',
        'WhatsApp-Image-2026-07-05-at-9.58.03-PM.jpeg',
        'WhatsApp-Image-2026-07-05-at-9.58.03-PM-1.jpeg',
        'WhatsApp-Image-2026-07-05-at-9.58.03-PM-6.jpeg',
        'WhatsApp-Image-2026-07-05-at-9.58.03-PM-7.jpeg',
      ],
    },
    { name: 'Mr. Mahmood Al Haq Al Ansari', location: 'Shakhbout City, Abu Dhabi', imgs: ['real-site-image-2.jpg', '3d-image-2.jpg'] },
    { name: 'Mr. Maktoum Suhail Al Mazrouei', location: 'Zayed City, Abu Dhabi', imgs: ['real-site-image-3.jpg', '3d-image-3.jpg'] },
    { name: 'Mr. Rabea Saleem Faiel Al Jneibi', location: 'Zayed City, Abu Dhabi', imgs: ['3d-image-4.jpg', 'real-site-image-4.jpg'] },
  ],
  reno: [
    {
      name: 'Mr. Abu Tahnoon Al Marzooqi (Farmhouse)',
      location: 'Al Bahya, Abu Dhabi',
      imgs: [
        'WhatsApp-Image-2026-07-05-at-10.09.22-PM-1.jpeg',
        'WhatsApp-Image-2026-07-05-at-10.09.23-PM.jpeg',
        'WhatsApp-Image-2026-07-05-at-10.09.23-PM-1.jpeg',
        'WhatsApp-Image-2026-07-05-at-10.09.23-PM-4.jpeg',
        'WhatsApp-Image-2026-07-05-at-10.09.23-PM-5.jpeg',
        'WhatsApp-Image-2026-07-05-at-10.09.23-PM-6.jpeg',
        'WhatsApp-Image-2026-07-05-at-10.09.23-PM-7.jpeg',
        'WhatsApp-Image-2026-07-05-at-10.09.24-PM.jpeg',
        'WhatsApp-Image-2026-07-05-at-10.09.24-PM-1.jpeg',
        'WhatsApp-Image-2026-07-05-at-10.09.22-PM.jpeg',
      ],
    },
    {
      name: 'MRV Villa 30',
      location: 'Marina Royal Villa, Abu Dhabi',
      imgs: [
        'WhatsApp-Image-2026-07-05-at-10.03.48-PM-1.jpeg',
        'WhatsApp-Image-2026-07-05-at-10.03.48-PM-2.jpeg',
        'WhatsApp-Image-2026-07-05-at-10.03.48-PM-3.jpeg',
        'WhatsApp-Image-2026-07-05-at-10.03.48-PM-4.jpeg',
        'WhatsApp-Image-2026-07-05-at-10.03.48-PM-5.jpeg',
        'WhatsApp-Image-2026-07-05-at-10.03.49-PM.jpeg',
        'WhatsApp-Image-2026-07-05-at-10.03.48-PM.jpeg',
      ],
    },
    {
      name: 'MRV Villa 46',
      location: 'Marina Royal Villa, Abu Dhabi',
      imgs: [
        'WhatsApp-Image-2026-07-05-at-10.04.39-PM-1.jpeg',
        'WhatsApp-Image-2026-07-05-at-10.04.39-PM-2.jpeg',
        'WhatsApp-Image-2026-07-05-at-10.04.40-PM-2.jpeg',
        'WhatsApp-Image-2026-07-05-at-10.04.39-PM.jpeg',
      ],
    },
    { name: 'MRV Villa 47', location: 'Marina Royal Villa, Abu Dhabi', imgs: ['WhatsApp-Image-2026-07-05-at-10.05.13-PM-1.jpeg', 'WhatsApp-Image-2026-07-05-at-10.05.13-PM.jpeg'] },
    {
      name: 'MRV Villa 58',
      location: 'Marina Royal Villa, Abu Dhabi',
      imgs: ['WhatsApp-Image-2026-07-05-at-10.05.43-PM-1.jpeg', 'WhatsApp-Image-2026-07-05-at-10.05.43-PM-2.jpeg', 'WhatsApp-Image-2026-07-05-at-10.05.43-PM.jpeg'],
    },
    { name: 'MRV Villa 63', location: 'Marina Royal Villa, Abu Dhabi', imgs: ['WhatsApp-Image-2026-07-05-at-10.06.09-PM.jpeg'] },
    {
      name: 'MRV Villa 74',
      location: 'Marina Royal Villa, Abu Dhabi',
      imgs: [
        'WhatsApp-Image-2026-07-05-at-10.07.03-PM-1.jpeg',
        'WhatsApp-Image-2026-07-05-at-10.07.03-PM.jpeg',
        'WhatsApp-Image-2026-07-05-at-10.07.35-PM.jpeg',
        'WhatsApp-Image-2026-07-05-at-10.07.35-PM-1.jpeg',
      ],
    },
    {
      name: 'Ms. Fatima Al Marzooqi',
      location: 'Al Bahya, Abu Dhabi',
      imgs: [
        'WhatsApp-Image-2026-07-05-at-10.12.15-PM.jpeg',
        'WhatsApp-Image-2026-07-05-at-10.12.15-PM-1.jpeg',
        'WhatsApp-Image-2026-07-05-at-10.12.15-PM-2.jpeg',
        'WhatsApp-Image-2026-07-05-at-10.12.16-PM.jpeg',
        'WhatsApp-Image-2026-07-05-at-10.12.16-PM-1.jpeg',
        'WhatsApp-Image-2026-07-05-at-10.13.50-PM.jpeg',
        'WhatsApp-Image-2026-07-05-at-10.12.13-PM.jpeg',
        'WhatsApp-Image-2026-07-05-at-10.12.14-PM.jpeg',
      ],
    },
    {
      name: 'Sunset Villa A13',
      location: 'Marina Royal Villa, Abu Dhabi',
      imgs: [
        'WhatsApp-Image-2026-07-05-at-9.59.51-PM.jpeg',
        'WhatsApp-Image-2026-07-05-at-9.59.51-PM-2.jpeg',
        'WhatsApp-Image-2026-07-05-at-9.59.51-PM-4.jpeg',
        'WhatsApp-Image-2026-07-05-at-9.59.50-PM.jpeg',
      ],
    },
    {
      name: 'Sunset Villa B19',
      location: 'Marina Royal Villa, Abu Dhabi',
      imgs: [
        'WhatsApp-Image-2026-07-05-at-10.01.05-PM-1.jpeg',
        'WhatsApp-Image-2026-07-05-at-10.01.05-PM-2.jpeg',
        'WhatsApp-Image-2026-07-05-at-10.01.06-PM.jpeg',
        'WhatsApp-Image-2026-07-05-at-10.01.06-PM-1.jpeg',
        'WhatsApp-Image-2026-07-05-at-10.01.06-PM-4.jpeg',
        'WhatsApp-Image-2026-07-05-at-10.01.06-PM-7.jpeg',
        'WhatsApp-Image-2026-07-05-at-10.01.07-PM-1.jpeg',
        'WhatsApp-Image-2026-07-05-at-10.01.07-PM-6.jpeg',
        'WhatsApp-Image-2026-07-05-at-10.01.07-PM-7.jpeg',
        'WhatsApp-Image-2026-07-05-at-10.01.05-PM.jpeg',
      ],
    },
    {
      name: 'Sunset Villa B32',
      location: 'Marina Royal Villa, Abu Dhabi',
      imgs: [
        'WhatsApp-Image-2026-07-05-at-10.02.17-PM.jpeg',
        'WhatsApp-Image-2026-07-05-at-10.02.17-PM-1.jpeg',
        'WhatsApp-Image-2026-07-05-at-10.02.17-PM-2.jpeg',
        'WhatsApp-Image-2026-07-05-at-10.02.17-PM-3.jpeg',
        'WhatsApp-Image-2026-07-05-at-10.02.16-PM.jpeg',
      ],
    },
    {
      name: 'Sunset Villa B33',
      location: 'Marina Royal Villa, Abu Dhabi',
      imgs: [
        'WhatsApp-Image-2026-07-05-at-10.03.04-PM-1.jpeg',
        'WhatsApp-Image-2026-07-05-at-10.03.04-PM-2.jpeg',
        'WhatsApp-Image-2026-07-05-at-10.03.04-PM-3.jpeg',
        'WhatsApp-Image-2026-07-05-at-10.03.05-PM.jpeg',
        'WhatsApp-Image-2026-07-05-at-10.03.05-PM-1.jpeg',
        'WhatsApp-Image-2026-07-05-at-10.03.04-PM.jpeg',
      ],
    },
  ],
  pool: [
    { name: 'Mr. Abu Tahnoon Al Marzooqi (Farmhouse)', location: 'Al Bahya, Abu Dhabi', imgs: ['Pool.jpeg', 'Pool-1.jpeg'] },
    // 'landscape-1.jpeg' was also part of this project on the live site, but the mirrored file is a
    // truncated progressive JPEG (only a blurry preview decodes). Re-add once a full copy is supplied.
    { name: 'MRV Villa 46', location: 'Marina Royal Villa, Abu Dhabi', imgs: ['pool-2.jpeg', 'landscape.jpeg'] },
    { name: 'MRV Villa 63', location: 'Marina Royal Villa, Abu Dhabi', imgs: ['landscape-2.jpeg', 'pool-3.jpeg'] },
    { name: 'MRV Villa 64', location: 'Marina Royal Villa, Abu Dhabi', imgs: ['landscape-3.jpeg', 'pool-4.jpeg'] },
    {
      name: 'Sunset Villa A13',
      location: 'Marina Royal Villa, Abu Dhabi',
      imgs: ['pool-5.jpeg', 'landscape-1-1.jpeg', 'landscape-2-1.jpeg', 'landscape-3-1.jpeg', 'pool-1-1.jpeg', 'landscape-4.jpeg'],
    },
    {
      name: 'Sunset Villa B19',
      location: 'Marina Royal Villa, Abu Dhabi',
      imgs: ['pool-6.jpeg', 'landscape-1-2.jpeg', 'landscape-2-2.jpeg', 'landscape-3-2.jpeg', 'landscape-4-1.jpeg', 'pool-1-2.jpeg', 'landscape-5.jpeg'],
    },
    { name: 'Sunset Villa B32', location: 'Marina Royal Villa, Abu Dhabi', imgs: ['landscape-6.jpeg', 'pool-7.jpeg'] },
    { name: 'Sunset Villa B33', location: 'Marina Royal Villa, Abu Dhabi', imgs: ['pool-8.jpeg', 'pool-1-3.jpeg', 'landscape-7.jpeg'] },
  ],
};

const slugify = (s: string) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

export const PROJECTS: Project[] = (Object.keys(RAW) as ProjectCategory[]).flatMap((category) =>
  RAW[category].map((p) => ({ ...p, category, slug: `${category}-${slugify(p.name)}` })),
);

export const categoryLabel = (key: ProjectCategory) => CATEGORIES.find((c) => c.key === key)!.label;

/** Descriptive alt text derived from the photo type, project and location. */
export function projectImageAlt(p: Project, file: string, index: number): string {
  const where = `${p.name}, ${p.location}`;
  const n = p.imgs.length > 1 ? ` (photo ${index + 1} of ${p.imgs.length})` : '';
  const f = file.toLowerCase();
  if (p.category === 'pool') {
    if (f.startsWith('landscape')) return `Landscaping and outdoor works at ${where}${n}`;
    return `Swimming pool construction at ${where}${n}`;
  }
  if (p.category === 'reno') return `Villa renovation work at ${where}${n}`;
  if (f.includes('3d') || f === 'mr-hamed-al-marzooqi.jpeg') return `3D design render of the villa for ${where}${n}`;
  if (f.includes('site-image')) return `Villa construction site for ${where}${n}`;
  return `Villa construction progress for ${where}${n}`;
}

/** Cover image used on cards (first image, or an explicit override). */
export const projectCover = (p: Project) => p.imgs[0];

/** Hand-picked projects for the home / contracting "featured" strip. */
export const FEATURED_SLUGS = [
  'pool-sunset-villa-b19',
  'build-mr-hamed-al-marzooqi',
  'reno-sunset-villa-b33',
  'pool-sunset-villa-a13',
  'build-mr-maktoum-suhail-al-mazrouei',
  'reno-mrv-villa-30',
];
export const FEATURED = FEATURED_SLUGS.map((s) => PROJECTS.find((p) => p.slug === s)!).filter(Boolean);

export const TOTAL_PHOTOS = PROJECTS.reduce((sum, p) => sum + p.imgs.length, 0);
