// Generic low-poly devices (no logos, no trade dress), the signal props for
// chapter 3, the coverage volume for chapter 5. Scales and visibility follow
// sceneState(T) every rendered frame.
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import { useMemo, useRef } from 'react';
import type { Materials } from './materials.ts';
import { story } from '../state.ts';
import { sceneState } from '../shots.ts';
import { boxMM, merge } from './geometry.ts';
import { CABINET, CAMERA_AT, FIRE_PANEL, MAST, PHONE, READER, SENSORS, SMART, STATION } from './anchors.ts';
import type { StageData, Vec3 } from '../types.ts';

const S = 2.2; // devices are shown 2.2x true size so they read at maquette scale

type G = THREE.Group | null;
const setScale = (g: G, s: number) => {
  if (!g) return;
  const v = Math.max(0.0001, s);
  g.scale.setScalar(v);
  g.visible = s > 0.001;
};

function SensorMesh({ kind, m }: { kind: string; m: Materials }) {
  switch (kind) {
    case 'motion':
      return (<group scale={S}><mesh material={m.plastic}><boxGeometry args={[0.07, 0.11, 0.06]} /></mesh>
        <mesh material={m.deviceDark} position={[0.035, -0.01, 0]} rotation={[0, 0, -Math.PI / 2]}><sphereGeometry args={[0.025, 12, 8, 0, Math.PI]} /></mesh></group>);
    case 'glass':
    case 'water':
      return (<group scale={S} rotation={kind === 'glass' ? [0, 0, Math.PI / 2] : [0, 0, 0]}><mesh material={m.plastic}><cylinderGeometry args={[0.045, 0.05, 0.022, 20]} /></mesh></group>);
    case 'contact':
      return (<group scale={S}><mesh material={m.plastic} position={[-0.02, 0, 0]}><boxGeometry args={[0.018, 0.07, 0.02]} /></mesh><mesh material={m.plastic} position={[0.02, 0, 0]}><boxGeometry args={[0.018, 0.04, 0.02]} /></mesh></group>);
    case 'smoke':
      return (<group scale={S}><mesh material={m.plastic}><cylinderGeometry args={[0.1, 0.1, 0.035, 28]} /></mesh></group>);
    default: // co, gas, temp: small wall units
      return (<group scale={S}><mesh material={m.plastic}><boxGeometry args={[0.07, 0.1, 0.03]} /></mesh>
        <mesh material={m.deviceDark} position={[0, 0.02, 0.016]}><boxGeometry args={[0.04, 0.02, 0.004]} /></mesh></group>);
  }
}

function makeAppTexture(data: StageData, armed: boolean, brandName: string | null = null) {
  const c = document.createElement('canvas');
  c.width = 256; c.height = 512;
  const g = c.getContext('2d')!;
  g.fillStyle = '#F4F7FA'; g.fillRect(0, 0, 256, 512);
  g.fillStyle = '#1E2630'; g.font = '500 18px system-ui, sans-serif'; g.fillText(data.app.title, 22, 52);
  g.fillStyle = armed ? '#055BB0' : '#C9D3DE';
  g.beginPath(); g.arc(128, 190, 70, 0, Math.PI * 2); g.fill();
  g.fillStyle = '#FFFFFF'; g.fillRect(108, 172, 40, 34); g.strokeStyle = '#FFFFFF'; g.lineWidth = 7;
  g.beginPath(); g.arc(128, 172, 14, Math.PI, 0); g.stroke();
  g.fillStyle = '#1E2630'; g.font = '600 22px system-ui, sans-serif'; g.textAlign = 'center';
  g.fillText(armed ? data.app.armed : data.app.disarmed, 128, 300);
  if (brandName) {
    g.font = '400 16px system-ui, sans-serif'; g.fillStyle = '#055BB0';
    g.fillText(data.connected.replace('%s', brandName), 128, 328);
  }
  g.textAlign = 'left'; g.fillStyle = '#D5DEE8';
  for (let i = 0; i < 4; i++) g.fillRect(22, 340 + i * 36, 212, 22);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}

