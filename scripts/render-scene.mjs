// Renders stills of the 3D scene for the low tier, service pages and OG images.
// Run locally after `npm run build` (needs Chrome): node scripts/render-scene.mjs
// Outputs are committed: public/posters/ch{n}.webp and scripts/assets/renders/ch{n}.jpg.
import { chromium } from 'playwright';
import sharp from 'sharp';
import { spawn } from 'node:child_process';

const SHOTS = { 1: 0.6, 2: 1.8, 3: 2.6, 4: 3.75, 5: 4.6, 6: 5.65, 7: 6.85 };
const server = spawn('python3', ['-m', 'http.server', '4399'], { cwd: '.vercel/output/static', stdio: 'ignore' });
await new Promise((r) => setTimeout(r, 800));
const browser = await chromium.launch({ executablePath: process.env.CHROME ?? '/usr/bin/google-chrome', args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
try {
  for (const [n, T] of Object.entries(SHOTS)) {
    const page = await browser.newPage({ viewport: { width: 1000, height: 1000 }, deviceScaleFactor: 1.4 });
    await page.goto(`http://localhost:4399/?stage-poster=${T}`, { waitUntil: 'load' });
    await page.waitForFunction(() => window.__stageReady === true, null, { timeout: 120000 });
    await page.waitForTimeout(1500);
    const png = await page.locator('.stage canvas').screenshot();
    await sharp(png).resize(900, 900).webp({ quality: 72, effort: 6 }).toFile(`public/posters/ch${n}.webp`);
    await sharp(png).resize(1000, 1000).jpeg({ quality: 86, mozjpeg: true }).toFile(`scripts/assets/renders/ch${n}.jpg`);
    console.log(`ch${n} rendered`);
    await page.close();
  }
} finally {
  await browser.close();
  server.kill();
}
