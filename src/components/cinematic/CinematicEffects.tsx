"use client";

import {
  Bloom,
  EffectComposer,
} from "@react-three/postprocessing";

export default function CinematicEffects() {
  return (
    <EffectComposer multisampling={0}>
      <Bloom
        intensity={0.45}
        luminanceThreshold={1.1}
        luminanceSmoothing={0.4}
        mipmapBlur
        radius={0.45}
      />
    </EffectComposer>
  );
}