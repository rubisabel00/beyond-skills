
"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

import {
  particlesVertexShader,
} from "@/shaders/particles/particles.vertex";

import {
  particlesFragmentShader,
} from "@/shaders/particles/particles.fragment";

interface AmbientParticlesProps {
  count?: number;
  reducedMotion?: boolean;
}

export default function AmbientParticles({
  count = 350,
  reducedMotion = false,
}: AmbientParticlesProps) {

  // Referencia directa al material de Three.js
  const materialRef =
    useRef<THREE.ShaderMaterial>(null);

  // Atributos de las partículas
  const attributes = useMemo(() => {

    const positions =
      new Float32Array(count * 3);

    const sizes =
      new Float32Array(count);

    const phases =
      new Float32Array(count);

    for (let i = 0; i < count; i++) {

      positions[i * 3] =
        Math.sin(i * 127.1) * 4;

      positions[i * 3 + 1] =
        Math.cos(i * 311.7) * 3;

      positions[i * 3 + 2] =
        Math.sin(i * 74.7) * 3;

      sizes[i] =
        2 + (((i * 37) % 100) / 100) * 9;

      phases[i] =
        i * 2.399963;
    }

    return {
      positions,
      sizes,
      phases,
    };

  }, [count]);

  // Valores iniciales del shader
  const uniforms = useMemo(() => ({
    uTime: { value: 0 },
    uPixelRatio: { value: 1 },
  }), []);

  // Actualización del material en cada fotograma
  useFrame(({ clock, gl }) => {

    const material = materialRef.current;

    if (!material) return;

    material.uniforms.uPixelRatio.value =
      gl.getPixelRatio();

    material.uniforms.uTime.value =
      reducedMotion
        ? 0
        : clock.elapsedTime;
  });

  return (
    <points>

      <bufferGeometry>

        <bufferAttribute
          attach="attributes-position"
          args={[attributes.positions, 3]}
        />

        <bufferAttribute
          attach="attributes-aSize"
          args={[attributes.sizes, 1]}
        />

        <bufferAttribute
          attach="attributes-aPhase"
          args={[attributes.phases, 1]}
        />

      </bufferGeometry>

      <shaderMaterial
        ref={materialRef}
        uniforms={uniforms}
        vertexShader={particlesVertexShader}
        fragmentShader={particlesFragmentShader}
        transparent
        depthWrite={false}
        toneMapped={false}
      />

    </points>
  );
}
