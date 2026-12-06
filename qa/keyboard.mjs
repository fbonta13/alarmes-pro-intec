import { chromium } from 'playwright';
const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome' });
for (const [path, w] of [['/', 1440], ['/soumission/', 1440], ['/', 375]]) {
  const p = await b.newPage({ viewport: { width: w, height: 900 } });
  await p.goto(`http://localhost:4321${path}?tier=low`, { waitUntil: 'load' });
  await p.waitForTimeout(800);
  const seen = [];
  let noRing = 0, hidden = 0;
  for (let i = 0; i < 120; i++) {
    await p.keyboard.press('Tab');
    const info = await p.evaluate(() => {
      const el = document.activeElement;
      if (!el || el === document.body) return null;
      const cs = getComputedStyle(el);
      const r = el.getBoundingClientRect();
      // focus ring may be on the element or (for radios/checkboxes) on its label via :has()
      const label = el.closest('label.choice');
      const ring = parseFloat(cs.outlineWidth) >= 2 && cs.outlineStyle !== 'none'
        || (label && parseFloat(getComputedStyle(label).outlineWidth) >= 2);
      const visible = r.width > 0 && r.height > 0 && cs.visibility !== 'hidden';
      return { id: el.tagName + (el.id ? '#' + el.id : '') + ' ' + (el.textContent || el.getAttribute('aria-label') || el.getAttribute('name') || '').trim().slice(0, 28), ring, visible };
    });
    if (!info) break;
    if (seen.length && info.id === seen[0]) break; // wrapped around
    seen.push(info.id);
    if (!info.ring) noRing++;
    if (!info.visible) hidden++;
    if (!info.ring || !info.visible) console.log(`  ${path}@${w} #${i + 1} ${info.id} ring=${info.ring} visible=${info.visible}`);
  }
  console.log(`${path}@${w}: ${seen.length} tab stops, first: "${seen[0]}", without ring: ${noRing}, invisible: ${hidden}`);
  await p.close();
}
await b.close();
