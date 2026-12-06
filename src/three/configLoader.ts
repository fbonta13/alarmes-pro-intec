// /concevoir: loads the configurator 3D after first paint unless the device is low tier.
// Without it, the page keeps the scene render image and the text list (the plain-form version).
import { detectTier, report } from './tier.ts';
import type { Tier } from './types.ts';

const el = document.querySelector<HTMLElement>('[data-cfg-stage]');
function start() {
  if (!el) return;
  const forced = new URLSearchParams(location.search).get('tier') as Tier | null;
  const d = forced ? { tier: forced, reason: 'forced by ?tier=' } : detectTier();
  report(d.tier, d.reason);
  if (d.tier === 'low') return;
  import('./configBoot.tsx').then((m) => m.boot(el)).catch((e) => report('low', `3D failed to load: ${e?.message ?? e}`));
}
const idle = (fn: () => void) => ('requestIdleCallback' in window ? requestIdleCallback(fn, { timeout: 2500 }) : setTimeout(fn, 300));
if (el) {
  if (document.readyState === 'complete') idle(start);
  else addEventListener('load', () => idle(start), { once: true });
}
