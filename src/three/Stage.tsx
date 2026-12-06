import * as THREE from 'three';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { ContactShadows } from '@react-three/drei';
import { Suspense, lazy, useEffect, useMemo, useRef, useState } from 'react';
import Plex from './scene/Plex.tsx';
import Devices from './scene/Devices.tsx';
import { makeClip, makeMaterials, COLORS, type Clip, type Materials } from './scene/materials.ts';
import { framed, sceneState, shotAt } from './shots.ts';
import { story, subscribe } from './state.ts';
import { createLabels } from './labels.ts';
import type { StageData, Tier } from './types.ts';

const Bloom = lazy(() => import('./Bloom.tsx'));

/** Applies camera shot, section cuts, window lights and the LED every rendered frame. */
function Director({ clip, m, onShot }: { clip: Clip; m: Materials; onShot: (i: string) => void }) {
  const { camera, size } = useThree();
  const target = useMemo(() => new THREE.Vector3(), []);
  const last = useRef('');
  useFrame(() => {
    const raw = shotAt(story.T, story.reduced);
    const aspect = size.width / Math.max(1, size.height);
    // shots are pulled back to suit the stage aspect
    const shot = framed(raw, aspect);
    camera.position.set(...shot.pos);
    target.set(...shot.target);
    camera.lookAt(target);
    const key = shot.pos.join(',');
    if (key !== last.current) { onShot(key); last.current = key; }

    const s = sceneState(story.T);
    clip.x.constant = s.cutX;
    clip.y.constant = s.cutY;
    const wipe = s.shop * 3.3;
    clip.wipeHouse.constant = -wipe; // keeps y >= wipe
    clip.wipeShop.constant = wipe; // keeps y <= wipe

    // Nightfall: windows dim floor by floor, then the blue LED comes on.
    const k = story.intro;
    const dim = (start: number, end: number) => THREE.MathUtils.lerp(1.6, end, THREE.MathUtils.clamp((k - start) / 0.35, 0, 1));
    const out = story.power ? 1 : 0;
    m.glassFloors[0]!.emissiveIntensity = dim(0.05, 0.08) * out;
    m.glassFloors[1]!.emissiveIntensity = dim(0.3, 0.0) * out;
    m.glassFloors[2]!.emissiveIntensity = dim(0.55, 0.55) * out;
    m.glassShop.emissiveIntensity = 1.1 * out;
    const ledOn = THREE.MathUtils.clamp((k - 0.85) / 0.15, 0, 1);
    m.led.color.set(COLORS.led).multiplyScalar(0.2 + 2.8 * ledOn);
  });
  return null;
}

