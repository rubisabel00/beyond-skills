
"use client";

import { useRef } from "react";
import dynamic from "next/dynamic";

import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import HeroContent from "./HeroContent";
import { ArrowDown } from "lucide-react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const CinematicCanvas = dynamic(
  () => import("@/components/cinematic/CinematicCanvas"),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-full items-center justify-center">
        <div className="aspect-square w-2/3 rounded-full bg-gradient-to-br from-green-100 to-cyan-100" />
      </div>
    ),
  }
);

export default function HeroScene() {
  const container = useRef<HTMLElement>(null);
  const visual = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const media = gsap.matchMedia();

      media.add(
        "(prefers-reduced-motion: no-preference)",
        () => {
          const timeline = gsap.timeline();

          timeline
            .from("[data-reveal]", {
              y: 35,
              opacity: 0,
              duration: 1.1,
              stagger: 0.18,
              ease: "power3.out",
            })
            .from(
              visual.current,
              {
                scale: 0.85,
                opacity: 0,
                duration: 1.8,
                ease: "power3.out",
              },
              0
            );

          gsap.to(visual.current, {
            y: 100,
            scale: 1.12,
            ease: "none",
            scrollTrigger: {
              trigger: container.current,
              start: "top top",
              end: "bottom top",
              scrub: true,
            },
          });
        }
      );

      return () => media.revert();
    },
    { scope: container }
  );

  return (
    <section
      id="inicio"
      ref={container}
      className="relative flex min-h-[100svh] items-center overflow-hidden pt-[88px]"
      style={{
        background: `
          radial-gradient(
            ellipse at 80% 40%,
            #D1FAE5 0%,
            #EAF4FA 38%,
            #F8FAFC 75%
          )
        `,
      }}
    >
      <div className="relative mx-auto grid w-full max-w-[1680px] items-center gap-8 px-6 py-16 lg:grid-cols-2 lg:px-12">

        <HeroContent />

        <div
          ref={visual}
          className="relative h-[360px] w-full lg:h-[650px]"
        >
          <CinematicCanvas />
        </div>

      </div>

      <a
        href="#potencial"
        className="absolute bottom-6 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2"
      >
        <span className="text-center text-[10px] font-medium uppercase tracking-[0.2em] text-[#475569]">
          Desplaza para explorar
        </span>

        <ArrowDown
          size={20}
          className="text-[#15803D]"
        />
      </a>
    </section>
  );
}
