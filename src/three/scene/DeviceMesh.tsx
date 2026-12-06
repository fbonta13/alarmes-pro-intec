// Generic device meshes for the configurator (no logos, no trade dress), shown 2.2x true size.
import type { Materials } from './materials.ts';

const S = 2.2;

export default function DeviceMesh({ kind, m }: { kind: string; m: Materials }) {
  switch (kind) {
    case 'motion':
      return (<group scale={S}><mesh material={m.plastic}><boxGeometry args={[0.07, 0.11, 0.06]} /></mesh>
        <mesh material={m.deviceDark} position={[0.035, -0.01, 0]} rotation={[0, 0, -Math.PI / 2]}><sphereGeometry args={[0.025, 12, 8, 0, Math.PI]} /></mesh></group>);
    case 'glass':
      return (<group scale={S} rotation={[0, 0, Math.PI / 2]}><mesh material={m.plastic}><cylinderGeometry args={[0.045, 0.05, 0.022, 20]} /></mesh></group>);
    case 'flood':
      return (<group scale={S}><mesh material={m.plastic}><cylinderGeometry args={[0.05, 0.055, 0.025, 20]} /></mesh></group>);
    case 'contact':
      return (<group scale={S}><mesh material={m.plastic} position={[-0.02, 0, 0]}><boxGeometry args={[0.018, 0.07, 0.02]} /></mesh>
        <mesh material={m.plastic} position={[0.02, 0, 0]}><boxGeometry args={[0.018, 0.04, 0.02]} /></mesh></group>);
    case 'smoke':
    case 'co':
      return kind === 'smoke'
        ? (<group scale={S}><mesh material={m.plastic}><cylinderGeometry args={[0.1, 0.1, 0.035, 28]} /></mesh></group>)
        : (<group scale={S}><mesh material={m.plastic}><boxGeometry args={[0.07, 0.1, 0.03]} /></mesh>
          <mesh material={m.deviceDark} position={[0, 0.02, 0.016]}><boxGeometry args={[0.04, 0.02, 0.004]} /></mesh></group>);
    case 'temp':
      return (<group scale={S}><mesh material={m.plastic}><boxGeometry args={[0.06, 0.06, 0.025]} /></mesh></group>);
    case 'valve':
      return (<group scale={S}><mesh material={m.metal} rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[0.02, 0.02, 0.2, 10]} /></mesh>
        <mesh material={m.plastic} position={[0, 0.05, 0]}><boxGeometry args={[0.08, 0.07, 0.06]} /></mesh></group>);
    case 'communicator':
      return (<group>
        <mesh material={m.device}><boxGeometry args={[0.55, 0.7, 0.14]} /></mesh>
        <mesh material={m.plastic} position={[0.3, -0.27, 0.16]}><boxGeometry args={[0.22, 0.14, 0.06]} /></mesh>
        <mesh material={m.led} position={[0.38, -0.23, 0.19]}><sphereGeometry args={[0.012, 8, 6]} /></mesh>
      </group>);
    case 'panel':
      return (<group scale={S}><mesh material={m.plastic}><boxGeometry args={[0.2, 0.14, 0.02]} /></mesh>
        <mesh position={[0, 0, 0.011]}><planeGeometry args={[0.17, 0.11]} /><meshBasicMaterial color="#9CC2F2" toneMapped={false} /></mesh></group>);
    case 'thermostat':
      return (<group scale={S} rotation={[Math.PI / 2, 0, 0]}><mesh material={m.plastic}><cylinderGeometry args={[0.05, 0.05, 0.025, 24]} /></mesh></group>);
    case 'doorbell':
      return (<group scale={S}><mesh material={m.deviceDark}><boxGeometry args={[0.04, 0.12, 0.025]} /></mesh>
        <mesh material={m.led} position={[0, -0.03, 0.013]}><circleGeometry args={[0.01, 12]} /></mesh></group>);
    case 'camera':
      return (<group rotation={[-0.42, 0, 0]}><mesh material={m.plastic} rotation={[Math.PI / 2, 0, 0]} scale={S}><cylinderGeometry args={[0.04, 0.045, 0.16, 16]} /></mesh>
        <mesh material={m.deviceDark} position={[0, 0, -0.18]} rotation={[Math.PI / 2, 0, 0]} scale={S}><cylinderGeometry args={[0.03, 0.03, 0.01, 16]} /></mesh></group>);
    case 'garage':
      return (<mesh material={m.led} position={[0, 1.05, -0.02]}><boxGeometry args={[0.5, 0.05, 0.02]} /></mesh>);
    case 'reader':
      return (<group scale={S}><mesh material={m.deviceDark}><boxGeometry args={[0.05, 0.1, 0.02]} /></mesh>
        <mesh material={m.led} position={[0, 0.035, 0.011]}><circleGeometry args={[0.006, 10]} /></mesh></group>);
    case 'firePanel':
      return (<group><mesh material={m.device}><boxGeometry args={[0.6, 0.8, 0.14]} /></mesh>
        <mesh material={m.amber} position={[-0.18, 0.28, 0.072]}><circleGeometry args={[0.025, 12]} /></mesh></group>);
    default:
      return null;
  }
}
