import React, { useEffect, useId, useRef, useState } from 'react';
import type { FormStrings, Locale } from '../../content/types.ts';

declare global {
  interface Window {
    turnstile?: {
      render: (el: HTMLElement, opts: Record<string, unknown>) => string;
      reset: (id?: string) => void;
    };
  }
}

export interface QuoteFormProps {
  locale: Locale;
  t: FormStrings;
  consentHtml: string;
  successHtml: string;
  errorHtml: string;
  services: { id: string; name: string }[];
  brands: { id: string; name: string }[];
  variant: 'short' | 'full';
  presetService?: string;
  sourcePage: string;
  siteKey: string;
  config?: Record<string, unknown> | null;
  presetBrand?: string;
  presetProperty?: string;
  presetNeeds?: string[];
  submitLabel?: string;
}

type Errors = Partial<Record<'service' | 'name' | 'phone' | 'email' | 'postal' | 'contact' | 'consent' | 'captcha', string>>;

const NEEDS = ['intrusion', 'fire_co', 'water', 'cameras', 'smarthome', 'access', 'fire_ulc'] as const;
const POSTAL = /^[ABCEGHJ-NPRSTVXY]\d[ABCEGHJ-NPRSTV-Z] ?\d[ABCEGHJ-NPRSTV-Z]\d$/i;
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

let turnstileLoading: Promise<void> | null = null;
function loadTurnstile(): Promise<void> {
  if (window.turnstile) return Promise.resolve();
  if (!turnstileLoading) {
    turnstileLoading = new Promise((resolve, reject) => {
      const s = document.createElement('script');
      s.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
      s.async = true;
      s.onload = () => resolve();
      s.onerror = () => reject(new Error('turnstile'));
      document.head.appendChild(s);
    });
  }
  return turnstileLoading;
}

