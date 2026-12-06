// Automated UI sweep: axe-core (WCAG 2.2 AA), horizontal overflow, small tap targets,
// and sibling inline items whose tops don't line up (like the footer social links).
import { chromium } from 'playwright';
import AxeBuilder from '@axe-core/playwright';
import { readFileSync } from 'node:fs';
const xml = readFileSync('.vercel/output/static/sitemap.xml', 'utf8');
const paths = [...xml.matchAll(/<loc>https:\/\/alarmesprointec\.ca([^<]*)<\/loc>/g)].map((m) => m[1]);
const widths = (process.argv[2] ?? '375,768,1440').split(',').map(Number);
const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome' });
const report = {};
for (const w of widths) {
  const ctx = await b.newContext({ viewport: { width: w, height: 900 } });
  const p = await ctx.newPage();
  for (const path of paths) {
    await p.goto(`http://localhost:4321${path}?tier=low`, { waitUntil: 'load' });
    await p.waitForTimeout(400);
    const axe = await new AxeBuilder({ page: p }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa', 'best-practice']).exclude('.stage-canvas').analyze();
    const issues = await p.evaluate(() => {
      const out = [];
      const W = document.documentElement.clientWidth;
      if (document.documentElement.scrollWidth > W + 1) out.push(`overflow ${document.documentElement.scrollWidth}px`);
      // small tap targets (WCAG 2.2 target size minimum 24x24), ignoring inline links inside sentences
      document.querySelectorAll('a, button, input, select, summary, label.choice').forEach((el) => {
        if (el.tagName === 'INPUT' && el.closest('label')) return; // the whole label is the target
        const r = el.getBoundingClientRect();
        if (!r.width || !r.height) return;
        const inText = el.tagName === 'A' && el.closest('p, li, dd, td') && el.parentElement.textContent.trim().length > el.textContent.trim().length + 2;
        if (!inText && (r.height < 24 || r.width < 24) && getComputedStyle(el).visibility !== 'hidden' && !el.closest('.hp, .visually-hidden, .skip')) out.push(`small target ${el.tagName} "${(el.textContent || el.getAttribute('aria-label') || '').trim().slice(0, 30)}" ${Math.round(r.width)}x${Math.round(r.height)}`);
      });
      // rows of inline/flex siblings whose tops differ (misalignment)
      document.querySelectorAll('.link-row, .btn-row, .choices, .header-end, .crumbs ol, .site-footer .legal').forEach((row) => {
        const kids = [...row.children].filter((k) => k.getBoundingClientRect().width > 0);
        // compare vertical centres of items on the first line (flex rows center; misaligned items drift)
        const mids = kids.map((k) => { const r = k.getBoundingClientRect(); return { top: r.top, mid: Math.round(r.top + r.height / 2) }; });
        const line = mids.filter((m) => Math.abs(m.top - mids[0].top) < 30).map((m) => m.mid);
        if (line.length > 1 && Math.max(...line) - Math.min(...line) > 3) out.push(`misaligned row .${row.className.split(' ')[0]} centres ${[...new Set(line)].join('/')}`);
      });
      return out;
    });
    const key = `${w} ${path}`;
    const ax = axe.violations.map((v) => `axe ${v.impact} ${v.id} (${v.nodes.length}): ${v.nodes[0]?.target.join(' ')}`);
    if (ax.length || issues.length) report[key] = [...ax, ...issues];
  }
  await ctx.close();
}
await b.close();
const keys = Object.keys(report);
console.log(`${paths.length} pages x ${widths.length} widths; ${keys.length} with findings`);
for (const k of keys) console.log(k + '\n  ' + report[k].join('\n  '));
