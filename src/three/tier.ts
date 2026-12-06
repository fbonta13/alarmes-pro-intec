import type { Tier } from './types.ts';

/** Static detection; the FPS probe in Stage.tsx can only demote (high -> mid -> low). */
export function detectTier(): Tier {
  const nav = navigator as Navigator & { connection?: { saveData?: boolean }; deviceMemory?: number };
  if (nav.connection?.saveData) return 'low';
  if (typeof nav.deviceMemory === 'number' && nav.deviceMemory <= 2) return 'low';
  try {
    const c = document.createElement('canvas');
    const gl = c.getContext('webgl2');
    if (!gl) return 'low';
    gl.getExtension('WEBGL_lose_context')?.loseContext();
  } catch {
    return 'low';
  }
  const phone = matchMedia('(pointer: coarse)').matches || innerWidth < 1024;
  if (phone) return 'mid';
  if (typeof nav.deviceMemory === 'number' && nav.deviceMemory < 4) return 'mid';
  return 'high';
}

export const prefersReducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