/** Spherical-sector coverage volume: horizontal fov h, vertical v (degrees), length L, apex at origin looking -z. */
export function coverageGeometry(h: number, v: number, L: number) {
  const hs = 24, vs = 6;
  const H = THREE.MathUtils.degToRad(h), V = THREE.MathUtils.degToRad(v);
  const pts: number[] = [];
  const dir = (a: number, b: number) => [L * Math.sin(a) * Math.cos(b), L * Math.sin(b), -L * Math.cos(a) * Math.cos(b)];
  const tri = (p: number[], q: number[], r: number[]) => pts.push(...p, ...q, ...r);
  const O = [0, 0, 0];
  for (let i = 0; i < hs; i++) {
    const a0 = -H / 2 + (H * i) / hs, a1 = -H / 2 + (H * (i + 1)) / hs;
    for (let j = 0; j < vs; j++) {
      const b0 = -V / 2 + (V * j) / vs, b1 = -V / 2 + (V * (j + 1)) / vs;
      tri(dir(a0, b0), dir(a1, b0), dir(a1, b1));
      tri(dir(a0, b0), dir(a1, b1), dir(a0, b1));
    }
    tri(O, dir(a0, -V / 2), dir(a1, -V / 2));
    tri(O, dir(a1, V / 2), dir(a0, V / 2));
  }
  for (let j = 0; j < vs; j++) {
    const b0 = -V / 2 + (V * j) / vs, b1 = -V / 2 + (V * (j + 1)) / vs;
    tri(O, dir(-H / 2, b1), dir(-H / 2, b0));
    tri(O, dir(H / 2, b0), dir(H / 2, b1));
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3));
  g.computeVertexNormals();
  return g;
}

function curve(points: Vec3[], sag = 0) {
  const v = points.map((p) => new THREE.Vector3(...p));
  const out: THREE.Vector3[] = [];
  for (let i = 0; i < v.length - 1; i++) {
    const a = v[i]!, b = v[i + 1]!;
    out.push(a);
    const mid = a.clone().lerp(b, 0.5);
    mid.y -= sag * a.distanceTo(b) * 0.08;
    out.push(mid);
  }
  out.push(v[v.length - 1]!);
  return new THREE.CatmullRomCurve3(out, false, 'centripetal');
}

