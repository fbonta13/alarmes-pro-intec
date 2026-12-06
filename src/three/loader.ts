// Runs after first paint. Picks a tier, then either swaps static posters (low tier)
// or lazy-loads the 3D stage. Kept tiny: the 3D code is a separate chunk.
import { detectTier } from './tier.ts';
import type { Tier } from './types.ts';
import { startPosters } from './posters.ts';

const stage = document.querySelector<HTMLElement>('[data-stage]');

function start() {
  if (!stage) return;
  const q = new URLSearchParams(location.search);
  const poster = q.get('stage-poster');
  const forced = q.get('tier') as Tier | null;
  const tier: Tier = poster ? 'high' : forced ?? detectTier();
  if (tier === 'low') return startPosters(stage);
  import('./boot3d.tsx').then((mod) => mod.boot(stage, tier, poster, !!forced)).catch(() => startPosters(stage));
}

const idle = (fn: () => void) =>
  'requestIdleCallback' in window ? requestIdleCallback(fn, { timeout: 2500 }) : setTimeout(fn, 300);

if (stage) {
  if (document.readyState === 'complete') idle(start);
  else addEventListener('load', () => idle(start), { once: true });
}
