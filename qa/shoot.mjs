import { chromium } from 'playwright';
const pages = process.argv.slice(2);
const browser = await chromium.launch({ executablePath: '/usr/bin/google-chrome' });
for (const spec of pages) {
  const [path, w, name, full] = spec.split('|');
  const ctx = await browser.newContext({ viewport: { width: +w, height: +w < 500 ? 812 : 900 }, deviceScaleFactor: 1 });
  const p = await ctx.newPage();
  await p.goto('http://localhost:4321' + path, { waitUntil: 'networkidle' });
  await p.screenshot({ path: `qa/${name}.png`, fullPage: full === 'full' });
  await ctx.close();
}
await browser.close();
