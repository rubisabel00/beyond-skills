
"use client";

import { useEffect, useState } from "react";
import { Canvas } from "@react-three/fiber";

import EnergyWaves from "@/components/scenes/hero/EnergyWaves";
import AmbientParticles from "@/components/scenes/hero/AmbientParticles";
import CinematicEffects from "./CinematicEffects";

export default function CinematicCanvas() {
  const [reducedMotion, setReducedMotion] = useState(true);

  useEffect(() => {
    const media = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    const update = () => {
      setReducedMotion(media.matches);
    };

    update();

    media.addEventListener("change", update);

    return () => {
      media.removeEventListener("change", update);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none h-full w-full"
    >
      <Canvas
        dpr={[1, 1.5]}
        frameloop={reducedMotion ? "demand" : "always"}
        camera={{
          position: [0, 0, 8],
          fov: 45,
        }}
        gl={{
          alpha: true,
          antialias: true,
          powerPreference: "high-performance",
        }}
        fallback={<div />}
      >
        <ambientLight intensity={1.5} />

        <group
          position={[0, -0.3, 0]}
          rotation={[0, 0, -0.25]}
        >
          <EnergyWaves
            reducedMotion={reducedMotion}
          />

          <AmbientParticles
            count={500}
            reducedMotion={reducedMotion}
          />
        </group>
        <CinematicEffects />
      </Canvas>
    </div>
  );
}
