
"use client";

import {
  Suspense,
  useEffect,
  useMemo,
  useRef,
  type RefObject,
} from "react";

import {
  Canvas,
  useFrame,
  useThree,
} from "@react-three/fiber";

import { useTexture } from "@react-three/drei";

import * as THREE from "three";

import {
  dissolveVertexShader,
} from "@/shaders/dissolve/dissolve.vertex";

import {
  dissolveFragmentShader,
} from "@/shaders/dissolve/dissolve.fragment";

import CharacterParticles from "./CharacterParticles";

interface DissolveCharacterProps {
  progressRef: RefObject<number>;
}

// Personaje y sistema de partículas
function CharacterPlane({
  progressRef,
}: DissolveCharacterProps) {

  const materialRef =
    useRef<THREE.ShaderMaterial>(null);

  // Textura original
  const originalTexture = useTexture(
    "/images/hero/hero-character.webp"
  );

  // Copia independiente de la textura
  const texture = useMemo(() => {

    const clonedTexture =
      originalTexture.clone();

    clonedTexture.colorSpace =
      THREE.SRGBColorSpace;

    clonedTexture.needsUpdate = true;

    return clonedTexture;

  }, [originalTexture]);

  // Liberar recursos
  useEffect(() => {

    return () => {
      texture.dispose();
    };

  }, [texture]);

  // Dimensiones del entorno 3D
  const viewport = useThree(
    (state) => state.viewport
  );

  // Imagen original
  const image =
    texture.image as HTMLImageElement;

  const imageWidth =
    image.naturalWidth || image.width;

  const imageHeight =
    image.naturalHeight || image.height;

  const imageAspect =
    imageWidth / imageHeight;

  // Conservar la relación de aspecto
  const height = Math.min(
    viewport.height,
    viewport.width / imageAspect
  );

  const width =
    height * imageAspect;

  // Posición del personaje
  const positionX =
    (viewport.width - width) / 2;

  const positionY =
    -(viewport.height - height) / 2;

  // Uniforms de disolución
  const uniforms = useMemo(() => ({

    uTexture: {
      value: texture,
    },

    uProgress: {
      value: 0,
    },

    uEdgeWidth: {
      value: 0.045,
    },

    uEdgeColor: {
      value: new THREE.Color("#34D399"),
    },

  }), [texture]);

  // Actualizar disolución
  useFrame(() => {

    const material =
      materialRef.current;

    if (!material) return;

    material.uniforms.uProgress.value =
      THREE.MathUtils.clamp(
        progressRef.current,
        0,
        1
      );
  });

  return (
    <group
      position={[
        positionX,
        positionY,
        0,
      ]}
    >

      {/* CAPA 01: Personaje */}
      <mesh renderOrder={1}>

        <planeGeometry
          args={[width, height]}
        />

        <shaderMaterial
          ref={materialRef}
          uniforms={uniforms}
          vertexShader={dissolveVertexShader}
          fragmentShader={dissolveFragmentShader}
          transparent
          depthWrite={false}
          toneMapped={false}
        />

      </mesh>

      {/* CAPA 02: Emisión de partículas */}
      <CharacterParticles
        image={image}
        progressRef={progressRef}
        width={width}
        height={height}
        count={12000}
      />

    </group>
  );
}

// Canvas principal de disolución
export default function DissolveCharacter({
  progressRef,
}: DissolveCharacterProps) {

  return (
    <div
      aria-hidden="true"
      className="
        pointer-events-none
        absolute inset-0
      "
    >

      <Canvas
        orthographic

        resize={{
          offsetSize: true,
          scroll: false,
        }}

        dpr={[1, 1.5]}

        camera={{
          position: [0, 0, 5],
          zoom: 100,
          near: 0.1,
          far: 100,
        }}

        gl={{
          alpha: true,
          antialias: true,
          powerPreference: "high-performance",
        }}

        fallback={<div />}
      >

        <Suspense fallback={null}>

          <CharacterPlane
            progressRef={progressRef}
          />

        </Suspense>

      </Canvas>

    </div>
  );
}
