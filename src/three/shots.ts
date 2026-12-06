// Authored camera path and scene state for homepage chapters 1-7.
// T is a continuous "story time": chapter n spans T in [n-1, n).
import type { Vec3 } from './types.ts';

export interface Shot { T: number; pos: Vec3; target: Vec3; near?: boolean }

export const SHOTS: Shot[] = [
  // 1 Nightfall: pedestrian eye level across the street, slow drift.
  { T: 0.0, pos: [12.5, 3.0, 21], target: [-0.4, 4.6, 0.5] },
  { T: 0.85, pos: [10.5, 3.4, 22], target: [-0.4, 4.8, 0.5] },
  // 2 Ce qui veille: orbit front -> cut side -> back.
  { T: 1.15, pos: [14, 5.5, 16], target: [-1.2, 4.2, 1] },
  { T: 1.5, pos: [19, 6.5, 2.5], target: [-1.6, 4.4, 0] },
  { T: 1.85, pos: [15, 8, -14], target: [-1.6, 3.8, -1] },
  // 3 Le signal: wide table view with mast, partner station and phone.
  { T: 2.2, pos: [7, 21, 41], target: [11, 2, -1] },
  { T: 2.85, pos: [9.5, 20, 40], target: [11, 2, -1] },
  // 4 Gardez votre panneau: close on the hallway panel through the section cut.
  { T: 3.2, pos: [12.5, 5.2, 14.5], target: [-0.8, 1.4, 0.6], near: true },
  { T: 3.85, pos: [11.5, 4.6, 15.5], target: [-0.7, 1.3, 0.8], near: true },
  // 5 Caméras: high three-quarter rear over the yard.
  { T: 4.2, pos: [-15, 14, -24], target: [-1, 0.8, -9] },
  { T: 4.85, pos: [-12.5, 13, -25], target: [-1, 0.8, -9] },
  // 6 Maison intelligente: ground floor with upper floors lifted off, 45 degrees.
  { T: 5.2, pos: [9.5, 14, 14], target: [-0.6, 0.6, 0] },
  { T: 5.85, pos: [8.5, 13, 15], target: [-0.6, 0.6, 0] },
  // 7 Pour les commerces: shop front at street level.
  { T: 6.2, pos: [11, 3.6, 16], target: [0, 3, 2] },
  { T: 6.9, pos: [12, 4.2, 14], target: [0, 2.6, 1] },
];

export const smooth = (x: number) => (x <= 0 ? 0 : x >= 1 ? 1 : x * x * x * (x * (x * 6 - 15) + 10));
export const ramp = (T: number, a: number, b: number) => smooth((T - a) / (b - a));
/** 0 outside [a,b], 1 inside, with soft edges of width e. */
export const window_ = (T: number, a: number, b: number, e = 0.12) => ramp(T, a - e, a) * (1 - ramp(T, b, b + e));

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const lerp3 = (a: Vec3, b: Vec3, t: number): Vec3 => [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)];

/** Pull the camera back along its view line: shots are authored for a 16:10 frame; the stage is closer to square. */
export function framed(shot: { pos: Vec3; target: Vec3; near?: boolean }, aspect: number): { pos: Vec3; target: Vec3 } {
  const k = (shot.near ? 1 : 1.45) * Math.min(1.9, Math.max(1, 1.3 / aspect));
  const [px, py, pz] = shot.pos, [tx, ty, tz] = shot.target;
  return { pos: [tx + (px - tx) * k, ty + (py - ty) * k, tz + (pz - tz) * k], target: shot.target };
}

export function shotAt(T: number, stepped: boolean): { pos: Vec3; target: Vec3; near?: boolean } {
  const s = SHOTS;
  if (T <= s[0]!.T) return s[0]!;
  for (let i = 0; i < s.length - 1; i++) {
    const a = s[i]!, b = s[i + 1]!;
    if (T >= a.T && T <= b.T) {
      if (stepped) return T - a.T < (b.T - a.T) / 2 ? a : b; // reduced motion: fixed frames
      const k = smooth((T - a.T) / (b.T - a.T));
      if (a.near !== b.near) {
        // Blend the distance factor too, so entering/leaving the close-up is smooth.
        const fa = framed(a, 1), fb = framed(b, 1);
        return { pos: lerp3(fa.pos, fb.pos, k), target: lerp3(a.target, b.target, k), near: true };
      }
      return { pos: lerp3(a.pos, b.pos, k), target: lerp3(a.target, b.target, k), near: a.near };
    }
  }
  return s[s.length - 1]!;
}

/** Scene state derived from T (all values 0..1 unless noted). */
export function sceneState(T: number) {
  const NONE = 100;
  // Section cut along x (removes x > cut) in chapters 2, 4 and 7.
  const cutAmt = Math.max(window_(T, 1.3, 2.0, 0.15), window_(T, 3.05, 4.0, 0.12), window_(T, 6.4, 7.2, 0.12));
  const cutX = cutAmt > 0.001 ? lerp(4.6, 0.45, cutAmt) : NONE;
  // Upper floors lifted off for chapter 6 (keeps y < cutY).
  const liftAmt = window_(T, 5.05, 6.0, 0.12);
  const cutY = liftAmt > 0.001 ? lerp(10.6, 2.85, liftAmt) : NONE; // below the ceiling slab (2.92)
  return {
    cutX,
    cutY,
    shop: ramp(T, 6.05, 6.4), // ground floor wipe: house -> shop
    sensors: (i: number) => window_(T, 1.35 + i * 0.075, 2.0, 0.06),
    signalProps: window_(T, 2.0, 3.0, 0.12),
    threads: ramp(T, 2.1, 2.55) * (1 - ramp(T, 3.0, 3.12)),
    phone: window_(T, 2.0, 4.0, 0.12),
    panel: Math.max(window_(T, 3.0, 4.0, 0.1), window_(T, 5.05, 6.0, 0.1)),
    communicatorSeat: ramp(T, 3.3, 3.55),
    battery: window_(T, 2.0, 3.0, 0.12),
    appArmed: T > 3.6,
    camera: window_(T, 4.0, 5.0, 0.1),
    frustum: window_(T, 4.15, 4.95, 0.1),
    smart: (i: number) => window_(T, 5.15 + i * 0.07, 6.0, 0.07),
    business: (i: number) => window_(T, 6.3 + i * 0.1, 7.2, 0.08),
    fireThreads: ramp(T, 6.5, 6.75),
  };
}

export type SceneState = ReturnType<typeof sceneState>;
