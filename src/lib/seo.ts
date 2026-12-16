import { SITE_URL, business, hours } from '../data/site';

export const abs = (path: string) => new URL(path, SITE_URL).href;

export type Crumb = { name: string; path: string };

const AGENCY_ID = `${SITE_URL}/#agencia`;
const WEBSITE_ID = `${SITE_URL}/#web`;

const dayNames = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const hhmm = (m: number) => `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`;

/** Agencia (RealEstateAgent es subtipo de LocalBusiness). Sin aggregateRating: Google no admite reseñas propias. */
export const agencyNode = () => ({
  '@type': 'RealEstateAgent',
  '@id': AGENCY_ID,
  name: business.name,
  alternateName: business.shortName,
  legalName: business.legalName,
  taxID: business.cif,
  url: `${SITE_URL}/`,
  logo: abs('/marca/logo-mugaire.png'),
  image: abs('/og/mugaire-fachada.jpg'),
  telephone: business.phoneE164,
  email: business.email,
  address: {
    '@type': 'PostalAddress',
    streetAddress: business.street,
    postalCode: business.postalCode,
    addressLocality: business.locality,
    addressRegion: business.region,
    addressCountry: business.country,
  },
  geo: { '@type': 'GeoCoordinates', latitude: business.geo.lat, longitude: business.geo.lng },
  hasMap: business.googleMaps,
  openingHoursSpecification: [1, 2, 3, 4, 5].map((d) => ({
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: dayNames[d],
    opens: hhmm(hours.find((h) => h.day === d)!.open),
    closes: hhmm(hours.find((h) => h.day === d)!.close),
  })).concat(
    [1, 2, 3, 4, 5].map((d) => ({
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: dayNames[d],
      opens: hhmm(hours.filter((h) => h.day === d)[1].open),
      closes: hhmm(hours.filter((h) => h.day === d)[1].close),
    })),
  ),
  areaServed: business.areas.map((name) => ({ '@type': 'City', name })),
  knowsLanguage: ['es', 'eu'],
  sameAs: [business.instagram, business.idealista],
});

export const websiteNode = () => ({
  '@type': 'WebSite',
  '@id': WEBSITE_ID,
  url: `${SITE_URL}/`,
  name: business.shortName,
  inLanguage: 'es-ES',
  publisher: { '@id': AGENCY_ID },
});

export const webPageNode = (o: {
  path: string;
  name: string;
  description: string;
  type?: string;
  image?: string;
  hasBreadcrumb?: boolean;
}) => ({
  '@type': o.type ?? 'WebPage',
  '@id': `${abs(o.path)}#pagina`,
  url: abs(o.path),
  name: o.name,
  description: o.description,
  inLanguage: 'es-ES',
  isPartOf: { '@id': WEBSITE_ID },
  about: { '@id': AGENCY_ID },
  ...(o.image ? { primaryImageOfPage: { '@type': 'ImageObject', url: abs(o.image) } } : {}),
  ...(o.hasBreadcrumb ? { breadcrumb: { '@id': `${abs(o.path)}#migas` } } : {}),
});

export const breadcrumbNode = (path: string, crumbs: Crumb[]) => ({
  '@type': 'BreadcrumbList',
  '@id': `${abs(path)}#migas`,
  itemListElement: crumbs.map((c, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: c.name,
    item: abs(c.path),
  })),
});

export const serviceNode = (o: { path: string; name: string; serviceType: string; description: string }) => ({
  '@type': 'Service',
  '@id': `${abs(o.path)}#servicio`,
  name: o.name,
  serviceType: o.serviceType,
  description: o.description,
  url: abs(o.path),
  provider: { '@id': AGENCY_ID },
  areaServed: business.areas.map((name) => ({ '@type': 'City', name })),
});

export const faqNode = (path: string, faq: { q: string; a: string }[]) => ({
  '@type': 'FAQPage',
  '@id': `${abs(path)}#preguntas`,
  mainEntity: faq.map((f) => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: f.a },
  })),
});

export const articleNode = (o: {
  path: string;
  title: string;
  description: string;
  published: Date;
  updated: Date;
  image: string;
}) => ({
  '@type': 'Article',
  '@id': `${abs(o.path)}#articulo`,
  headline: o.title,
  description: o.description,
  datePublished: o.published.toISOString().slice(0, 10),
  dateModified: o.updated.toISOString().slice(0, 10),
  inLanguage: 'es-ES',
  image: abs(o.image),
  author: { '@id': AGENCY_ID },
  publisher: { '@id': AGENCY_ID },
  mainEntityOfPage: { '@id': `${abs(o.path)}#pagina` },
});

export const listingNode = (o: {
  path: string;
  name: string;
  description: string;
  image: string;
  price: number;
  locality: string;
  m2: number;
  rooms: number;
  baths: number;
  year?: number;
  datePosted?: string;
}) => ({
  '@type': 'RealEstateListing',
  '@id': `${abs(o.path)}#anuncio`,
  name: o.name,
  description: o.description,
  url: abs(o.path),
  image: abs(o.image),
  ...(o.datePosted ? { datePosted: o.datePosted } : {}),
  offers: {
    '@type': 'Offer',
    price: o.price,
    priceCurrency: 'EUR',
    availability: 'https://schema.org/InStock',
    businessFunction: 'http://purl.org/goodrelations/v1#Sell',
    seller: { '@id': AGENCY_ID },
  },
  about: {
    '@type': 'Apartment',
    name: o.name,
    numberOfBedrooms: o.rooms,
    numberOfBathroomsTotal: o.baths,
    floorSize: { '@type': 'QuantitativeValue', value: o.m2, unitCode: 'MTK' },
    ...(o.year ? { yearBuilt: o.year } : {}),
    address: { '@type': 'PostalAddress', addressLocality: o.locality, addressRegion: business.region, addressCountry: 'ES' },
  },
});
