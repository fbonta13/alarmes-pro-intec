// /concevoir: the plex with its upper floors lifted off; suggested devices appear in place.
import * as THREE from 'three';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { ContactShadows } from '@react-three/drei';
import { useEffect, useMemo, useRef } from 'react';
import Plex from './scene/Plex.tsx';
import Lights from './scene/Lights.tsx';
import DeviceMesh from './scene/DeviceMesh.tsx';
import { makeClip, makeMaterials, COLORS } from './scene/materials.ts';
import { CONFIG_SPOTS, type Property } from './scene/configAnchors.ts';
import { framed } from './shots.ts';
import type { Vec3 } from './types.ts';

export interface ConfigState { property: Property; devices: string[]; names: Record<string, string>; reduced: boolean }

const H = 3.1;

const BIG = 1.7; // devices are shown larger here than on the homepage, so they read in the overview

/** Name labels for placed devices; a label that would overlap an earlier one is hidden. */
function useLabels(root: HTMLElement) {
  const layer = useMemo(() => {
    const l = document.createElement('div');
    l.className = 'stage-labels';
    l.setAttribute('aria-hidden', 'true');
    root.appendChild(l);
    return l;
  }, [root]);
  useEffect(() => () => layer.remove(), [layer]);
  const els = useRef<Record<string, HTMLDivElement>>({});
  const get = (key: string) => {
    if (!els.current[key]) {
      const el = document.createElement('div');
      el.className = 'lbl';
      el.appendChild(document.createElement('span'));
      layer.appendChild(el);
      els.current[key] = el;
    }
    return els.current[key]!;
  };
  return { get, all: els };
}

function Scene({ state, labelRoot }: { state: React.RefObject<ConfigState>; labelRoot: HTMLElement }) {
  const labels = useLabels(labelRoot);
  const v = useMemo(() => new THREE.Vector3(), []);
  const clip = useMemo(makeClip, []);
  const m = useMemo(() => makeMaterials(clip), [clip]);
  const { camera, size, invalidate } = useThree();
  const groups = useRef<Record<string, THREE.Group | null>>({});
  const scales = useRef<Record<string, number>>({});
  const target = useMemo(() => new THREE.Vector3(), []);

  useFrame(() => {
    const s = state.current!;
    const floor = s.property === 'condo' ? H : 0;
    // Lift off everything above the shown floor; shop front for a business.
    clip.y.constant = floor + 2.85;
    const wipe = s.property === 'business' ? 3.3 : 0;
    clip.wipeHouse.constant = -wipe;
    clip.wipeShop.constant = wipe;
    m.glassFloors.forEach((g) => (g.emissiveIntensity = 0.5));
    m.glassShop.emissiveIntensity = 1.1;

    const shot = framed({ pos: [9.5, 14 + floor, 14], target: [-0.6, 0.6 + floor, 0] }, size.width / Math.max(1, size.height));
    camera.position.set(...shot.pos);
    target.set(...shot.target);
    camera.lookAt(target);

    let moving = false;
    for (const key of Object.keys(CONFIG_SPOTS)) {
      const want = s.devices.includes(key) ? 1 : 0;
      const cur = scales.current[key] ?? 0;
      const next = s.reduced ? want : cur + (want - cur) * 0.18;
      const v = Math.abs(want - next) < 0.01 ? want : next;
      if (v !== want) moving = true;
      scales.current[key] = v;
      const g = groups.current[key];
      if (g) { g.visible = v > 0.01; g.scale.setScalar(Math.max(0.0001, v)); }
    }
    if (moving) invalidate();

    // Labels: first spot of each placed device.
    const placed: { x0: number; y0: number; x1: number; y1: number }[] = [];
    for (const key of Object.keys(CONFIG_SPOTS)) {
      const el = labels.all.current[key];
      const on = s.devices.includes(key) && (scales.current[key] ?? 0) > 0.6;
      if (!on) { if (el) el.style.opacity = '0'; continue; }
      const spot = CONFIG_SPOTS[key]![0]!;
      const p = spot.interior && s.property === 'condo' ? [spot.at[0], spot.at[1] + H, spot.at[2]] : spot.at;
      v.set(p[0]!, p[1]!, p[2]!).project(camera);
      const x = (v.x * 0.5 + 0.5) * size.width, y = (-v.y * 0.5 + 0.5) * size.height;
      const lab = labels.get(key);
      const text = s.names[key] ?? key;
      const span = lab.firstChild as HTMLSpanElement;
      if (span.textContent !== text) span.textContent = text;
      const flip = x > size.width * 0.6;
      lab.classList.toggle('flip', flip);
      const w = text.length * 7.6 + 20;
      const box = flip ? { x0: x - 18 - w, y0: y - 44, x1: x - 18, y1: y - 18 } : { x0: x + 18, y0: y - 44, x1: x + 18 + w, y1: y - 18 };
      const clash = placed.some((b) => !(box.x1 < b.x0 || box.x0 > b.x1 || box.y1 < b.y0 || box.y0 > b.y1));
      const inside = box.x0 > 0 && box.x1 < size.width && box.y0 > 0 && v.z < 1;
      lab.style.opacity = !clash && inside ? '1' : '0';
      lab.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
      if (!clash && inside) placed.push(box);
    }
  });

  const floorOf = (p: Vec3, interior: boolean, prop: Property): Vec3 => (interior && prop === 'condo' ? [p[0], p[1] + H, p[2]] : p);

  return (
    <>
      <color attach="background" args={[COLORS.sky]} />
      <Lights shadows={false} />
      <Plex m={m} shadows={false} />
      <ContactShadows position={[0, 0.002, -0.5]} scale={[20, 26]} resolution={512} blur={2.4} opacity={0.42} far={10} frames={1} color="#08245C" />
      {Object.entries(CONFIG_SPOTS).map(([key, spots]) => (
        <group key={key} ref={(g) => { groups.current[key] = g; }} visible={false}>
          {spots.map((sp, i) => (
            <SpotAt key={i} state={state} at={sp.at} interior={sp.interior} floorOf={floorOf}>
              <group scale={BIG}><DeviceMesh kind={sp.kind} m={m} /></group>
            </SpotAt>
          ))}
        </group>
      ))}
    </>
  );
}

