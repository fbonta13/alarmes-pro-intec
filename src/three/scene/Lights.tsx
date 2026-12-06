// Authored lighting shared by the homepage stage and the configurator:
// cool moon key from upper left, faint sky fill, rim, and warm window spill.
import type * as THREE from 'three';
import { COLORS } from './materials.ts';

export default function Lights({ shadows, spill }: { shadows: boolean; spill?: React.Ref<THREE.PointLight> }) {
  return (
    <>
      <hemisphereLight args={['#FFFFFF', '#C6D1E0', 1.25]} />
      <directionalLight
        position={[-14, 22, 16]}
        intensity={2.5}
        color="#E4ECFF"
        castShadow={shadows}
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
      <pointLight ref={spill} position={[0, 1.6, 8]} intensity={6} distance={9} decay={2} color={COLORS.warm} />
    </>
  );
}
