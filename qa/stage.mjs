import { chromium } from 'playwright';
const [path = '/', w = '1440', h = '900', tier = 'high', tag = 'd'] = process.argv.slice(2);
const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const ctx = await b.newContext({ viewport: { width: +w, height: +h } });
const p = await ctx.newPage();
const errs = [];
p.on('console', (m) => { if (m.type() === 'error' || m.type() === 'warning') errs.push(m.type() + ': ' + m.text().slice(0, 200)); });
p.on('pageerror', (e) => errs.push('pageerror: ' + e.message));
await p.goto(`http://localhost:4321${path}?tier=${tier}`, { waitUntil: 'load' });
await p.waitForSelector('.stage.is-ready', { timeout: 30000 }).catch(() => errs.push('stage never ready'));
await p.waitForTimeout(3500);
for (const n of [1, 2, 3, 4, 5, 6, 7]) {
  await p.evaluate((n) => {
    const el = document.querySelector(`[data-chapter="${n}"]`);
    const r = el.getBoundingClientRect();
    const mobile = innerWidth < 1024;
    const line = innerHeight * (mobile ? 0.78 : 0.55);
    // put the reading line ~45% into the chapter
    const y = scrollY + r.top + r.height * (n === 1 ? 0.2 : 0.45) - line;
    window.scrollTo({ top: Math.max(0, y), behavior: 'instant' });
  }, n);
  await p.waitForTimeout(1600);
  await p.screenshot({ path: `qa/${tag}-ch${n}.png` });
}
console.log(errs.slice(0, 15).join('\n') || 'no console errors');
await b.close();
