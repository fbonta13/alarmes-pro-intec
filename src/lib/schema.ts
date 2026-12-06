// JSON-LD builders. No prices, no AggregateRating, no Review (brief + Google policy on self-serving reviews).
import type { FaqItem, Locale, RouteId, Service } from '../../content/types.ts';
import { abs, href, trail, SITE, SERVICE_IDS } from './routes.ts';
import { facts, factText, plain } from './text.ts';
import { content, labelFor } from './content.ts';

const ORG_ID = `${SITE}/#organization`;
const SITE_ID = `${SITE}/#website`;

function confirmedUrl(key: string): string | undefined {
  const f = facts[key];
  return f && f.confirmed && typeof f.value === 'string' ? f.value : undefined;
}

export function organization(locale: Locale) {
  const c = content(locale);
  const phone = (facts.phone!.value as { e164: string }).e164;
  const geo = facts.geo!;
  const sameAs = ['facebook', 'instagram', 'googleBusinessProfile'].map(confirmedUrl).filter(Boolean);
  return {
    '@type': ['LocalBusiness', 'Organization'],
    '@id': ORG_ID,
    name: factText('name', locale).text,
    legalName: factText('legalName', locale).text,
    url: `${SITE}/`,
    logo: { '@type': 'ImageObject', url: `${SITE}/brand/prointec-logo.png`, width: 600, height: 157 },
    image: `${SITE}/og/fr/home.png`,
    description: plain(c.home.hero.lead, locale),
    telephone: phone,
    email: facts.email!.value as string,
    foundingDate: String(facts.founded!.value),
    address: {
      '@type': 'PostalAddress',
      streetAddress: factText('street', locale).text,
      addressLocality: factText('city', locale).text,
      addressRegion: 'QC',
      postalCode: factText('postalCode', locale).text,
      addressCountry: 'CA',
    },
    ...(geo.confirmed
      ? { geo: { '@type': 'GeoCoordinates', latitude: (geo.value as { lat: number }).lat, longitude: (geo.value as { lng: number }).lng } }
      : {}),
    openingHoursSpecification: {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
      opens: '00:00',
      closes: '23:59',
    },
    areaServed: {
      '@type': 'AdministrativeArea',
      name: locale === 'fr' ? 'Grand Montréal, Québec' : 'Greater Montreal, Quebec',
      containedInPlace: { '@type': 'AdministrativeArea', name: locale === 'fr' ? 'Québec' : 'Quebec' },
    },
    hasCredential: {
      '@type': 'EducationalOccupationalCredential',
      credentialCategory: locale === 'fr' ? 'Licence d’entrepreneur' : 'Contractor licence',
      identifier: facts.rbq!.value as string,
      recognizedBy: { '@type': 'GovernmentOrganization', name: 'Régie du bâtiment du Québec', url: 'https://www.rbq.gouv.qc.ca/' },
    },
    knowsAbout: SERVICE_IDS.map((id) => c.services[id].name),
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: c.servicesIndex.h1,
      itemListElement: SERVICE_IDS.map((id) => ({
        '@type': 'Offer',
        itemOffered: { '@id': `${abs(href(id, locale))}#service` },
      })),
    },
    ...(sameAs.length ? { sameAs } : {}),
  };
}

export function website(locale: Locale) {
  return {
    '@type': 'WebSite',
    '@id': SITE_ID,
    url: `${SITE}/`,
    name: 'Alarmes Pro Intec',
    inLanguage: ['fr-CA', 'en-CA'],
    publisher: { '@id': ORG_ID },
  };
}

export function webPage(id: RouteId, locale: Locale, title: string, description: string) {
  const url = abs(href(id, locale));
  return {
    '@type': id === 'faq' ? ['WebPage', 'FAQPage'] : id === 'contact' ? 'ContactPage' : id === 'company' ? 'AboutPage' : 'WebPage',
    '@id': `${url}#webpage`,
    url,
    name: title,
    description,
    inLanguage: locale === 'fr' ? 'fr-CA' : 'en-CA',
    isPartOf: { '@id': SITE_ID },
    about: { '@id': ORG_ID },
    primaryImageOfPage: { '@type': 'ImageObject', url: `${SITE}/og/${locale}/${id}.png` },
    ...(id !== 'home' ? { breadcrumb: { '@id': `${url}#breadcrumb` } } : {}),
  };
}

export function breadcrumb(id: RouteId, locale: Locale) {
  const url = abs(href(id, locale));
  return {
    '@type': 'BreadcrumbList',
    '@id': `${url}#breadcrumb`,
    itemListElement: trail(id).map((r, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: plain(labelFor(r, locale), locale),
      item: abs(href(r, locale)),
    })),
  };
}

export function service(s: Service, locale: Locale) {
  const url = abs(href(s.id, locale));
  return {
    '@type': 'Service',
    '@id': `${url}#service`,
    name: plain(s.name, locale),
    serviceType: plain(s.name, locale),
    description: plain(s.promise, locale),
    url,
    provider: { '@id': ORG_ID },
    areaServed: { '@type': 'AdministrativeArea', name: locale === 'fr' ? 'Grand Montréal, Québec' : 'Greater Montreal, Quebec' },
    audience: s.audience.map((a) => ({
      '@type': 'Audience',
      audienceType: a === 'residential' ? (locale === 'fr' ? 'Résidentiel' : 'Residential') : (locale === 'fr' ? 'Commercial' : 'Commercial'),
    })),
    termsOfService: abs(href('terms', locale)),
  };
}

/** FAQ as Question entities. On /faq/ it is the FAQPage's mainEntity; elsewhere a standalone FAQPage would duplicate, so we attach to WebPage via hasPart. */
export function faqEntities(items: FaqItem[], locale: Locale) {
  return items.map((it) => ({
    '@type': 'Question',
    name: plain(it.q, locale),
    acceptedAnswer: { '@type': 'Answer', text: it.a.map((p) => plain(p, locale)).join(' ') },
  }));
}

export function graph(nodes: object[]) {
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': nodes }).replace(/</g, '\\u003c');
}
