import type { Locale, RouteId, ServiceId } from '../../content/types.ts';

/** One table drives URLs, hreflang, the language switch, breadcrumbs and the sitemap. */
export const ROUTES: Record<RouteId, { fr: string; en: string; parent?: RouteId }> = {
  home: { fr: '/', en: '/en/' },
  services: { fr: '/services/', en: '/en/services/', parent: 'home' },
  upgrade: { fr: '/services/mise-a-niveau/', en: '/en/services/upgrade/', parent: 'services' },
  alarm: { fr: '/services/systeme-alarme/', en: '/en/services/alarm-systems/', parent: 'services' },
  monitoring: { fr: '/services/surveillance-24-7/', en: '/en/services/24-7-monitoring/', parent: 'services' },
  cameras: { fr: '/services/cameras/', en: '/en/services/cameras/', parent: 'services' },
  smarthome: { fr: '/services/maison-intelligente/', en: '/en/services/smart-home/', parent: 'services' },
  fire: { fr: '/services/incendie/', en: '/en/services/fire-panel/', parent: 'services' },
  access: { fr: '/services/controle-acces/', en: '/en/services/access-control/', parent: 'services' },
  residential: { fr: '/residentiel/', en: '/en/residential/', parent: 'home' },
  commercial: { fr: '/commercial/', en: '/en/commercial/', parent: 'home' },
  design: { fr: '/concevoir/', en: '/en/design-your-system/', parent: 'home' },
  company: { fr: '/entreprise/', en: '/en/company/', parent: 'home' },
  faq: { fr: '/faq/', en: '/en/faq/', parent: 'home' },
  quote: { fr: '/soumission/', en: '/en/quote/', parent: 'home' },
  contact: { fr: '/contact/', en: '/en/contact/', parent: 'home' },
  privacy: { fr: '/confidentialite/', en: '/en/privacy/', parent: 'home' },
  terms: { fr: '/conditions/', en: '/en/terms/', parent: 'home' },
};

export const SERVICE_IDS: ServiceId[] = ['upgrade', 'alarm', 'monitoring', 'cameras', 'smarthome', 'fire', 'access'];

export const ROUTE_IDS = Object.keys(ROUTES) as RouteId[];

export const SITE = 'https://alarmesprointec.ca';

export function href(id: RouteId, locale: Locale, anchor?: string): string {
  return ROUTES[id][locale] + (anchor ? `#${anchor}` : '');
}

export function abs(path: string): string {
  return SITE + path;
}

export function otherLocale(l: Locale): Locale {
  return l === 'fr' ? 'en' : 'fr';
}

export function isService(id: RouteId): id is ServiceId {
  return (SERVICE_IDS as string[]).includes(id);
}

export function trail(id: RouteId): RouteId[] {
  const out: RouteId[] = [];
  let cur: RouteId | undefined = id;
  while (cur) {
    out.unshift(cur);
    cur = ROUTES[cur].parent;
  }
  return out;
}
