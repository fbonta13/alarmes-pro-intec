import type { APIRoute } from 'astro';

export const prerender = false;

const SERVICES = new Set(['upgrade', 'alarm', 'monitoring', 'cameras', 'smarthome', 'fire', 'access', 'unsure']);
const NEEDS = new Set(['intrusion', 'fire_co', 'water', 'cameras', 'smarthome', 'access', 'fire_ulc']);
const BRANDS = new Set(['dsc', 'honeywell', 'paradox', 'interlogix', 'dmp', 'napco', 'unknown', 'none']);
const PROPERTY = new Set(['house', 'condo', 'business']);
const POSTAL = /^[ABCEGHJ-NPRSTVXY]\d[ABCEGHJ-NPRSTV-Z] ?\d[ABCEGHJ-NPRSTV-Z]\d$/i;
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const json = (status: number, body: object) =>
  new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json', 'cache-control': 'no-store' } });

const str = (v: unknown, max: number) => (typeof v === 'string' && v.trim() ? v.trim().slice(0, max) : null);

export const POST: APIRoute = async ({ request, clientAddress }) => {
  let b: Record<string, unknown>;
  try {
    b = await request.json();
  } catch {
    return json(400, { error: 'bad_json' });
  }

  // Honeypot: pretend success, store nothing.
  if (typeof b.website === 'string' && b.website.length > 0) return json(200, { ok: true });

  const isProd = process.env.VERCEL_ENV === 'production';
  const secret = process.env.TURNSTILE_SECRET_KEY || (isProd ? '' : '1x0000000000000000000000000000000AA');
  if (!secret) return json(503, { error: 'captcha_not_configured' });
  const token = str(b.token, 2048);
  if (!token) return json(400, { error: 'captcha' });
  const verify = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
    method: 'POST',
    body: new URLSearchParams({ secret, response: token, remoteip: clientAddress ?? '' }),
  }).then((r) => r.json() as Promise<{ success: boolean }>).catch(() => ({ success: false }));
  if (!verify.success) return json(400, { error: 'captcha' });

  const locale = b.locale === 'en' ? 'en' : 'fr';
  const name = str(b.name, 200);
  const phone = str(b.phone, 40);
  const email = str(b.email, 254);
  const postal = str(b.postal_code, 7)?.toUpperCase() ?? null;
  const service = str(b.service, 40);
  const property = str(b.property_type, 20);
  const brand = str(b.existing_panel_brand, 20);
  const needs = Array.isArray(b.needs) ? b.needs.filter((n): n is string => typeof n === 'string' && NEEDS.has(n)) : [];

  const errors: string[] = [];
  if (!name) errors.push('name');
  if (!phone && !email) errors.push('contact');
  if (email && !EMAIL.test(email)) errors.push('email');
  if (phone && !/^\+?1?\d{10}$/.test(phone.replace(/[\s().-]/g, ''))) errors.push('phone');
  if (!postal || !POSTAL.test(postal)) errors.push('postal_code');
  if (service && !SERVICES.has(service)) errors.push('service');
  if (property && !PROPERTY.has(property)) errors.push('property_type');
  if (brand && !BRANDS.has(brand)) errors.push('existing_panel_brand');
  if (b.consent !== true) errors.push('consent');
  if (errors.length) return json(422, { error: 'invalid', fields: errors });

  let config: unknown = null;
  if (b.config && typeof b.config === 'object' && JSON.stringify(b.config).length < 8000) config = b.config;

  const row = {
    locale,
    service,
    property_type: property,
    needs,
    existing_panel_brand: brand,
    postal_code: postal,
    name,
    phone,
    email,
    message: str(b.message, 4000),
    config,
    source_page: str(b.source_page, 300),
    consent_at: new Date().toISOString(),
  };

  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_ANON_KEY;
  if (!url || !key) return json(503, { error: 'storage_not_configured' });

  const res = await fetch(`${url}/rest/v1/quote_requests`, {
    method: 'POST',
    headers: {
      apikey: key,
      authorization: `Bearer ${key}`,
      'content-type': 'application/json',
      prefer: 'return=minimal',
    },
    body: JSON.stringify(row),
  });
  if (!res.ok) return json(502, { error: 'storage' });
  return json(201, { ok: true });
};

export const ALL: APIRoute = () => json(405, { error: 'method_not_allowed' });