/** Each device is scaled around its own position, so it grows in place. */
function SpotAt({ state, at, interior, floorOf, children }: {
  state: React.RefObject<ConfigState>; at: Vec3; interior: boolean;
  floorOf: (p: Vec3, interior: boolean, prop: Property) => Vec3; children: React.ReactNode;
}) {
  const ref = useRef<THREE.Group>(null);
  useFrame(() => {
    if (!ref.current) return;
    const p = floorOf(at, interior, state.current!.property);
    ref.current.position.set(...p);
    const parent = ref.current.parent;
    // Undo the parent's uniform scale on position so devices grow where they sit.
    const k = parent ? parent.scale.x : 1;
    ref.current.position.multiplyScalar(1 / Math.max(0.0001, k));
  });
  return <group ref={ref}>{children}</group>;
}

function Invalidate({ subscribe }: { subscribe: (fn: () => void) => () => void }) {
  const { invalidate } = useThree();
  useEffect(() => subscribe(() => invalidate()), [subscribe, invalidate]);
  return null;
}

export default function ConfigStage({ state, subscribe, onReady, labelRoot }: {
  state: React.RefObject<ConfigState>; subscribe: (fn: () => void) => () => void; onReady: () => void; labelRoot: HTMLElement;
}) {
  return (
    <Canvas
      flat
      dpr={[1, 1.75]}
      frameloop="demand"
      gl={{ antialias: true, alpha: false, localClippingEnabled: true } as never}
      camera={{ fov: 28, near: 0.5, far: 200, position: [12, 14, 16] }}
      onCreated={({ gl }) => { gl.localClippingEnabled = true; requestAnimationFrame(onReady); }}
      aria-hidden="true"
    >
      <Scene state={state} labelRoot={labelRoot} />
      <Invalidate subscribe={subscribe} />
    </Canvas>
  );
}
