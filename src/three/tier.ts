import type { Tier } from './types.ts';

/** Static detection; the FPS probe in Stage.tsx can only demote (high -> mid -> low). */
export function detectTier(): { tier: Tier; reason: string } {
  const nav = navigator as Navigator & { connection?: { saveData?: boolean }; deviceMemory?: number };
  if (nav.connection?.saveData) return { tier: 'low', reason: 'data saver is on' };
  if (typeof nav.deviceMemory === 'number' && nav.deviceMemory <= 2) return { tier: 'low', reason: `device memory ${nav.deviceMemory} GB` };
  try {
    const c = document.createElement('canvas');
    const gl = c.getContext('webgl2');
    if (!gl) return { tier: 'low', reason: 'WebGL2 unavailable' };
    // Software rasterizers (no GPU: SwiftShader, llvmpipe, Microsoft Basic Render) draw on the CPU,
    // block the main thread for every frame and can't reach the frame-rate targets.
    const dbg = gl.getExtension('WEBGL_debug_renderer_info');
    const renderer = String(dbg ? gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL) : gl.getParameter(gl.RENDERER));
    if (/swiftshader|llvmpipe|softpipe|software|basic render/i.test(renderer)) {
      gl.getExtension('WEBGL_lose_context')?.loseContext();
      return { tier: 'low', reason: `software WebGL renderer (${renderer.slice(0, 60)})` };
    }
    gl.getExtension('WEBGL_lose_context')?.loseContext();
  } catch {
    return { tier: 'low', reason: 'WebGL2 error' };
  }
  const phone = matchMedia('(pointer: coarse)').matches || innerWidth < 1024;
  if (phone) return { tier: 'mid', reason: 'phone or small screen' };
  if (typeof nav.deviceMemory === 'number' && nav.deviceMemory < 4) return { tier: 'mid', reason: `device memory ${nav.deviceMemory} GB` };
  return { tier: 'high', reason: 'desktop with WebGL2' };
}

/** Diagnostics: window.__stage in the console, or add ?debug=stage to the URL for an on-page badge. */
export function report(tier: Tier, reason: string) {
  const w = window as unknown as { __stage?: { tier: Tier; reason: string; history: string[] } };
  w.__stage = w.__stage ?? { tier, reason, history: [] };
  w.__stage.tier = tier;
  w.__stage.reason = reason;
  w.__stage.history.push(`${tier}: ${reason}`);
  console.info(`[stage] ${tier} (${reason})`);
  if (new URLSearchParams(location.search).get('debug') === 'stage') {
    let b = document.getElementById('stage-debug');
    if (!b) {
      b = document.createElement('div');
      b.id = 'stage-debug';
      b.style.cssText = 'position:fixed;left:8px;bottom:64px;z-index:99999;background:#fff;color:#1e2630;font:13px/1.3 system-ui;padding:6px 8px;border:1px solid #1e2630;max-width:80vw';
      document.body.appendChild(b);
    }
    b.textContent = w.__stage.history.join(' / ');
  }
}

export const prefersReducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
