import fr from '../../content/fr.ts';
import en from '../../content/en.ts';
import type { Locale, LocaleContent, Meta, RouteId } from '../../content/types.ts';
import { isService } from './routes.ts';

export const CONTENT: Record<Locale, LocaleContent> = { fr, en };

export function content(locale: Locale): LocaleContent {
  return CONTENT[locale];
}

export function metaFor(id: RouteId, locale: Locale): Meta {
  const c = CONTENT[locale];
  if (isService(id)) return c.services[id].meta;
  switch (id) {
    case 'home': return c.home.meta;
    case 'services': return c.servicesIndex.meta;
    case 'faq': return c.faq.meta;
    case 'design': return c.design.meta;
    default: return c[id].meta;
  }
}

export function labelFor(id: RouteId, locale: Locale): string {
  const c = CONTENT[locale];
  if (id === 'home') return c.common.breadcrumbHome;
  if (isService(id)) return c.services[id].name;
  if (id === 'design') return c.design.h1;
  const nav = c.common.nav.find((n) => n.id === id);
  if (nav) return nav.label;
  switch (id) {
    case 'quote': return c.quote.h1;
    case 'contact': return c.contact.h1;
    case 'privacy': return c.privacy.h1;
    case 'terms': return c.terms.h1;
    default: return id;
  }
}
