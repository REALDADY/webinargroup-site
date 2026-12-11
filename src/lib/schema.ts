/** Schema.org JSON-LD builders. All nodes are linked by @id and emitted as one @graph per page. */
import { SITE, CONTACT, SOCIALS, COMPANIES, type Company } from '../data/site';

export type JsonLd = Record<string, unknown>;

export const ORG_ID = `${SITE.url}/#organization`;
export const WEBSITE_ID = `${SITE.url}/#website`;
export const BUSINESS_ID = `${SITE.url}/#localbusiness`;
const subOrgId = (key: string) => `${SITE.url}/#org-${key}`;

const ALL_SOCIALS = [...SOCIALS.contracting, ...SOCIALS.trading, ...SOCIALS.properties].map((s) => s.href);

const postalAddress = {
  '@type': 'PostalAddress',
  streetAddress: CONTACT.address.street,
  addressLocality: CONTACT.address.locality,
  addressRegion: CONTACT.address.region,
  addressCountry: CONTACT.address.country,
};

export function organization(logoUrl: string): JsonLd {
  return {
    '@type': 'Organization',
    '@id': ORG_ID,
    name: SITE.name,
    alternateName: ['Webinar Group', 'WGC'],
    url: `${SITE.url}/`,
    logo: { '@type': 'ImageObject', url: logoUrl, width: 512, height: 512 },
    image: logoUrl,
    email: CONTACT.email,
    telephone: CONTACT.landline.e164,
    address: postalAddress,
    sameAs: ALL_SOCIALS,
    contactPoint: [
      {
        '@type': 'ContactPoint',
        contactType: 'customer service',
        telephone: CONTACT.mobile.e164,
        email: CONTACT.email,
        areaServed: 'AE',
        availableLanguage: ['English'],
      },
      {
        '@type': 'ContactPoint',
        contactType: 'sales',
        telephone: CONTACT.landline.e164,
        areaServed: 'AE',
      },
    ],
    subOrganization: (['contracting', 'trading', 'properties'] as const).map((key) => {
      const c = COMPANIES.find((x) => x.key === key)!;
      return {
        '@type': 'Organization',
        '@id': subOrgId(key),
        name: c.name,
        url: `${SITE.url}${c.href}`,
        sameAs: SOCIALS[key].map((s) => s.href),
        parentOrganization: { '@id': ORG_ID },
      };
    }),
  };
}

export function website(): JsonLd {
  return {
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    url: `${SITE.url}/`,
    name: SITE.name,
    inLanguage: 'en',
    publisher: { '@id': ORG_ID },
  };
}

export function webPage(opts: { url: string; title: string; description: string; image?: string; type?: string }): JsonLd {
  return {
    '@type': opts.type ?? 'WebPage',
    '@id': `${opts.url}#webpage`,
    url: opts.url,
    name: opts.title,
    description: opts.description,
    inLanguage: 'en',
    isPartOf: { '@id': WEBSITE_ID },
    about: { '@id': ORG_ID },
    ...(opts.image ? { primaryImageOfPage: { '@type': 'ImageObject', url: opts.image } } : {}),
  };
}

/** GeneralContractor is a LocalBusiness subtype — used on home and contact. */
export function localBusiness(imageUrl: string): JsonLd {
  return {
    '@type': ['GeneralContractor', 'LocalBusiness'],
    '@id': BUSINESS_ID,
    name: SITE.name,
    url: `${SITE.url}/`,
    image: imageUrl,
    logo: imageUrl,
    telephone: CONTACT.landline.e164,
    email: CONTACT.email,
    address: postalAddress,
    areaServed: [
      { '@type': 'City', name: 'Abu Dhabi' },
      { '@type': 'Country', name: 'United Arab Emirates' },
    ],
    parentOrganization: { '@id': ORG_ID },
    sameAs: ALL_SOCIALS,
  };
}

export function service(opts: {
  company: Company;
  url: string;
  name: string;
  description: string;
  offers: string[];
  image?: string;
}): JsonLd {
  const providerId = opts.company.key === 'fitout' ? ORG_ID : subOrgId(opts.company.key);
  return {
    '@type': 'Service',
    '@id': `${opts.url}#service`,
    name: opts.name,
    serviceType: opts.company.serviceType,
    description: opts.description,
    url: opts.url,
    ...(opts.image ? { image: opts.image } : {}),
    provider: { '@id': providerId },
    areaServed: [
      { '@type': 'City', name: 'Abu Dhabi' },
      { '@type': 'Country', name: 'United Arab Emirates' },
    ],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: opts.name,
      itemListElement: opts.offers.map((name) => ({
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name },
      })),
    },
  };
}

export function breadcrumbs(items: { name: string; url: string }[]): JsonLd {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: item.url,
    })),
  };
}
