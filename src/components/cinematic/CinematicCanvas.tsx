
"use client";

import { useEffect, useState } from "react";
import { Canvas } from "@react-three/fiber";
import EnergySphere from "@/components/scenes/hero/EnergySphere";

export default function CinematicCanvas() {
  const [reducedMotion, setReducedMotion] = useState(true);

  useEffect(() => {
    const media = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    const update = () => setReducedMotion(media.matches);

    update();

    media.addEventListener("change", update);

    return () => {
      media.removeEventListener("change", update);
    };
  }, []);

  return (
    <div aria-hidden="true" className="h-full w-full">

      <Canvas
        dpr={[1, 1.5]}
        frameloop={reducedMotion ? "demand" : "always"}
        camera={{
          position: [0, 0, 7],
          fov: 45,
        }}
        gl={{
          alpha: true,
          antialias: true,
        }}
        fallback={
          <div className="flex h-full items-center justify-center">
            <div className="aspect-square w-2/3 rounded-full bg-gradient-to-br from-green-100 via-emerald-200 to-cyan-200" />
          </div>
        }
      >
        <ambientLight intensity={1.6} />

        <directionalLight
          position={[5, 5, 5]}
          intensity={2.5}
          color="#FFFFFF"
        />

        <pointLight
          position={[-3, 2, 2]}
          intensity={8}
          color="#39A900"
        />

        <pointLight
          position={[3, -2, 2]}
          intensity={6}
          color="#0891B2"
        />

        <EnergySphere reducedMotion={reducedMotion} />
      </Canvas>
    </div>
  );
}
