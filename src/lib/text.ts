import factsJson from '../../content/facts.json';
import type { Locale, RouteId } from '../../content/types.ts';
import { href, ROUTES } from './routes.ts';

type FactEntry = { value: unknown; confirmed: boolean; todo?: Record<Locale, string> };
export const facts = factsJson as unknown as Record<string, FactEntry>;

const NNBSP = ' ';
const NBSP = ' ';

/** French micro-typography (OQLF): narrow no-break space before ; ! ? and :, inside guillemets. */
export function typo(s: string, locale: Locale): string {
  if (locale !== 'fr') return s;
  return s
    .replace(/ ([;!?:])(?=\s|$|[»)<.,])/g, `${NNBSP}$1`)
    .replace(/« /g, `«${NNBSP}`)
    .replace(/ »/g, `${NNBSP}»`)
    .replace(/(\d) (h|j)\//g, `$1${NBSP}$2/`)
    .replace(/(\d) (\d{3})\b/g, `$1${NNBSP}$2`)
    .replace(/(\d) (%|\$|°|ans|mois|Mpx|MP)\b/g, `$1${NBSP}$2`);
}

export function num(n: number, locale: Locale): string {
  return locale === 'fr'
    ? n.toLocaleString('fr-CA').replace(/\s/g, NNBSP)
    : n.toLocaleString('en-CA');
}

function loc<T>(v: unknown, locale: Locale): T {
  if (v && typeof v === 'object' && locale in (v as object)) return (v as Record<Locale, T>)[locale];
  return v as T;
}

export interface FactOut {
  text: string;
  confirmed: boolean;
}

export function factText(key: string, locale: Locale): FactOut {
  const f = facts[key];
  if (!f) throw new Error(`Unknown fact: ${key}`);
  const todo = (t: string) => ({ text: t, confirmed: false });
  switch (key) {
    case 'phone':
      return { text: loc<string>(f.value, locale), confirmed: f.confirmed };
    case 'resClients':
    case 'residentialClients':
    case 'commercialClients':
    case 'comClients':
      return { text: num(f.value as number, locale), confirmed: f.confirmed };
    default: {
      if (!f.confirmed && (f.value === null || Array.isArray(f.value)))
        return todo(f.todo?.[locale] ?? key);
      const v = loc<unknown>(f.value, locale);
      return { text: typeof v === 'number' ? String(v) : String(v), confirmed: f.confirmed };
    }
  }
}

const TOKEN_TO_FACT: Record<string, string> = {
  phone: 'phone',
  email: 'email',
  rbq: 'rbq',
  founded: 'founded',
  resClients: 'residentialClients',
  comClients: 'commercialClients',
  experience: 'experienceYears',
  warranty: 'warrantyYears',
  hours: 'hours',
  area: 'serviceArea',
  iq4: 'iq4Model',
  partner: 'monitoringPartner',
  officer: 'privacyOfficer',
  retention: 'retention',
  legal: 'legalName',
};

function esc(s: string): string {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

export function todoMarker(text: string, locale: Locale): string {
  const label = locale === 'fr' ? 'À confirmer' : 'To confirm';
  return `<span class="todo" data-todo>${esc(typo(`${label} : ${text}`, locale))}</span>`;
}

export function addressLine(locale: Locale): string {
  const s = factText('street', locale).text;
  const c = factText('city', locale).text;
  const r = factText('region', locale).text;
  const p = factText('postalCode', locale).text;
  return locale === 'fr' ? `${s}, ${c} (${r}) ${p}` : `${s}, ${c}, ${r} ${p}`;
}

/** Renders a content string to safe HTML: facts, internal links, typography. */
export function rich(src: string, locale: Locale): string {
  let s = esc(typo(src, locale));
  s = s.replace(/\{(\w+)\}/g, (_m, token: string) => {
    if (token === 'address') return esc(typo(addressLine(locale), locale));
    if (token === 'phoneLink') {
      const p = facts.phone!.value as Record<string, string>;
      return `<a href="tel:${p.e164}" class="nowrap">${esc(p[locale] ?? '')}</a>`;
    }
    if (token === 'emailLink') {
      const e = facts.email!.value as string;
      return `<a href="mailto:${e}">${e}</a>`;
    }
    const key = TOKEN_TO_FACT[token];
    if (!key) throw new Error(`Unknown token {${token}}`);
    const f = factText(key, locale);
    return f.confirmed ? esc(typo(f.text, locale)) : todoMarker(f.text, locale);
  });
  s = s.replace(/\[([^\]]+)\]\(@(\w+)(?:#([\w-]+))?\)/g, (_m, label: string, id: string, anchor?: string) => {
    if (!(id in ROUTES)) throw new Error(`Unknown route @${id}`);
    return `<a href="${href(id as RouteId, locale, anchor)}">${label}</a>`;
  });
  return s;
}

/** Plain text (titles, meta, attributes): typography only, link markup stripped. */
export function plain(src: string, locale: Locale): string {
  return typo(src, locale)
    .replace(/\[([^\]]+)\]\(@[\w#-]+\)/g, '$1')
    .replace(/\{(\w+)\}/g, (_m, token: string) => {
      if (token === 'address') return addressLine(locale);
      if (token === 'phoneLink') return factText('phone', locale).text;
      if (token === 'emailLink') return factText('email', locale).text;
      const key = TOKEN_TO_FACT[token];
      return key ? factText(key, locale).text : '';
    });
}

export function hasTodo(): boolean {
  return Object.entries(facts).some(([k, f]) => !k.startsWith('_') && !f.confirmed);
}

/** Applies French typography to every string in an object (for props passed to islands). */
export function deepTypo<T>(v: T, locale: Locale): T {
  if (typeof v === 'string') return typo(v, locale) as T;
  if (Array.isArray(v)) return v.map((x) => deepTypo(x, locale)) as T;
  if (v && typeof v === 'object') {
    return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, deepTypo(x, locale)])) as T;
  }
  return v;
}
