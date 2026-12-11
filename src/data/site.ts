/** Central business facts. Edit here and every page, footer and JSON-LD block updates. */

export const SITE = {
  name: 'Webinar Group of Companies',
  shortName: 'Webinar Group',
  url: 'https://webinargroup.ae',
  themeColor: '#16220f',
  locale: 'en_AE',
} as const;

export const CONTACT = {
  landline: { display: '02 564 0929', href: 'tel:+97125640929', e164: '+971-2-564-0929' },
  mobile: { display: '+971 52 688 6852', href: 'tel:+971526886852', e164: '+971-52-688-6852' },
  whatsapp: { number: '971526886852', href: 'https://wa.me/971526886852' },
  email: 'info@webinargroup.ae',
  address: {
    street: 'Office 2, Mussafah 11',
    locality: 'Abu Dhabi',
    region: 'Abu Dhabi',
    country: 'AE',
    countryName: 'UAE',
    full: 'Office 2, Mussafah 11, Abu Dhabi, UAE',
  },
  directionsHref:
    'https://www.google.com/maps/search/?api=1&query=' +
    encodeURIComponent('Office 2, Mussafah 11, Abu Dhabi, UAE'),
} as const;

export type SocialNetwork = 'instagram' | 'facebook' | 'tiktok';
export interface SocialLink {
  network: SocialNetwork;
  label: string;
  href: string;
}

/** Social profiles per company, as published on the live site (tracking params removed). */
export const SOCIALS: Record<'contracting' | 'trading' | 'properties', SocialLink[]> = {
  contracting: [
    { network: 'instagram', label: 'Instagram', href: 'https://www.instagram.com/webinar_general_contracting/' },
    { network: 'facebook', label: 'Facebook', href: 'https://www.facebook.com/share/18W7iJVrLQ/' },
    { network: 'tiktok', label: 'TikTok', href: 'https://www.tiktok.com/@webinar.general.contract' },
  ],
  trading: [
    { network: 'instagram', label: 'Instagram', href: 'https://www.instagram.com/webinar_general_trading/' },
    { network: 'facebook', label: 'Facebook', href: 'https://www.facebook.com/share/1BchByjJ9T/' },
    { network: 'tiktok', label: 'TikTok', href: 'https://www.tiktok.com/@webinar_general_trading' },
  ],
  properties: [
    { network: 'instagram', label: 'Instagram', href: 'https://www.instagram.com/webinar_properties/' },
    { network: 'facebook', label: 'Facebook', href: 'https://www.facebook.com/share/1BRNoYWCem/' },
    { network: 'tiktok', label: 'TikTok', href: 'https://www.tiktok.com/@webinar.propertie' },
  ],
};

export interface Company {
  key: 'contracting' | 'trading' | 'properties' | 'fitout';
  name: string;
  short: string;
  href: string;
  eyebrow: string;
  summary: string;
  serviceType: string;
  comingSoon?: boolean;
}

export const COMPANIES: Company[] = [
  {
    key: 'contracting',
    name: 'Webinar General Contracting',
    short: 'General Contracting',
    href: '/general-contracting/',
    eyebrow: 'Build · Renovate · Maintain',
    summary:
      'Villa construction, renovation, swimming pools, landscaping and annual maintenance — delivered by an Abu Dhabi Municipality registered contractor.',
    serviceType: 'General contracting and villa construction',
  },
  {
    key: 'trading',
    name: 'Webinar General Trading',
    short: 'General Trading',
    href: '/trading/',
    eyebrow: 'Design · Supply · Install',
    summary:
      'Porcelain tiles, natural marble and granite, adhesives, grout and sanitaryware — supplied and professionally installed with a 3-year warranty.',
    serviceType: 'Building and finishing materials supply and installation',
  },
  {
    key: 'properties',
    name: 'Webinar Properties',
    short: 'Real Estate',
    href: '/real-estate-and-property-management/',
    eyebrow: 'Buy · Sell · Manage · Rent',
    summary:
      'Brokerage, property management, leasing, yearly maintenance and well-maintained rental properties for owners, tenants and investors.',
    serviceType: 'Real estate brokerage and property management',
  },
  {
    key: 'fitout',
    name: 'Interior & Commercial Fit-Out',
    short: 'Fit-Out',
    href: '/interior-fit-out/',
    eyebrow: 'Retail · Office · Hospitality',
    summary:
      'Turnkey interior fit-out for retail, office and hospitality spaces — from design intent to final handover.',
    serviceType: 'Interior and commercial fit-out',
    comingSoon: true,
  },
];

export const NAV = {
  primary: [
    { label: 'Home', href: '/' },
    { label: 'About Us', href: '/about-us/' },
  ],
  services: COMPANIES.map((c) => ({ label: c.short, href: c.href, note: c.comingSoon ? 'New' : undefined })),
  secondary: [
    { label: 'Projects', href: '/projects/' },
    { label: 'Contact Us', href: '/contact-us/' },
  ],
};

/** The four group-level stats we are allowed to publish. */
export const GROUP_STATS = [
  { value: 5, suffix: '+', label: 'Years in the UAE market' },
  { value: 130, suffix: '+', label: 'Projects completed' },
  { value: 3, suffix: '-year', label: 'Installation warranty' },
  { value: 7, suffix: '', label: 'Premium product categories' },
];
