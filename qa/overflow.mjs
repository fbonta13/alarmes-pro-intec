import { chromium } from 'playwright';
const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome' });
for (const path of process.argv.slice(2)) {
  const p = await (await b.newContext({ viewport: { width: 375, height: 812 } })).newPage();
  await p.goto('http://localhost:4321' + path, { waitUntil: 'networkidle' });
  const r = await p.evaluate(() => {
    const W = document.documentElement.clientWidth;
    const out = [];
    document.querySelectorAll('body *').forEach((el) => {
      const rc = el.getBoundingClientRect();
      if (rc.right > W + 1 && el.children.length === 0) out.push(`${el.tagName}.${el.className} right=${Math.round(rc.right)} text="${(el.textContent||'').slice(0,40)}"`);
    });
    return { W, sw: document.documentElement.scrollWidth, out: out.slice(0, 8) };
  });
  console.log(path, JSON.stringify(r, null, 1));
}
await b.close();
