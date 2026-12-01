"use client";

import { useRef } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";

import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { ArrowDown } from "lucide-react";

import HeroContent from "./HeroContent";
import HeroLayers from "./HeroLayers";
import { useMouseParallax } from "@/hooks/useMouseParallax";

import { createHeroTimeline } from "@/animations/hero.timeline";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const CinematicCanvas = dynamic(
  () => import("@/components/cinematic/CinematicCanvas"),
  {
    ssr: false,
    loading: () => <div />,
  },
);

export default function HeroScene() {
  const container = useRef<HTMLElement>(null);
  useMouseParallax(container);

  useGSAP(
    () => {
      if (!container.current) return;

      const media = gsap.matchMedia();

      media.add("(prefers-reduced-motion: no-preference)", () => {
        if (!container.current) return;

        // Animaciones de entrada
        const intro = gsap.timeline({
          defaults: {
            ease: "power3.out",
          },
        });

        intro
          .from("[data-parallax-background]", {
            opacity: 0,
            duration: 1.4,
          })
          .from(
            "[data-parallax-character]",
            {
              x: 80,
              opacity: 0,
              duration: 1.6,
            },
            0.2,
          )
          .from(
            "[data-reveal]",
            {
              y: 30,
              opacity: 0,
              duration: 0.9,
              stagger: 0.15,
            },
            0.3,
          )
          .from(
            "[data-parallax-energy]",
            {
              opacity: 0,
              duration: 1.5,
            },
            0.8,
          );
      });

      // Parallax únicamente en escritorio
      media.add(
        "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
        () => {
          if (!container.current) return;

          createHeroTimeline(container.current);
        },
      );

      return () => {
        media.revert();
      };
    },
    {
      scope: container,
    },
  );

  return (
    <section
      id="inicio"
      ref={container}
      className="
        relative isolate flex
        min-h-[100svh] items-center
        overflow-hidden bg-[#F8FAFC]
        pt-[88px]
      "
    >
      {/* Paisaje y personaje de escritorio */}
      <HeroLayers />

      {/* Efectos tridimensionales */}
      <div
        data-parallax-energy
        className="
    pointer-events-none absolute
    bottom-0 right-0 z-[4]
    hidden h-full w-[60%]
    lg:block
  "
      >
        <div data-mouse-energy className="relative h-full w-full">
          <CinematicCanvas />
        </div>
      </div>

      {/* Contenido principal */}
      <div
        className="
          relative z-10 mx-auto grid
          w-full max-w-[1680px]
          items-center gap-8
          px-6 pb-24 pt-12
          lg:grid-cols-2
          lg:px-12 lg:py-20
        "
      >
        <div data-parallax-content>
          <HeroContent />
        </div>

        {/* Personaje para dispositivos móviles */}
        <div
          className="
            relative mx-auto h-[400px]
            w-full max-w-[500px]
            lg:hidden
          "
        >
          <Image
            src="/images/hero/hero-character.webp"
            alt=""
            fill
            sizes="(max-width: 1023px) 100vw, 1px"
            className="object-contain object-bottom"
          />

          <div
            className="
              pointer-events-none
              absolute inset-0
            "
          >
            <CinematicCanvas />
          </div>
        </div>

        {/* Espacio reservado para el personaje */}
        <div className="hidden lg:block" />
      </div>

      {/* Indicador inferior */}
      <a
        href="#potencial"
        className="
          absolute bottom-6 left-1/2
          z-20 flex -translate-x-1/2
          flex-col items-center gap-3
        "
      >
        <span
          className="
            whitespace-nowrap text-center
            text-[10px] font-semibold
            uppercase tracking-[0.2em]
            text-[#475569]
          "
        >
          Desplaza para explorar
        </span>

        <span
          className="
            flex h-10 w-10 items-center
            justify-center rounded-full
            border border-[#15803D]/30
            bg-white/70 backdrop-blur-md
          "
        >
          <ArrowDown size={20} className="text-[#15803D]" />
        </span>
      </a>
    </section>
  );
}
