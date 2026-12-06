import type { Locale } from '../../content/types.ts';
import { content } from './content.ts';
import { deepTypo, rich } from './text.ts';
import { SERVICE_IDS } from './routes.ts';
import type { QuoteFormProps } from '../islands/QuoteForm.tsx';

/** Cloudflare's public "always passes" test key is used only when no real key is configured (preview builds). */
export const TURNSTILE_SITE_KEY = import.meta.env.PUBLIC_TURNSTILE_SITE_KEY || '1x00000000000000000000AA';

export function formProps(locale: Locale, sourcePage: string): Omit<QuoteFormProps, 'variant'> {
  const c = content(locale);
  return {
    locale,
    t: deepTypo(c.common.form, locale),
    consentHtml: rich(c.common.form.consent, locale),
    successHtml: rich(c.common.form.successText, locale),
    errorHtml: rich(c.common.form.errorText, locale),
    services: SERVICE_IDS.map((id) => ({ id, name: deepTypo(c.services[id].name, locale) })),
    brands: c.brands.map((b) => ({ id: b.id, name: b.name })),
    sourcePage,
    siteKey: TURNSTILE_SITE_KEY,
  };
}
