// High tier only: bloom limited to emissive windows, LEDs and lamps (luminance > 1,
// which only toneMapped:false emissive materials reach). No other post effects.
import { EffectComposer, Bloom as BloomFx } from '@react-three/postprocessing';

export default function Bloom() {
  return (
    <EffectComposer multisampling={4}>
      <BloomFx mipmapBlur luminanceThreshold={1.0} luminanceSmoothing={0.15} intensity={0.55} radius={0.6} />
    </EffectComposer>
  );
}