/** Calls invalidate() on store changes and while something animates (frameloop="demand"). */
function Invalidator() {
  const { invalidate } = useThree();
  useEffect(() => {
    let raf = 0;
    const loop = () => {
      const s = sceneState(story.T);
      const animating = story.intro < 1 || (!story.reduced && s.threads > 0.99);
      if (animating) invalidate();
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    const off = subscribe(() => invalidate());
    return () => { cancelAnimationFrame(raf); off(); };
  }, [invalidate]);
  return null;
}

/**
 * Measures real rendering speed AFTER shaders are compiled and a short warm-up,
 * using the median of 60 frame intervals (one slow frame can't skew it).
 */
function Probe({ onResult }: { onResult: (fps: number) => void }) {
  const { gl, scene, camera, invalidate } = useThree();
  const phase = useRef<'compile' | 'warm' | 'measure' | 'done'>('compile');
  const warmUntil = useRef(0);
  const last = useRef(0);
  const samples = useRef<number[]>([]);
  useEffect(() => {
    let raf = 0;
    let cancelled = false;
    (async () => {
      try { await gl.compileAsync(scene, camera); } catch { /* older drivers: compile happens on first frames */ }
      if (cancelled) return;
      phase.current = 'warm';
      warmUntil.current = performance.now() + 700;
      const tick = () => {
        if (cancelled || phase.current === 'done') return;
        invalidate();
        raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    })();
    return () => { cancelled = true; cancelAnimationFrame(raf); };
  }, [gl, scene, camera, invalidate]);
  useFrame(() => {
    if (phase.current === 'compile' || phase.current === 'done') return;
    const now = performance.now();
    if (document.hidden) { last.current = 0; return; } // background tab: rAF is throttled, don't count it
    if (phase.current === 'warm') {
      if (now >= warmUntil.current) { phase.current = 'measure'; last.current = now; }
      return;
    }
    if (last.current) samples.current.push(now - last.current);
    last.current = now;
    if (samples.current.length >= 60) {
      phase.current = 'done';
      const sorted = [...samples.current].sort((x, y) => x - y);
      onResult(1000 / sorted[30]!);
    }
  });
  return null;
}

function Labels({ root, data }: { root: HTMLElement; data: StageData }) {
  const { camera, size } = useThree();
  const labels = useMemo(() => createLabels(root, data), [root, data]);
  useEffect(() => () => labels.dispose(), [labels]);
  useFrame(() => labels.update(camera, size.width, size.height, story.T));
  return null;
}

function Ready({ onReady }: { onReady: () => void }) {
  const fired = useRef(false);
  useFrame(() => { if (!fired.current) { fired.current = true; requestAnimationFrame(onReady); } });
  return null;
}

export interface StageProps {
  data: StageData;
  tier: Tier;
  labelRoot: HTMLElement;
  onReady: () => void;
  onDemote: (t: Tier, fps: number) => void;
  onProbe?: (tier: Tier, fps: number) => void;
  onShot: () => void;
  probe: boolean;
}

export default function Stage({ data, tier: initialTier, labelRoot, onReady, onDemote, onProbe, onShot, probe }: StageProps) {
  const [tier, setTier] = useState<Tier>(initialTier);
  const [probeRun, setProbeRun] = useState(0);
  const high = tier === 'high';
  const clip = useMemo(makeClip, []);
  const m = useMemo(() => makeMaterials(clip), [clip]);
  useEffect(() => () => {
    Object.values(m).flat().forEach((mat) => {
      const x = mat as THREE.Material & { map?: THREE.Texture; normalMap?: THREE.Texture };
      x.map?.dispose(); x.normalMap?.dispose(); x.dispose?.();
    });
  }, [m]);

  return (
    <Canvas
      flat
      shadows={high ? 'soft' : false}
      dpr={[1, high ? 2 : 1.5]}
      frameloop="demand"
      gl={{ antialias: true, powerPreference: 'high-performance', alpha: false, localClippingEnabled: true } as never}
      camera={{ fov: 28, near: 0.5, far: 200, position: [12, 3, 21] }}
      onCreated={({ gl }) => { gl.localClippingEnabled = true; }}
      aria-hidden="true"
    >
      <color attach="background" args={[COLORS.sky]} />
      {/* Authored lighting: cool moon key from upper left, faint sky fill, warm window spill. */}
      <hemisphereLight args={['#A9BCE6', '#2A4F9A', 0.9]} />
      <directionalLight
        position={[-14, 22, 16]}
        intensity={2.6}
        color="#DDE6FF"
        castShadow={high}
        shadow-mapSize={[2048, 2048]}
        shadow-camera-left={-16}
        shadow-camera-right={16}
        shadow-camera-top={16}
        shadow-camera-bottom={-16}
        shadow-camera-near={1}
        shadow-camera-far={70}
        shadow-bias={-0.0004}
        shadow-normalBias={0.02}
      />
      <directionalLight position={[18, 8, -10]} intensity={0.55} color="#B8C8EE" />
      <directionalLight position={[10, 6, 20]} intensity={0.45} color="#FFE6C8" />
      <pointLight position={[0, 1.6, 8]} intensity={6} distance={9} decay={2} color={COLORS.warm} />
      <Plex m={m} shadows={high} />
      <Devices m={m} data={data} shadows={high} />
      <ContactShadows position={[0, 0.002, -0.5]} scale={[20, 26]} resolution={high ? 1024 : 512} blur={2.4} opacity={0.42} far={10} frames={1} color="#08245C" />
      <Director clip={clip} m={m} onShot={onShot} />
      <Invalidator />
      <Labels root={labelRoot} data={data} />
      <Ready onReady={onReady} />
      {probe && probeRun < 3 && (
        <Probe
          key={`${tier}-${probeRun}`}
          onResult={(fps) => {
            onProbe?.(tier, fps);
            // Step down one tier at a time; posters only if the mid tier is also too slow.
            if (tier === 'high' && fps < 48) { setTier('mid'); onDemote('mid', fps); setProbeRun((n) => n + 1); }
            else if (tier === 'mid' && fps < 24) onDemote('low', fps);
          }}
        />
      )}
      {high && (
        <Suspense fallback={null}>
          <Bloom />
        </Suspense>
      )}
    </Canvas>
  );
}
