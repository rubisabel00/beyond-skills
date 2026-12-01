
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { RefObject } from "react";

gsap.registerPlugin(ScrollTrigger);

export function createHeroTimeline(
  container: HTMLElement,
  dissolveProgress: RefObject<number>
) {
  const select = gsap.utils.selector(container);

  // Controlador de la disolución
  const dissolve = {
    value: 0,
  };

  // Reiniciar el progreso
  dissolveProgress.current = 0;

  // Línea de tiempo cinematográfica
  const timeline = gsap.timeline({
    defaults: {
      ease: "none",
    },

    scrollTrigger: {
      id: "hero-cinematic-transition",

      trigger: container,

      start: "top top",

      end: () =>
        `+=${window.innerHeight * 2.5}`,

      pin: true,

      pinSpacing: true,

      scrub: 1,

      anticipatePin: 1,

      invalidateOnRefresh: true,

      markers: false,
    },
  });

  // 00. Establecer estados iniciales
  timeline.set(
    select("[data-character-image]"),
    {
      opacity: 1,
    },
    0
  );

  timeline.set(
    select("[data-character-dissolve]"),
    {
      opacity: 0,
    },
    0
  );

  timeline.set(
    select("[data-scene-transition]"),
    {
      opacity: 0,
    },
    0
  );

  // 01. Desvanecer los textos
  timeline.to(
    select("[data-parallax-content]"),
    {
      y: -80,
      autoAlpha: 0,
      duration: 0.25,
      ease: "power2.inOut",
    },
    0.05
  );

  // 02. Ocultar el indicador inferior
  timeline.to(
    select("[data-scroll-indicator]"),
    {
      autoAlpha: 0,
      duration: 0.15,
    },
    0
  );

  // 03. Acercamiento cinematográfico
  timeline.to(
  select("[data-parallax-character]"),
  {
    scale: 1.35,

    x: "-22vw",
    y: "2vh",

    transformOrigin: "75% 25%",

    duration: 0.35,

    ease: "power2.inOut",
  },
  0.10
);

  // 04. Movimiento del paisaje
  timeline.to(
    select("[data-parallax-background]"),
    {
      scale: 1.25,
      y: 45,
      duration: 0.8,
      ease: "none",
    },
    0
  );

  // 05. Expandir las ondas de energía
  timeline.to(
  select("[data-parallax-energy]"),
  {
    scale: 1.15,

    x: "-18vw",
    y: "-3vh",

    rotation: 5,

    duration: 0.45,

    ease: "power2.inOut",
  },
  0.20
);

  // 06. Reducir iluminación ambiental
  timeline.to(
    select("[data-parallax-glow]"),
    {
      opacity: 0.4,
      duration: 0.6,
    },
    0.15
  );

  // 07. Mostrar el personaje WebGL
  timeline.set(
    select("[data-character-dissolve]"),
    {
      opacity: 1,
    },
    0.45
  );

  // 08. Ocultar la imagen HTML original
  timeline.set(
    select("[data-character-image]"),
    {
      opacity: 0,
    },
    0.45
  );

  // 09. Disolver el personaje mediante GLSL
  timeline.to(
    dissolve,
    {
      value: 1,

      duration: 0.42,

      ease: "none",

      onUpdate: () => {
        dissolveProgress.current =
          dissolve.value;
      },
    },
    0.46
  );

  // 10. Desvanecer las ondas de energía
  timeline.to(
  select("[data-parallax-energy]"),
  {
    autoAlpha: 0,
    duration: 0.25,
    ease: "power2.inOut",
  },
  0.48
);

  // 11. Transición luminosa hacia escena 02
  timeline.to(
    select("[data-scene-transition]"),
    {
      opacity: 1,

      duration: 0.12,

      ease: "power2.inOut",
    },
    0.95
  );

  return timeline;
}
