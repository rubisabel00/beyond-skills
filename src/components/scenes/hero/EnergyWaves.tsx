"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

import { energyVertexShader } from "@/shaders/energy/energy.vertex";

import { energyFragmentShader } from "@/shaders/energy/energy.fragment";

interface EnergyWavesProps {
  reducedMotion?: boolean;
}

export default function EnergyWaves({
  reducedMotion = false,
}: EnergyWavesProps) {
  const group = useRef<THREE.Group>(null!);

  const waves = useMemo(() => {
    return Array.from({ length: 3 }, (_, index) => {
      const points: THREE.Vector3[] = [];

      for (let i = 0; i <= 200; i++) {
        const progress = i / 200;

        const angle = progress * Math.PI * 3.2 + index * 0.35;

        const radius = 2 + index * 0.18;

        points.push(
          new THREE.Vector3(
            Math.cos(angle) * radius,

            -1.5 + progress * 2.7 + Math.sin(angle * 2) * 0.18,

            Math.sin(angle) * radius * 0.6,
          ),
        );
      }

      return {
        curve: new THREE.CatmullRomCurve3(points, false),

        uniforms: {
          uTime: { value: 0 },

          uColor: {
            value: new THREE.Color(index % 2 === 0 ? "#39A900" : "#22D3EE"),
          },
        },
      };
    });
  }, []);

  useFrame(({ clock }) => {
    if (reducedMotion) return;

    const time = clock.elapsedTime;

    waves.forEach((wave) => {
      wave.uniforms.uTime.value = time;
    });

    if (group.current) {
      group.current.rotation.y = Math.sin(time * 0.3) * 0.18;

      group.current.position.y = Math.sin(time * 0.5) * 0.05;
    }
  });

  return (
    <group ref={group}>
      {waves.map((wave, index) => (
        <group key={index}>
          {/* Halo exterior */}
          <mesh>
            <tubeGeometry args={[wave.curve, 200, 0.025, 8, false]} />

            <meshBasicMaterial
              color={index % 2 === 0 ? "#86EFAC" : "#67E8F9"}
              transparent
              opacity={0.08}
              depthWrite={false}
            />
          </mesh>

          {/* Corriente de energía */}
          <mesh>
            <tubeGeometry args={[wave.curve, 200, 0.009, 8, false]} />

            <shaderMaterial
              uniforms={wave.uniforms}
              vertexShader={energyVertexShader}
              fragmentShader={energyFragmentShader}
              transparent
              depthWrite={false}
              toneMapped={false}
              blending={THREE.AdditiveBlending}
            />
          </mesh>
        </group>
      ))}
    </group>
  );
}
