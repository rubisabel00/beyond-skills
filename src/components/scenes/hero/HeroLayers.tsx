
"use client";

import Image from "next/image";
import dynamic from "next/dynamic";
import type { RefObject } from "react";

// Cargar el componente de disolución
const DissolveCharacter = dynamic(
  () =>
    import(
      "@/components/cinematic/transitions/DissolveCharacter"
    ),
  {
    ssr: false,
    loading: () => null,
  }
);

// Propiedades del componente
interface HeroLayersProps {
  dissolveProgress: RefObject<number>;
}

export default function HeroLayers({
  dissolveProgress,
}: HeroLayersProps) {
  return (
    <div
      aria-hidden="true"
      className="
        pointer-events-none
        absolute inset-0
        overflow-hidden
      "
    >

      {/* CAPA 01: Paisaje cinematográfico */}
      <div
        data-parallax-background
        className="absolute inset-0 z-0 scale-105"
      >
        <div
          data-mouse-background
          className="absolute inset-0"
        >
          <Image
            src="/images/hero/hero-background.webp"
            alt=""
            fill
            preload
            sizes="100vw"
            className="object-cover object-center"
          />
        </div>
      </div>

      {/* CAPA 02: Degradado de legibilidad */}
      <div
        className="absolute inset-0 z-[1]"
        style={{
          background: `
            linear-gradient(
              90deg,
              rgba(248,250,252,0.99) 0%,
              rgba(248,250,252,0.96) 18%,
              rgba(248,250,252,0.85) 32%,
              rgba(248,250,252,0.40) 52%,
              rgba(248,250,252,0.08) 72%,
              transparent 90%
            )
          `,
        }}
      />

      {/* CAPA 03: Iluminación ambiental */}
      <div
        data-parallax-glow
        className="absolute inset-0 z-[1]"
        style={{
          background: `
            radial-gradient(
              ellipse at 78% 45%,
              rgba(167,243,208,0.20),
              transparent 65%
            )
          `,
        }}
      />

      {/* CAPA 04: Personaje humano */}
      <div
        data-parallax-character
        className="
          absolute bottom-0 right-[3%]
          z-[2] hidden
          h-[88%] w-[58%]
          origin-bottom
          lg:block
        "
      >
        <div
          data-mouse-character
          className="relative h-full w-full"
        >

          {/* Imagen HTML original */}
          <div
            data-character-image
            className="absolute inset-0"
          >
            <Image
              src="/images/hero/hero-character.webp"
              alt=""
              fill
              loading="eager"
              fetchPriority="high"
              sizes="(min-width: 1024px) 58vw, 100vw"
              className="
                object-contain
                object-right-bottom
              "
            />
          </div>

          {/* Personaje WebGL con Dissolve Shader */}
          <div
            data-character-dissolve
            className="
              absolute inset-0
              opacity-0
              motion-reduce:hidden
            "
          >
            <DissolveCharacter
              progressRef={dissolveProgress}
            />
          </div>

        </div>
      </div>

      {/* CAPA 05: Iluminación cinematográfica */}
      <div
        className="
          pointer-events-none
          absolute inset-0 z-[3]
        "
        style={{
          background: `
            radial-gradient(
              ellipse at 68% 18%,
              rgba(255,255,230,0.12),
              transparent 35%
            ),
            radial-gradient(
              ellipse at 85% 65%,
              rgba(103,232,249,0.06),
              transparent 40%
            )
          `,
        }}
      />

      {/* CAPA 06: Degradado inferior */}
      <div
        className="
          absolute inset-x-0 bottom-0
          z-[3] h-28
        "
        style={{
          background: `
            linear-gradient(
              to top,
              rgba(248,250,252,0.60),
              transparent
            )
          `,
        }}
      />

    </div>
  );
}
