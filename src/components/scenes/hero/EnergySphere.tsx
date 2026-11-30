
"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface EnergySphereProps {
  reducedMotion: boolean;
}

export default function EnergySphere({
  reducedMotion,
}: EnergySphereProps) {
  const groupRef = useRef<THREE.Group>(null!);

  const particles = useMemo(() => {
    const count = 1200;
    const positions = new Float32Array(count * 3);

    for (let i = 0; i < count; i++) {
      const phi = Math.acos(1 - (2 * (i + 0.5)) / count);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      const radius = 1.65;

      positions[i * 3] =
        radius * Math.sin(phi) * Math.cos(theta);

      positions[i * 3 + 1] =
        radius * Math.sin(phi) * Math.sin(theta);

      positions[i * 3 + 2] =
        radius * Math.cos(phi);
    }

    return positions;
  }, []);

  useFrame(({ clock }, delta) => {
    if (!groupRef.current || reducedMotion) return;

    const time = clock.getElapsedTime();

    groupRef.current.rotation.y += delta * 0.15;
    groupRef.current.rotation.x += delta * 0.04;

    groupRef.current.position.y =
      Math.sin(time * 0.7) * 0.08;
  });

  return (
    <group ref={groupRef}>

      {/* Esfera principal */}
      <mesh>
        <sphereGeometry args={[1.5, 48, 48]} />

        <meshPhysicalMaterial
          color="#A7F3D0"
          metalness={0.1}
          roughness={0.25}
          transparent
          opacity={0.22}
          clearcoat={1}
        />
      </mesh>

      {/* Estructura de conexiones */}
      <mesh>
        <icosahedronGeometry args={[1.53, 3]} />

        <meshBasicMaterial
          color="#15803D"
          wireframe
          transparent
          opacity={0.15}
        />
      </mesh>

      {/* Partículas */}
      <points>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[particles, 3]}
          />
        </bufferGeometry>

        <pointsMaterial
          color="#0891B2"
          size={0.025}
          transparent
          opacity={0.8}
          sizeAttenuation
        />
      </points>

      {/* Anillos orbitales */}
      {Array.from({ length: 4 }).map((_, index) => (
        <mesh
          key={index}
          rotation={[
            index * Math.PI / 4,
            Math.PI / 5,
            index * 0.3,
          ]}
        >
          <torusGeometry
            args={[1.95 + index * 0.12, 0.012, 16, 120]}
          />

          <meshStandardMaterial
            color={index % 2 === 0 ? "#39A900" : "#0891B2"}
            emissive={index % 2 === 0 ? "#15803D" : "#0891B2"}
            emissiveIntensity={0.35}
            transparent
            opacity={0.65}
          />
        </mesh>
      ))}
    </group>
  );
}
