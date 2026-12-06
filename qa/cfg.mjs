import { chromium } from 'playwright';
const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
const errs = [];
p.on('pageerror', (e) => errs.push(e.message));
await p.goto('http://localhost:4321/concevoir/?tier=high', { waitUntil: 'load' });
await p.waitForSelector('.cfg-stage.is-ready', { timeout: 60000 });
await p.waitForSelector('input[name="cfg-property"]');
// Keyboard only: focus the first property radio, choose with arrows/space.
await p.focus('input[name="cfg-property"][value="house"]');
await p.keyboard.press('Space');
for (const v of ['intrusion', 'water', 'cameras', 'smarthome']) { await p.focus(`input[name="cfg-concerns"][value="${v}"]`); await p.keyboard.press('Space'); }
await p.focus('input[name="cfg-panel"][value="dsc"]'); await p.keyboard.press('Space');
await p.evaluate(() => scrollTo(0, 260));
await p.waitForTimeout(2500);
await p.screenshot({ path: 'qa/cfg-house.png' });
console.log('house list:', (await p.$$eval('.configurator .label-list li .name', (els) => els.map((e) => e.textContent))).join(', '));
await p.focus('input[name="cfg-property"][value="house"]'); await p.keyboard.press('ArrowRight'); // -> condo
await p.waitForTimeout(2500);
await p.screenshot({ path: 'qa/cfg-condo.png' });
await p.focus('input[name="cfg-property"][value="condo"]'); await p.keyboard.press('ArrowRight'); // -> business
for (const v of ['access', 'fire_ulc']) { await p.focus(`input[name="cfg-concerns"][value="${v}"]`); await p.keyboard.press('Space'); }
await p.waitForTimeout(2500);
await p.screenshot({ path: 'qa/cfg-business.png' });
console.log('business list:', (await p.$$eval('.configurator .label-list li .name', (els) => els.map((e) => e.textContent))).join(', '));
console.log(errs.join('\n') || 'no page errors');
const m = await b.newPage({ viewport: { width: 390, height: 844 } });
await m.goto('http://localhost:4321/concevoir/?tier=mid', { waitUntil: 'load' });
await m.waitForSelector('.cfg-stage.is-ready', { timeout: 60000 }).catch(() => {});
await m.waitForTimeout(1500);
await m.screenshot({ path: 'qa/cfg-mobile.png' });
console.log('mobile scrollWidth', await m.evaluate(() => document.documentElement.scrollWidth));
await b.close();
