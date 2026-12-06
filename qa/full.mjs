import { chromium } from 'playwright';
const [w, ...paths] = process.argv.slice(2);
const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome' });
const p = await b.newPage({ viewport: { width: +w, height: 900 } });
for (const path of paths) {
  await p.goto(`http://localhost:4321${path}?tier=low`, { waitUntil: 'load' });
  await p.waitForTimeout(500);
  await p.screenshot({ path: `qa/full/${w}${path.replace(/\//g, '_')}.png`, fullPage: true });
}
await b.close();
