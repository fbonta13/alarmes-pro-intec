// Procedural Montreal triplex maquette: brick front, white card body, black metal
// balconies and exterior spiral staircase, on a snow plinth. Static parts are merged
// into one geometry per material; balusters and brackets are instanced.
import * as THREE from 'three';
import { useLayoutEffect, useMemo, useRef } from 'react';
import type { Materials } from './materials.ts';
import { boxMM, merge, panes, wallWithOpenings, ROOM, type Rect } from './geometry.ts';

const { x0, x1, zF, zB, H, roof } = ROOM;
const T = 0.25; // wall thickness

// Openings (x0, y0, x1, y1), from the elevation drawing.
const GROUND_HOUSE: Rect[] = [[-3.35, 0.9, -2.1, 2.3], [-1.45, 0, -0.62, 2.4], [0.35, 0.9, 1.75, 2.3], [2.1, 0, 2.95, 2.4]];
const GROUND_SHOP: Rect[] = [[-3.45, 0.45, -0.95, 2.45], [-0.75, 0, 0.25, 2.45], [0.45, 0.45, 2.2, 2.45], [2.6, 0, 3.4, 2.4]];
const upper = (y: number): Rect[] => [[-3.35, y + 0.8, -2.4, y + 2.2], [-1.9, y, -1.05, y + 2.5], [-0.45, y + 0.8, 1.3, y + 2.2], [1.9, y, 2.75, y + 2.5]];
const UPPER = [...upper(H), ...upper(2 * H)];
const BACK: Rect[] = [
  [-3.0, 0.9, -1.9, 2.2], [0.8, 0, 1.7, 2.3], [2.2, 0.9, 3.2, 2.2],
  [-3.0, H + 0.9, -1.9, H + 2.2], [-0.6, H + 0.9, 0.5, H + 2.2], [2.2, H + 0.9, 3.2, H + 2.2],
  [-3.0, 2 * H + 0.9, -1.9, 2 * H + 2.2], [-0.6, 2 * H + 0.9, 0.5, 2 * H + 2.2], [2.2, 2 * H + 0.9, 3.2, 2 * H + 2.2],
];

export const STAIR = { cx: -2.95, cz: 7.75, r: 0.8, turns: 1.25, steps: 16 };

function useInstances(ref: React.RefObject<THREE.InstancedMesh | null>, mats: THREE.Matrix4[]) {
  useLayoutEffect(() => {
    const m = ref.current;
    if (!m) return;
    mats.forEach((mx, i) => m.setMatrixAt(i, mx));
    m.instanceMatrix.needsUpdate = true;
    m.computeBoundingSphere();
  }, [mats]);
}

