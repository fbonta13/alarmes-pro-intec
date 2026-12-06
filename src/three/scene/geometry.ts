import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

/** Axis-aligned box from min/max corners (metres). */
export function boxMM(x0: number, y0: number, z0: number, x1: number, y1: number, z1: number) {
  const g = new THREE.BoxGeometry(x1 - x0, y1 - y0, z1 - z0);
  g.translate((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2);
  return g;
}

export function merge(geos: THREE.BufferGeometry[]) {
  const nonIndexed = geos.map((g) => (g.index ? g.toNonIndexed() : g));
  // Keep only attributes every geometry shares.
  const names = ['position', 'normal', 'uv'];
  nonIndexed.forEach((g) => Object.keys(g.attributes).forEach((k) => { if (!names.includes(k)) g.deleteAttribute(k); }));
  const m = mergeGeometries(nonIndexed, false)!;
  geos.forEach((g) => g.dispose());
  return m;
}

export type Rect = [number, number, number, number]; // x0, y0, x1, y1

/** Wall panel in the XY plane with rectangular openings, extruded toward -z from zFront. */
export function wallWithOpenings(outer: Rect, holes: Rect[], zFront: number, depth: number) {
  const s = new THREE.Shape();
  s.moveTo(outer[0], outer[1]); s.lineTo(outer[2], outer[1]); s.lineTo(outer[2], outer[3]); s.lineTo(outer[0], outer[3]); s.closePath();
  for (const h of holes) {
    const p = new THREE.Path();
    p.moveTo(h[0], h[1]); p.lineTo(h[0], h[3]); p.lineTo(h[2], h[3]); p.lineTo(h[2], h[1]); p.closePath();
    s.holes.push(p);
  }
  const g = new THREE.ExtrudeGeometry(s, { depth, bevelEnabled: false, curveSegments: 1 });
  g.translate(0, 0, zFront - depth);
  return g;
}

/** Thin panes filling openings, set back from the façade face. */
export function panes(holes: Rect[], z: number, t = 0.03) {
  return holes.map((h) => boxMM(h[0], h[1], z - t, h[2], h[3], z));
}

/** Same as above for a wall facing -z (back façade). */
export function wallWithOpeningsBack(outer: Rect, holes: Rect[], zBack: number, depth: number) {
  const g = wallWithOpenings(outer, holes, zBack + depth, depth);
  return g;
}

export const ROOM = {
  W: 7.6,
  D: 11,
  H: 3.1,
  x0: -3.8,
  x1: 3.8,
  zF: 5.5,
  zB: -5.5,
  roof: 9.3,
};
