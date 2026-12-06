import { chromium } from 'playwright';
const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
async function run(name, url, opts = {}) {
  const ctx = await b.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: opts.reduced ? 'reduce' : 'no-preference', javaScriptEnabled: opts.js !== false });
  const p = await ctx.newPage();
  const errs = [];
  p.on('pageerror', (e) => errs.push(e.message));
  await p.goto('http://localhost:4321' + url, { waitUntil: 'load' });
  await p.waitForTimeout(opts.js === false ? 500 : 6000);
  await p.evaluate(() => { const el = document.querySelector('[data-chapter="5"]'); if (el) scrollTo({ top: scrollY + el.getBoundingClientRect().top - innerHeight * 0.3, behavior: 'instant' }); });
  await p.waitForTimeout(2500);
  const state = await p.evaluate(() => ({ cls: document.querySelector('.stage')?.className, poster: document.querySelector('.stage-poster')?.getAttribute('src'), canvas: !!document.querySelector('.stage canvas'), introSeen: localStorage.getItem('pi-nightfall') }));
  await p.screenshot({ path: `qa/mode-${name}.png` });
  console.log(name, JSON.stringify(state), errs.join(' | ') || 'no errors');
  await ctx.close();
}
await run('low', '/?tier=low');
await run('reduced', '/?tier=high', { reduced: true });
await run('nojs', '/', { js: false });
await b.close();
