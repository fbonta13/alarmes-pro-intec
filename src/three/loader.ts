// Runs after first paint. Picks a tier, then either swaps static posters (low tier)
// or lazy-loads the 3D stage. Kept tiny: the 3D code is a separate chunk.
import { detectTier, report } from './tier.ts';
import type { Tier } from './types.ts';
import { startPosters } from './posters.ts';

const stage = document.querySelector<HTMLElement>('[data-stage]');

function start() {
  if (!stage) return;
  const q = new URLSearchParams(location.search);
  const poster = q.get('stage-poster');
  const forced = q.get('tier') as Tier | null;
  const detected = poster ? { tier: 'high' as Tier, reason: 'poster render' } : forced ? { tier: forced, reason: 'forced by ?tier=' } : detectTier();
  report(detected.tier, detected.reason);
  if (detected.tier === 'low') return startPosters(stage);
  import('./boot3d.tsx')
    .then((mod) => mod.boot(stage, detected.tier, poster, !!forced))
    .catch((e) => { report('low', `3D failed to load: ${e?.message ?? e}`); startPosters(stage); });
}

const idle = (fn: () => void) =>
  'requestIdleCallback' in window ? requestIdleCallback(fn, { timeout: 2500 }) : setTimeout(fn, 300);

if (stage) {
  if (document.readyState === 'complete') idle(start);
  else addEventListener('load', () => idle(start), { once: true });
}
