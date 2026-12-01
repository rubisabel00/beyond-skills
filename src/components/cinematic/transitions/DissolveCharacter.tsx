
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

interface DissolveCharacterProps {
  progressRef: RefObject<number>;
}

// Plano tridimensional del personaje
function CharacterPlane({
  progressRef,
}: DissolveCharacterProps) {

  // Referencia al material
  const materialRef =
    useRef<THREE.ShaderMaterial>(null);

  // Cargar textura original
  const originalTexture = useTexture(
    "/images/hero/hero-character.webp"
  );

  // Crear una copia independiente de la textura
  const texture = useMemo(() => {

    const clonedTexture =
      originalTexture.clone();

    clonedTexture.colorSpace =
      THREE.SRGBColorSpace;

    clonedTexture.needsUpdate = true;

    return clonedTexture;

  }, [originalTexture]);

  // Liberar la copia al desmontar el componente
  useEffect(() => {

    return () => {
      texture.dispose();
    };

  }, [texture]);

  // Obtener las dimensiones del viewport
  const viewport = useThree(
    (state) => state.viewport
  );

  // Obtener la imagen original
  const image =
    texture.image as HTMLImageElement;

  // Obtener las dimensiones de la imagen
  const imageWidth =
    image.naturalWidth || image.width;

  const imageHeight =
    image.naturalHeight || image.height;

  // Calcular la relación de aspecto
  const imageAspect =
    imageWidth / imageHeight;

  // Conservar las proporciones originales
  const height = Math.min(
    viewport.height,
    viewport.width / imageAspect
  );

  const width =
    height * imageAspect;

  // Alinear hacia la derecha
  const positionX =
    (viewport.width - width) / 2;

  // Alinear hacia abajo
  const positionY =
    -(viewport.height - height) / 2;

  // Valores iniciales del shader
  const uniforms = useMemo(
    () => ({

      uTexture: {
        value: texture,
      },

      uProgress: {
        value: 0,
      },

      uEdgeWidth: {
        value: 0.035,
      },

      uEdgeColor: {
        value: new THREE.Color("#5EEAD4"),
      },

    }),
    [texture]
  );

  // Actualizar el progreso en cada fotograma
  useFrame(() => {

    const material = materialRef.current;

    if (!material) return;

    material.uniforms.uProgress.value =
      THREE.MathUtils.clamp(
        progressRef.current,
        0,
        1
      );

  });

  return (
    <mesh
      position={[
        positionX,
        positionY,
        0,
      ]}
    >

      {/* Geometría del personaje */}
      <planeGeometry
        args={[width, height]}
      />

      {/* Material personalizado GLSL */}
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
  );
}

// Componente principal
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