export default function Devices({ m, data, shadows }: { m: Materials; data: StageData; shadows: boolean }) {
  const sensors = useRef<G[]>([]);
  const smart = useRef<G[]>([]);
  const business = useRef<G[]>([]);
  const signal = useRef<G>(null);
  const phone = useRef<G>(null);
  const cabinet = useRef<G>(null);
  const communicator = useRef<G>(null);
  const camera = useRef<G>(null);
  const frustum = useRef<THREE.Mesh>(null);
  const threadCell = useRef<THREE.Mesh>(null);
  const threadNet = useRef<THREE.Mesh>(null);
  const bead = useRef<THREE.Mesh>(null);
  const fireThreads = useRef<THREE.Group>(null);
  const screen = useRef<THREE.MeshBasicMaterial>(null);

  const appTex = useMemo(() => ({ off: makeAppTexture(data, false), on: makeAppTexture(data, true) }), [data]);
  const brandTex = useRef<{ name: string; tex: THREE.CanvasTexture } | null>(null);
  // Narrow lenses see farther; wide lenses cover more but nearer (true optics, simplified).
  const covs = useMemo(() => ({
    30: coverageGeometry(30, 18, 11),
    105: coverageGeometry(105, 58, 7.5),
    180: coverageGeometry(180, 90, 5),
  }) as Record<number, THREE.BufferGeometry>, []);

  const threads = useMemo(() => {
    const cell = curve([[-1, 9.9, 0], [17, 13.8, -12], [27, 3.3, 2], [10, 2.3, 9]], 1);
    const net = curve([[3.85, 0.2, -2.5], [12, 0.06, -1], [24.2, 0.2, 2]], 0);
    const fireUp = curve([[-1.6, 1.9, 1.1], [-1.6, 9.5, 1.1], [17, 13.8, -12]], 1);
    const fireNet = curve([[-1.6, 0.4, 1.1], [3.85, 0.15, -2.5], [24.2, 0.2, 2]], 0);
    const tube = (c: THREE.Curve<THREE.Vector3>, r = 0.035) => new THREE.TubeGeometry(c, 220, r, 6, false);
    return { cell, cellGeo: tube(cell), netGeo: tube(net, 0.045), fireUpGeo: tube(fireUp), fireNetGeo: tube(fireNet, 0.04) };
  }, []);

  const props = useMemo(() => {
    // Generic lattice mast with three antenna panels.
    const legs: THREE.BufferGeometry[] = [];
    for (let k = 0; k < 3; k++) {
      const a = (k / 3) * Math.PI * 2;
      const leg = new THREE.CylinderGeometry(0.06, 0.1, 13.5, 6);
      leg.translate(Math.cos(a) * 0.55, 6.75, Math.sin(a) * 0.55);
      legs.push(leg);
    }
    for (let y = 1; y < 13; y += 1.3) legs.push(boxMM(-0.6, y, -0.03, 0.6, y + 0.05, 0.03));
    for (let k = 0; k < 3; k++) {
      const p = boxMM(-0.15, 12.2, 0.6, 0.15, 13.6, 0.7);
      p.rotateY((k / 3) * Math.PI * 2);
      legs.push(p);
    }
    const mast = merge(legs);
    const station = merge([boxMM(-3, 0, -2, 3, 3, 2), boxMM(-3.1, 3, -2.1, 3.1, 3.2, 2.1)]);
    const stationGlass = merge([0, 1, 2, 3, 4].map((i) => boxMM(-2.6 + i * 1.1, 1.2, 2, -1.9 + i * 1.1, 2.2, 2.04)));
    return { mast, station, stationGlass };
  }, []);

  useFrame(({ clock }) => {
    const s = sceneState(story.T);
    SENSORS.forEach((_, i) => setScale(sensors.current[i] ?? null, s.sensors(i)));
    SMART.forEach((_, i) => setScale(smart.current[i] ?? null, s.smart(i)));
    [0, 1].forEach((i) => setScale(business.current[i] ?? null, s.business(i)));
    setScale(signal.current, s.signalProps);
    setScale(phone.current, s.phone);
    setScale(cabinet.current, s.panel > 0 && story.T < 4.5 ? s.panel : 0);
    if (communicator.current) {
      setScale(communicator.current, story.T < 4.5 ? s.panel : 0);
      const seat = story.brand ? story.seat : s.communicatorSeat;
      communicator.current.position.z = THREE.MathUtils.lerp(0.75, 0.08, seat);
    }
    setScale(camera.current, s.camera);
    if (frustum.current) {
      const g = covs[story.lens] ?? covs[105]!;
      if (frustum.current.geometry !== g) frustum.current.geometry = g;
      (frustum.current.material as THREE.MeshBasicMaterial).opacity = 0.16 * s.frustum;
      frustum.current.visible = s.frustum > 0.01;
    }
    // Threads draw on progressively.
    const drawn = (mesh: THREE.Mesh | null, k: number) => {
      if (!mesh) return;
      const count = mesh.geometry.index ? mesh.geometry.index.count : 0;
      mesh.geometry.setDrawRange(0, Math.floor(count * k / 6) * 6);
      mesh.visible = k > 0.001;
    };
    drawn(threadCell.current, s.threads);
    drawn(threadNet.current, s.threads * (story.power ? 1 : 0));
    if (bead.current) {
      bead.current.visible = s.threads > 0.99;
      const u = story.reduced ? 0.55 : (clock.elapsedTime * 0.12) % 1;
      bead.current.position.copy(threads.cell.getPointAt(u));
    }
    if (fireThreads.current) fireThreads.current.children.forEach((c) => drawn(c as THREE.Mesh, s.fireThreads * s.business(1)));
    if (screen.current) {
      if (story.brandName && story.seat > 0.95) {
        if (brandTex.current?.name !== story.brandName) {
          brandTex.current?.tex.dispose();
          brandTex.current = { name: story.brandName, tex: makeAppTexture(data, true, story.brandName) };
        }
        screen.current.map = brandTex.current.tex;
      } else screen.current.map = s.appArmed ? appTex.on : appTex.off;
    }
  });

  const sh = shadows;
  return (
    <group>
      {/* Entry keypad by the front door: its blue LED is the "system on" light of the nightfall. */}
      <group position={[-1.78, 1.45, 5.53]}>
        <mesh material={m.plastic}><boxGeometry args={[0.16, 0.24, 0.04]} /></mesh>
        <mesh material={m.led} position={[0, 0.07, 0.025]}><sphereGeometry args={[0.03, 12, 8]} /></mesh>
      </group>
      {SENSORS.map((d, i) => (
        <group key={d.kind} ref={(g) => { sensors.current[i] = g; }} position={d.at}>
          <SensorMesh kind={d.kind} m={m} />
        </group>
      ))}

      {/* Chapter 3: generic LTE mast, partner monitoring station, owner's phone, threads */}
      <group ref={signal}>
        <group position={MAST}>
          <mesh material={m.plinth} position={[0, -0.2, 0]}><boxGeometry args={[3, 0.4, 3]} /></mesh>
          <mesh geometry={props.mast} material={m.metal} castShadow={sh} />
        </group>
        <group position={STATION}>
          <mesh material={m.plinth} position={[0, -0.2, 0]}><boxGeometry args={[8, 0.4, 6]} /></mesh>
          <mesh geometry={props.station} material={m.card} castShadow={sh} receiveShadow={sh} />
          <mesh geometry={props.stationGlass} material={m.glassShop} />
        </group>
      </group>
      <group ref={phone} position={PHONE}>
        <mesh material={m.plinth} position={[0, -0.2, 0]}><boxGeometry args={[2.2, 0.4, 1.6]} /></mesh>
        <group rotation={[-0.25, -0.5, 0]} position={[0, 1.15, 0]}>
          <mesh material={m.deviceDark}><boxGeometry args={[0.95, 1.9, 0.08]} /></mesh>
          <mesh position={[0, 0, 0.045]}>
            <planeGeometry args={[0.86, 1.72]} />
            <meshBasicMaterial ref={screen} map={appTex.off} toneMapped={false} />
          </mesh>
        </group>
        <mesh material={m.metal} position={[0, 0.25, -0.25]} rotation={[0.4, -0.5, 0]}><boxGeometry args={[0.5, 0.5, 0.06]} /></mesh>
      </group>
      <mesh ref={threadCell} geometry={threads.cellGeo} material={m.thread} />
      <mesh ref={threadNet} geometry={threads.netGeo} material={m.thread} />
      <mesh ref={bead} material={m.bead}><sphereGeometry args={[0.16, 16, 12]} /></mesh>

      {/* Chapter 4: an existing (generic) panel cabinet and the communicator sliding in */}
      <group ref={cabinet} position={CABINET}>
        <mesh material={m.device}><boxGeometry args={[0.55, 0.7, 0.14]} /></mesh>
        <mesh material={m.deviceDark} position={[0, 0.12, 0.072]}><boxGeometry args={[0.4, 0.08, 0.005]} /></mesh>
      </group>
      <group ref={communicator} position={[CABINET[0] + 0.3, CABINET[1] - 0.27, CABINET[2] + 0.08]}>
        <mesh material={m.plastic}><boxGeometry args={[0.22, 0.14, 0.06]} /></mesh>
        <mesh material={m.led} position={[0.08, 0.04, 0.032]}><sphereGeometry args={[0.012, 8, 6]} /></mesh>
        <mesh material={m.deviceDark} position={[-0.06, 0.12, 0]}><cylinderGeometry args={[0.008, 0.008, 0.12, 6]} /></mesh>
      </group>

      {/* Chapter 5: generic bullet camera on the back wall, coverage volume */}
      <group ref={camera} position={CAMERA_AT}>
        <group rotation={[-0.42, -0.35, 0]}>
          <mesh material={m.plastic} rotation={[Math.PI / 2, 0, 0]} scale={S}><cylinderGeometry args={[0.04, 0.045, 0.16, 16]} /></mesh>
          <mesh material={m.deviceDark} position={[0, 0, -0.18]} rotation={[Math.PI / 2, 0, 0]} scale={S}><cylinderGeometry args={[0.03, 0.03, 0.01, 16]} /></mesh>
          <mesh ref={frustum} geometry={covs[105]} material={m.coverage} position={[0, 0, -0.2]} />
        </group>
        <mesh material={m.plastic} position={[0, 0.12, 0.12]} scale={S}><boxGeometry args={[0.05, 0.1, 0.05]} /></mesh>
      </group>

      {/* Chapter 6: smart-home devices on the ground floor */}
      {SMART.map((d, i) => (
        <group key={d.kind} ref={(g) => { smart.current[i] = g; }} position={d.at}>
          {d.kind === 'touch' && (<group scale={S}><mesh material={m.plastic}><boxGeometry args={[0.2, 0.14, 0.02]} /></mesh>
            <mesh position={[0, 0, 0.011]}><planeGeometry args={[0.17, 0.11]} /><meshBasicMaterial color="#9CC2F2" toneMapped={false} /></mesh></group>)}
          {d.kind === 'thermostat' && (<group scale={S} rotation={[Math.PI / 2, 0, 0]}><mesh material={m.plastic}><cylinderGeometry args={[0.05, 0.05, 0.025, 24]} /></mesh></group>)}
          {d.kind === 'lights' && (<group>{[[0, 0, 0], [0, 0, -5.7]].map((o, k) => (
            <group key={k} position={o as Vec3}><mesh material={m.metal} position={[0, 0.15, 0]}><cylinderGeometry args={[0.01, 0.01, 0.3, 4]} /></mesh>
              <mesh material={m.lamp}><cylinderGeometry args={[0.28, 0.32, 0.06, 24]} /></mesh></group>))}</group>)}
          {d.kind === 'garage' && (<mesh material={m.led} position={[0, 1.05, -0.02]}><boxGeometry args={[0.5, 0.05, 0.02]} /></mesh>)}
          {d.kind === 'doorbell' && (<group scale={S}><mesh material={m.deviceDark}><boxGeometry args={[0.04, 0.12, 0.025]} /></mesh>
            <mesh material={m.led} position={[0, -0.03, 0.013]}><circleGeometry args={[0.01, 12]} /></mesh></group>)}
          {d.kind === 'flood' && (<group scale={S}><mesh material={m.plastic}><cylinderGeometry args={[0.05, 0.055, 0.025, 20]} /></mesh></group>)}
        </group>
      ))}

      {/* Chapter 7: access reader at the shop door, fire panel with dual-path threads */}
      <group ref={(g) => { business.current[0] = g; }} position={READER}>
        <group scale={S}><mesh material={m.deviceDark}><boxGeometry args={[0.05, 0.1, 0.02]} /></mesh>
          <mesh material={m.led} position={[0, 0.035, 0.011]}><circleGeometry args={[0.006, 10]} /></mesh></group>
      </group>
      <group ref={(g) => { business.current[1] = g; }} position={FIRE_PANEL}>
        <mesh material={m.device}><boxGeometry args={[0.6, 0.8, 0.14]} /></mesh>
        <mesh material={m.amber} position={[-0.18, 0.28, 0.072]}><circleGeometry args={[0.025, 12]} /></mesh>
        <mesh material={m.deviceDark} position={[0, 0.05, 0.072]}><boxGeometry args={[0.42, 0.14, 0.005]} /></mesh>
      </group>
      <group ref={fireThreads}>
        <mesh geometry={threads.fireUpGeo} material={m.thread} />
        <mesh geometry={threads.fireNetGeo} material={m.thread} />
      </group>
    </group>
  );
}