export default function QuoteForm(p: QuoteFormProps) {
  const { t, locale } = p;
  const uid = useId().replace(/:/g, '');
  const f = (name: string) => `${uid}-${name}`;
  const formRef = useRef<HTMLFormElement>(null);
  const statusRef = useRef<HTMLDivElement>(null);
  const tsRef = useRef<HTMLDivElement>(null);
  const widgetId = useRef<string | null>(null);
  const [, setTokenState] = useState('');
  const tokenRef = useRef('');
  const setToken = (v: string) => { tokenRef.current = v; setTokenState(v); };
  const [service, setService] = useState(p.presetService ?? '');
  const [property, setProperty] = useState(p.presetProperty ?? '');
  const [needs, setNeeds] = useState<string[]>(p.presetNeeds ?? []);
  const [brand, setBrand] = useState(p.presetBrand ?? '');
  const [errors, setErrors] = useState<Errors>({});
  const [state, setState] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');

  // Pre-fill from the URL (?service=upgrade&marque=dsc&type=house).
  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const s = q.get('service');
    if (s && p.services.some((x) => x.id === s)) setService(s);
    const b = q.get('marque') ?? q.get('brand');
    if (b && (p.brands.some((x) => x.id === b) || b === 'none' || b === 'unknown')) setBrand(b);
    const ty = q.get('type');
    if (ty && ['house', 'condo', 'business'].includes(ty)) setProperty(ty);
  }, []);

  useEffect(() => { if (p.presetService) setService(p.presetService); }, [p.presetService]);
  useEffect(() => { if (p.presetBrand !== undefined) setBrand(p.presetBrand); }, [p.presetBrand]);
  useEffect(() => { if (p.presetProperty !== undefined) setProperty(p.presetProperty); }, [p.presetProperty]);
  useEffect(() => { if (p.presetNeeds) setNeeds(p.presetNeeds); }, [p.presetNeeds?.join(',')]);

  function ensureTurnstile() {
    if (widgetId.current || !tsRef.current) return;
    loadTurnstile()
      .then(() => {
        if (!window.turnstile || !tsRef.current || widgetId.current) return;
        widgetId.current = window.turnstile.render(tsRef.current, {
          sitekey: p.siteKey,
          appearance: 'interaction-only',
          language: locale === 'fr' ? 'fr' : 'en',
          callback: (tok: string) => setToken(tok),
          'expired-callback': () => setToken(''),
          'error-callback': () => setToken(''),
        });
      })
      .catch(() => setErrors((e) => ({ ...e, captcha: t.errors.captcha })));
  }

  function validate(fd: FormData): Errors {
    const e: Errors = {};
    const name = String(fd.get('name') ?? '').trim();
    const phone = String(fd.get('phone') ?? '').replace(/\D/g, '');
    const email = String(fd.get('email') ?? '').trim();
    const postal = String(fd.get('postal_code') ?? '').trim();
    if (p.variant === 'full' && !service) e.service = t.errors.required;
    if (!name) e.name = t.errors.required;
    if (!phone && !email) e.contact = t.errors.contact;
    if (phone && !(phone.length === 10 || (phone.length === 11 && phone.startsWith('1')))) e.phone = t.errors.phone;
    if (email && !EMAIL.test(email)) e.email = t.errors.email;
    if (!postal) e.postal = t.errors.required;
    else if (!POSTAL.test(postal)) e.postal = t.errors.postal;
    if (!fd.get('consent')) e.consent = t.errors.consent;
    return e;
  }

  async function onSubmit(ev: React.SyntheticEvent<HTMLFormElement>) {
    ev.preventDefault();
    const form = ev.currentTarget;
    const fd = new FormData(form);
    const e = validate(fd);
    setErrors(e);
    if (Object.keys(e).length) {
      const order = ['service', 'name', 'phone', 'email', 'contact', 'postal', 'consent'];
      const first = order.find((k) => k in e);
      const el = first ? form.querySelector<HTMLElement>(`[data-field="${first}"]`) : null;
      el?.focus();
      return;
    }
    setState('sending');
    if (!tokenRef.current) {
      ensureTurnstile();
      const start = Date.now();
      while (!tokenRef.current && Date.now() - start < 8000) await new Promise((r) => setTimeout(r, 200));
      if (!tokenRef.current) {
        setState('idle');
        setErrors({ captcha: t.errors.captcha });
        return;
      }
    }
    try {
      const res = await fetch('/api/quote', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          locale,
          service: service || null,
          property_type: property || null,
          needs,
          existing_panel_brand: brand || null,
          postal_code: String(fd.get('postal_code') ?? '').trim().toUpperCase(),
          name: String(fd.get('name') ?? '').trim(),
          phone: String(fd.get('phone') ?? '').trim() || null,
          email: String(fd.get('email') ?? '').trim() || null,
          message: String(fd.get('message') ?? '').trim() || null,
          config: p.config ?? null,
          source_page: p.sourcePage,
          consent: true,
          website: String(fd.get('website') ?? ''),
          token: tokenRef.current,
        }),
      });
      if (!res.ok) throw new Error(String(res.status));
      setState('sent');
    } catch {
      setState('error');
      setToken('');
      if (widgetId.current) window.turnstile?.reset(widgetId.current);
    }
    requestAnimationFrame(() => statusRef.current?.focus());
  }

  const err = (k: keyof Errors) =>
    errors[k] ? <p className="err" id={f(`${k}-err`)}>{errors[k]}</p> : null;
  const described = (...ids: (string | false | undefined)[]) => ids.filter(Boolean).join(' ') || undefined;

  if (state === 'sent') {
    return (
      <div className="status" role="status" tabIndex={-1} ref={statusRef}>
        <h3>{t.successTitle}</h3>
        <p dangerouslySetInnerHTML={{ __html: p.successHtml }} />
      </div>
    );
  }

  return (
    <form ref={formRef} className="form" noValidate onSubmit={onSubmit} onFocusCapture={ensureTurnstile} aria-busy={state === 'sending'}>
      {state === 'error' && (
        <div className="status error" role="alert" tabIndex={-1} ref={statusRef}>
          <h3>{t.errorTitle}</h3>
          <p dangerouslySetInnerHTML={{ __html: p.errorHtml }} />
        </div>
      )}

      {p.variant === 'full' && (
        <div className="field">
          <label htmlFor={f('service')}>{t.service}</label>
          <select
            id={f('service')} className="select" data-field="service" value={service}
            onChange={(e) => setService(e.target.value)}
            aria-invalid={!!errors.service} aria-describedby={described(errors.service && f('service-err'))}
          >
            <option value="">{t.servicePlaceholder}</option>
            {p.services.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
            <option value="unsure">{t.serviceOther}</option>
          </select>
          {err('service')}
        </div>
      )}

      {p.variant === 'full' && (
        <fieldset className="field">
          <legend>{t.propertyType} <span className="hint">({t.optional})</span></legend>
          <div className="choices">
            {(['house', 'condo', 'business'] as const).map((k) => (
              <label className="choice" key={k}>
                <input type="radio" name="property_type" value={k} checked={property === k} onChange={() => setProperty(k)} />
                {t.propertyTypes[k]}
              </label>
            ))}
          </div>
        </fieldset>
      )}

      {p.variant === 'full' && (
        <fieldset className="field">
          <legend>{t.needs} <span className="hint">({t.optional})</span></legend>
          <div className="choices">
            {NEEDS.filter((k) => property === 'business' || (k !== 'access' && k !== 'fire_ulc')).map((k) => (
              <label className="choice" key={k}>
                <input
                  type="checkbox" name="needs" value={k} checked={needs.includes(k)}
                  onChange={(e) => setNeeds((cur) => (e.target.checked ? [...cur, k] : cur.filter((x) => x !== k)))}
                />
                {t.needsOptions[k]}
              </label>
            ))}
          </div>
        </fieldset>
      )}

      {(p.variant === 'full' || service === 'upgrade') && (
        <div className="field">
          <label htmlFor={f('brand')}>{t.brand} <span className="hint">({t.optional})</span></label>
          <select id={f('brand')} className="select" value={brand} onChange={(e) => setBrand(e.target.value)}>
            <option value="">{locale === 'fr' ? 'Choisissez' : 'Choose'}</option>
            {p.brands.map((b) => <option key={b.id} value={b.id}>{b.name}</option>)}
            <option value="unknown">{t.brandUnknown}</option>
            <option value="none">{t.brandNone}</option>
          </select>
        </div>
      )}

      <div className="field">
        <label htmlFor={f('name')}>{t.name}</label>
        <input id={f('name')} className="input" name="name" autoComplete="name" data-field="name" required
          aria-invalid={!!errors.name} aria-describedby={described(errors.name && f('name-err'))} />
        {err('name')}
      </div>

      <p className="hint" id={f('contact-hint')}>{t.contactHint}</p>
      <div className="field">
        <label htmlFor={f('phone')}>{t.phone}</label>
        <input id={f('phone')} className="input" name="phone" type="tel" inputMode="tel" autoComplete="tel" data-field="phone"
          aria-invalid={!!(errors.phone || errors.contact)}
          aria-describedby={described(f('contact-hint'), errors.phone && f('phone-err'), errors.contact && f('contact-err'))} />
        {err('phone')}
      </div>
      <div className="field">
        <label htmlFor={f('email')}>{t.email}</label>
        <input id={f('email')} className="input" name="email" type="email" autoComplete="email" data-field="email"
          aria-invalid={!!(errors.email || errors.contact)}
          aria-describedby={described(f('contact-hint'), errors.email && f('email-err'), errors.contact && f('contact-err'))} />
        {err('email')}
        {err('contact')}
      </div>

      <div className="field">
        <label htmlFor={f('postal')}>{t.postal}</label>
        <input id={f('postal')} className="input" name="postal_code" autoComplete="postal-code" data-field="postal" autoCapitalize="characters" spellCheck={false}
          onBlur={(e) => { const v = e.currentTarget.value.toUpperCase().replace(/\s+/g, ''); e.currentTarget.value = v.length === 6 ? `${v.slice(0, 3)} ${v.slice(3)}` : v; }}
          style={{ maxWidth: '12rem', textTransform: 'uppercase' }}
          aria-invalid={!!errors.postal} aria-describedby={described(f('postal-hint'), errors.postal && f('postal-err'))} />
        <p className="hint" id={f('postal-hint')}>{t.postalHint}</p>
        {err('postal')}
      </div>

      <div className="field">
        <label htmlFor={f('message')}>{t.message} <span className="hint">({t.optional})</span></label>
        <textarea id={f('message')} className="textarea" name="message" maxLength={4000} aria-describedby={f('message-hint')} />
        <p className="hint" id={f('message-hint')}>{t.messageHint}</p>
      </div>

      <div className="hp" aria-hidden="true">
        <label htmlFor={f('website')}>Website</label>
        <input id={f('website')} name="website" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="field">
        <label className="check">
          <input type="checkbox" name="consent" value="yes" data-field="consent" required
            aria-invalid={!!errors.consent} aria-describedby={described(errors.consent && f('consent-err'))} />
          <span dangerouslySetInnerHTML={{ __html: p.consentHtml }} />
        </label>
        {err('consent')}
      </div>

      <div ref={tsRef} role="group" aria-label={t.captchaLabel} />
      {err('captcha')}

      <div>
        <button type="submit" className="btn btn-primary" disabled={state === 'sending'}>
          {state === 'sending' ? t.sending : p.submitLabel ?? t.submit}
        </button>
      </div>
    </form>
  );
}
