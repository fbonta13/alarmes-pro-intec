// Fails a production build while any fact in content/facts.json is unconfirmed.
import { readFileSync } from 'node:fs';

const facts = JSON.parse(readFileSync(new URL('../content/facts.json', import.meta.url), 'utf8'));
const pending = Object.entries(facts).filter(([k, f]) => !k.startsWith('_') && f.confirmed !== true);
const isProd = process.env.VERCEL_ENV === 'production' || process.env.PRODUCTION_BUILD === '1';

if (pending.length) {
  console.log(`\n[facts] ${pending.length} unconfirmed fact(s):`);
  for (const [k, f] of pending) console.log(`  - ${k}: ${f.todo?.en ?? f.note ?? ''}`);
}
const missingEnv = isProd
  ? ['PUBLIC_TURNSTILE_SITE_KEY', 'TURNSTILE_SECRET_KEY', 'SUPABASE_URL', 'SUPABASE_ANON_KEY'].filter((k) => !process.env[k])
  : [];
if (isProd && (pending.length || missingEnv.length)) {
  if (missingEnv.length) console.error(`[facts] Missing production env: ${missingEnv.join(', ')}`);
  console.error('[facts] Production build blocked: confirm every fact in content/facts.json first.\n');
  process.exit(1);
}
console.log(`[facts] ${isProd ? 'production' : 'preview'} build: OK\n`);
