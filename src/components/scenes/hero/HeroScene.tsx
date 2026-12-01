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

import SceneTransition from "@/components/cinematic/transitions/SceneTransition";

import { createHeroTimeline } from "@/animations/hero.timeline";

import { useMouseParallax } from "@/hooks/useMouseParallax";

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
  const dissolveProgress = useRef(0);

  useMouseParallax(container);

  useGSAP(
    () => {
      const element = container.current;

      if (!element) return;

      const media = gsap.matchMedia();

      // Animaciones de entrada
      media.add("(prefers-reduced-motion: no-preference)", () => {
        const intro = gsap.timeline({
          defaults: {
            ease: "power3.out",
          },
        });

        intro.from("[data-reveal]", {
          y: 30,
          opacity: 0,
          duration: 0.9,
          stagger: 0.12,
        });
      });

      // Transición cinematográfica en escritorio
      media.add(
        "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
        () => {
          createHeroTimeline(element, dissolveProgress);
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
        min-h-[100svh]
        items-center overflow-hidden
        bg-[#F8FAFC]
        pt-[88px]
      "
    >
      {/* CAPA 01: Paisaje y personaje */}
      <HeroLayers dissolveProgress={dissolveProgress}
/>

      {/* CAPA 02: Energía tridimensional */}
      <div
        data-parallax-energy
        className="
          pointer-events-none
          absolute bottom-0 right-0
          z-[4] hidden
          h-full w-[60%]
          lg:block
        "
      >
        <div data-mouse-energy className="relative h-full w-full">
          <CinematicCanvas />
        </div>
      </div>

      {/* CAPA 03: Contenido HTML */}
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

        {/* Personaje móvil */}
        <div
          className="
            relative mx-auto
            h-[400px] w-full
            max-w-[500px]
            lg:hidden
          "
        >
          <Image
            src="/images/hero/hero-character.webp"
            alt=""
            fill
            loading="eager"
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

        <div className="hidden lg:block" />
      </div>

      {/* CAPA 04: Transición */}
      <SceneTransition />

      {/* Indicador de desplazamiento */}
      <a
        data-scroll-indicator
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
            flex h-10 w-10
            items-center justify-center
            rounded-full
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