export default function Plex({ m, shadows }: { m: Materials; shadows: boolean }) {
  const geo = useMemo(() => {
    // Front façade: upper floors and the two ground-floor variants (house / shop).
    const frontUpper = wallWithOpenings([x0, H, x1, roof], UPPER, zF, T);
    const frontGroundHouse = wallWithOpenings([x0, 0, x1, H], GROUND_HOUSE, zF, T);
    const frontGroundShop = wallWithOpenings([x0, 0, x1, H], GROUND_SHOP, zF, T);
    const shopSign = boxMM(-3.55, 2.6, zF, 2.4, 2.95, zF + 0.12);

    // Card body: side walls, back wall, slabs, roof, interior partitions, cornice.
    const back = wallWithOpenings([x0, 0, x1, roof], BACK, zB + 0.2, 0.2);
    const card = merge([
      boxMM(x0, 0, zB, x0 + 0.2, roof, zF - T),
      boxMM(x1 - 0.2, 0, zB, x1, roof, zF - T),
      back,
      boxMM(x0, H - 0.18, zB, x1, H, zF - T),
      boxMM(x0, 2 * H - 0.18, zB, x1, 2 * H, zF - T),
      boxMM(x0 - 0.05, roof, zB - 0.05, x1 + 0.05, roof + 0.22, zF + 0.05),
      // Interior partitions along x at z = 1 (door gap at x -2.6..-1.8), every floor.
      ...[0, H, 2 * H].flatMap((y) => [
        boxMM(x0 + 0.2, y, 0.95, -2.6, y + H - 0.18, 1.08),
        boxMM(-1.8, y, 0.95, x1 - 0.2, y + H - 0.18, 1.08),
      ]),
      // Cornice and parapet band.
      boxMM(x0 - 0.3, roof + 0.05, zF - 0.1, x1 + 0.3, roof + 0.5, zF + 0.55),
      boxMM(x0 - 0.2, roof + 0.5, zF - 0.05, x1 + 0.2, roof + 0.62, zF + 0.45),
      // Balcony slabs (2nd and 3rd floors).
      boxMM(x0, H - 0.12, zF, x1, H, zF + 1.4),
      boxMM(x0, 2 * H - 0.12, zF, x1, 2 * H, zF + 1.4),
      // Ground-floor stoop.
      boxMM(-1.7, 0, zF, -0.35, 0.18, zF + 0.7),
      boxMM(1.85, 0, zF, 3.2, 0.18, zF + 0.7),
    ]);

    // Black metal: balcony rails, columns, spiral stair pole, treads and handrail.
    const rails: THREE.BufferGeometry[] = [];
    for (const y of [H, 2 * H]) {
      const top = y + 1.0;
      if (y === H) {
        rails.push(boxMM(x0, top - 0.04, zF + 1.36, -3.45, top, zF + 1.4));
        rails.push(boxMM(-2.45, top - 0.04, zF + 1.36, x1, top, zF + 1.4));
      } else rails.push(boxMM(x0, top - 0.04, zF + 1.36, x1, top, zF + 1.4));
      rails.push(boxMM(x0, top - 0.04, zF, x0 + 0.04, top, zF + 1.4));
      rails.push(boxMM(x1 - 0.04, top - 0.04, zF, x1, top, zF + 1.4));
    }
    rails.push(boxMM(x0, 0, zF + 1.3, x0 + 0.1, 2 * H, zF + 1.4));
    rails.push(boxMM(x1 - 0.1, 0, zF + 1.3, x1, 2 * H, zF + 1.4));
    const { cx, cz, r, turns, steps } = STAIR;
    const pole = new THREE.CylinderGeometry(0.05, 0.05, H + 1.0, 8);
    pole.translate(cx, (H + 1.0) / 2, cz);
    rails.push(pole);
    const helix: THREE.Vector3[] = [];
    const a0 = Math.PI - turns * Math.PI * 2;
    for (let i = 0; i <= 48; i++) {
      const a = a0 + (i / 48) * turns * Math.PI * 2;
      helix.push(new THREE.Vector3(cx + (r + 0.02) * Math.sin(a), (i / 48) * H + 0.95, cz + (r + 0.02) * Math.cos(a)));
    }
    rails.push(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(helix), 96, 0.025, 6, false));
    for (let i = 1; i <= steps; i++) {
      const a = a0 + (i / steps) * turns * Math.PI * 2;
      const tread = new THREE.BoxGeometry(r, 0.04, 0.3);
      tread.translate(r / 2, 0, 0);
      tread.rotateY(a - Math.PI / 2);
      tread.translate(cx, (i / steps) * H, cz);
      rails.push(tread);
    }
    const metal = merge(rails);

    // Glass: per floor (ground floor house/shop separately), back windows.
    const zPane = zF - 0.12;
    const glassGroundHouse = merge(panes(GROUND_HOUSE, zPane));
    const glassGroundShop = merge(panes(GROUND_SHOP, zPane));
    const glass2 = merge(panes(upper(H), zPane));
    const glass3 = merge(panes(upper(2 * H), zPane));
    const glassBack = merge(BACK.map((h) => boxMM(h[0], h[1], zB + 0.08, h[2], h[3], zB + 0.11)));

    // Snow plinth and a back garage (used in the smart-home chapter).
    const snow = merge([boxMM(-9, -0.7, -12.5, 9, 0, 11)]);
    const garage = merge([boxMM(0.6, 0, -11.4, 3.8, 2.6, -8.6), boxMM(0.45, 2.6, -11.55, 3.95, 2.75, -8.45)]);
    const garageDoor = merge([0, 1, 2, 3, 4].map((i) => boxMM(1.0, 0.1 + i * 0.44, -8.6, 3.4, 0.48 + i * 0.44, -8.55)));
    return { frontUpper, frontGroundHouse, frontGroundShop, shopSign, card, metal, glassGroundHouse, glassGroundShop, glass2, glass3, glassBack, snow, garage, garageDoor };
  }, []);

  // Balusters (instanced) and cornice brackets.
  const balusterRef = useRef<THREE.InstancedMesh>(null);
  const bracketRef = useRef<THREE.InstancedMesh>(null);
  const balusterMats = useMemo(() => {
    const out: THREE.Matrix4[] = [];
    for (const y of [H, 2 * H]) {
      for (let x = x0 + 0.1; x < x1; x += 0.13) {
        if (y === H && x > -3.45 && x < -2.45) continue; // stair landing gap
        out.push(new THREE.Matrix4().makeTranslation(x, y + 0.5, zF + 1.38));
      }
      for (let z = zF + 0.12; z < zF + 1.35; z += 0.13) {
        out.push(new THREE.Matrix4().makeTranslation(x0 + 0.02, y + 0.5, z));
        out.push(new THREE.Matrix4().makeTranslation(x1 - 0.02, y + 0.5, z));
      }
    }
    return out;
  }, []);
  const bracketMats = useMemo(() => {
    const out: THREE.Matrix4[] = [];
    for (let x = x0 - 0.1; x <= x1 + 0.1; x += 0.62) out.push(new THREE.Matrix4().makeTranslation(x, roof - 0.12, zF + 0.3));
    return out;
  }, []);
  useInstances(balusterRef, balusterMats);
  useInstances(bracketRef, bracketMats);

  const sh = shadows;
  return (
    <group>
      <mesh geometry={geo.snow} material={m.snow} receiveShadow={sh} />
      <mesh geometry={geo.card} material={m.card} castShadow={sh} receiveShadow={sh} />
      <mesh geometry={geo.frontUpper} material={m.brick} castShadow={sh} receiveShadow={sh} />
      <mesh geometry={geo.frontGroundHouse} material={m.brickHouseGround} castShadow={sh} receiveShadow={sh} />
      <mesh geometry={geo.frontGroundShop} material={m.brickShopGround} castShadow={sh} receiveShadow={sh} />
      <mesh geometry={geo.shopSign} material={m.cardShop} />
      <mesh geometry={geo.metal} material={m.metal} castShadow={sh} />
      <mesh geometry={geo.glassGroundHouse} material={m.glassFloors[0]} />
      <mesh geometry={geo.glassGroundShop} material={m.glassShop} />
      <mesh geometry={geo.glass2} material={m.glassFloors[1]} />
      <mesh geometry={geo.glass3} material={m.glassFloors[2]} />
      <mesh geometry={geo.glassBack} material={m.glassBack} />
      <mesh geometry={geo.garage} material={m.plinth} castShadow={sh} receiveShadow={sh} />
      <mesh geometry={geo.garageDoor} material={m.card} />
      <instancedMesh ref={balusterRef} args={[undefined, undefined, balusterMats.length]} material={m.metal} castShadow={sh}>
        <boxGeometry args={[0.025, 1.0, 0.025]} />
      </instancedMesh>
      <instancedMesh ref={bracketRef} args={[undefined, undefined, bracketMats.length]} material={m.card}>
        <boxGeometry args={[0.16, 0.34, 0.5]} />
      </instancedMesh>
    </group>
  );
}
