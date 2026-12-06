// Content lint (runs after build; also in CI). Fails on brief violations.
import { parse } from 'node-html-parser';
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

const OUT = existsSync('.vercel/output/static') ? '.vercel/output/static' : 'dist';
const isProd = process.env.VERCEL_ENV === 'production' || process.env.PRODUCTION_BUILD === '1';
const walk = (d) => readdirSync(d).flatMap((f) => { const p = join(d, f); return statSync(p).isDirectory() ? walk(p) : p.endsWith('.html') ? [p] : []; });

const BANNED = [
  [/lorem|ipsum/i, 'placeholder text'],
  [/dream-?theme/i, 'theme demo string'],
  [/new york/i, '"New York" (theme demo)'],
  [/\$\s?\d|\d\s?\$/, 'price pattern'],
  [/à la fine pointe|solutions? innovantes?|tranquillit[ée] d.esprit|seamless|\belevate|\bunlock|cutting-edge/i, 'banned marketing phrase'],
  [/→/, 'arrow appended to a link'],
  [/\S \u00B7 \S/, 'middle-dot meta string (A · B · C)'],
  [/notre centre/i, '"notre centre" (must be « centrale de surveillance partenaire »)'],
];
const EN_WORDS = /\b(the|and|your|with|you|our|this|that|are|from|will|have)\b/gi;

const errors = [];
const warnings = [];
const titles = new Map();
const descs = new Map();
let todoCount = 0;

for (const file of walk(OUT)) {
  const rel = relative(OUT, file);
  const raw = readFileSync(file, 'utf8');
  const root = parse(raw);
  const lang = root.querySelector('html')?.getAttribute('lang') ?? '';
  const isApiPage = rel.startsWith('api');
  if (isApiPage) continue;

  root.querySelectorAll('script, style').forEach((n) => n.remove());
  const body = root.querySelector('body');
  if (!body) continue;
  const todos = body.querySelectorAll('[data-todo]').length;
  todoCount += todos;
  if (isProd && todos) errors.push(`${rel}: ${todos} TODO marker(s) in a production build`);

  const text = body.text.replace(/\s+/g, ' ');
  for (const [re, label] of BANNED) if (re.test(text)) errors.push(`${rel}: ${label}`);

  if (lang.startsWith('fr')) {
    const clone = parse(body.toString());
    clone.querySelectorAll('[lang^="en"], [hreflang^="en"]').forEach((n) => n.remove());
    const hits = (clone.text.match(EN_WORDS) ?? []).map((w) => w.toLowerCase());
    if (hits.length >= 2) errors.push(`${rel}: English words on a French page (${[...new Set(hits)].join(', ')})`);
  }

  if (rel === '404.html' || rel.startsWith('404')) continue;
  const h1s = body.querySelectorAll('h1').length;
  if (h1s !== 1) errors.push(`${rel}: ${h1s} <h1> (expected 1)`);
  const title = root.querySelector('title')?.text.trim() ?? '';
  const desc = root.querySelector('meta[name="description"]')?.getAttribute('content') ?? '';
  if (!root.querySelector('link[rel="canonical"]')) errors.push(`${rel}: missing canonical`);
  if (root.querySelectorAll('link[rel="alternate"][hreflang]').length !== 3) errors.push(`${rel}: hreflang set incomplete`);
  if ([...title].length > 65) errors.push(`${rel}: title ${[...title].length} chars`);
  else if ([...title].length > 60) warnings.push(`${rel}: title ${[...title].length} chars`);
  if ([...desc].length < 70 || [...desc].length > 165) errors.push(`${rel}: description ${[...desc].length} chars`);
  else if ([...desc].length > 160) warnings.push(`${rel}: description ${[...desc].length} chars`);
  if (titles.has(title)) errors.push(`${rel}: duplicate title with ${titles.get(title)}`); else titles.set(title, rel);
  if (descs.has(desc)) errors.push(`${rel}: duplicate description with ${descs.get(desc)}`); else descs.set(desc, rel);
  if (!root.querySelector('script[type="application/ld+json"]') && !raw.includes('application/ld+json')) errors.push(`${rel}: no JSON-LD`);
}

console.log(`[lint] ${titles.size} pages checked, ${todoCount} TODO marker(s) ${isProd ? '' : '(allowed in preview)'}`);
warnings.forEach((w) => console.log(`[lint] warn  ${w}`));
if (errors.length) {
  errors.forEach((e) => console.error(`[lint] error ${e}`));
  process.exit(1);
}
console.log('[lint] OK');
