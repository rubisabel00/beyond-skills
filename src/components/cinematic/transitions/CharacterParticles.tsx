
"use client";

import {
  useMemo,
  useRef,
  type RefObject,
} from "react";

import { useFrame } from "@react-three/fiber";

import * as THREE from "three";

import {
  sampleImagePixels,
} from "@/utils/particles/sampleImagePixels";

import {
  morphVertexShader,
} from "@/shaders/morph/morph.vertex";

import {
  morphFragmentShader,
} from "@/shaders/morph/morph.fragment";

interface CharacterParticlesProps {
  image: HTMLImageElement;

  progressRef: RefObject<number>;

  width: number;
  height: number;

  count?: number;
}

export default function CharacterParticles({
  image,
  progressRef,
  width,
  height,
  count = 8000,
}: CharacterParticlesProps) {

  // Referencia directa al material
  const materialRef =
    useRef<THREE.ShaderMaterial>(null);

  // Generar posiciones iniciales
  const particles = useMemo(() => {

    return sampleImagePixels(
      image,
      count
    );

  }, [image, count]);

  // Valores iniciales del shader
  const uniforms = useMemo(() => ({

    uProgress: {
      value: 0,
    },

    uEdgeWidth: {
      value: 0.045,
    },

    uPixelRatio: {
      value: 1,
    },

    uSpread: {
      value: 0.85,
    },

  }), []);

  // Actualizar uniforms por fotograma
  useFrame(({ gl }) => {

    const material =
      materialRef.current;

    if (!material) return;

    material.uniforms.uProgress.value =
      THREE.MathUtils.clamp(
        progressRef.current,
        0,
        1
      );

    material.uniforms.uPixelRatio.value =
      gl.getPixelRatio();
  });

  return (
    <points
      position={[0, 0, 0.02]}
      scale={[width, height, 1]}
      frustumCulled={false}
      renderOrder={2}
    >

      <bufferGeometry>

        {/* Posiciones iniciales */}
        <bufferAttribute
          attach="attributes-position"
          args={[
            particles.positions,
            3,
          ]}
        />

        {/* Variaciones individuales */}
        <bufferAttribute
          attach="attributes-aSeed"
          args={[
            particles.seeds,
            1,
          ]}
        />

        {/* Tamaño de las partículas */}
        <bufferAttribute
          attach="attributes-aSize"
          args={[
            particles.sizes,
            1,
          ]}
        />

      </bufferGeometry>

      {/* Material GLSL */}
      <shaderMaterial
        ref={materialRef}
        uniforms={uniforms}
        vertexShader={morphVertexShader}
        fragmentShader={morphFragmentShader}
        transparent
        depthWrite={false}
        depthTest={false}
        toneMapped={false}
        blending={THREE.NormalBlending}
      />

    </points>
  );
}
