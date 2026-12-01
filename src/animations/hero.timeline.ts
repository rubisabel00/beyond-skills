
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function createHeroTimeline(
  container: HTMLElement
) {
  const select = gsap.utils.selector(container);

  const timeline = gsap.timeline({
    defaults: {
      ease: "none",
    },

    scrollTrigger: {
      id: "hero-cinematic-transition",

      trigger: container,

      start: "top top",

      end: () =>
        `+=${window.innerHeight * 2}`,

      pin: true,

      pinSpacing: true,

      scrub: 1,

      anticipatePin: 1,

      invalidateOnRefresh: true,

      markers: false,
    },
  });

  // 01. Desvanecer los textos
  timeline.to(
    select("[data-parallax-content]"),
    {
      y: -80,
      autoAlpha: 0,
      duration: 0.27,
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

  // 03. Acercamiento al personaje
  timeline.to(
    select("[data-parallax-character]"),
    {
      scale: 1.65,
      x: "-12vw",
      y: "8vh",

      transformOrigin: "50% 20%",

      duration: 0.60,
      ease: "power2.inOut",
    },
    0.12
  );

  // 04. Movimiento del paisaje
  timeline.to(
    select("[data-parallax-background]"),
    {
      scale: 1.25,
      y: 45,
      duration: 0.8,
    },
    0
  );

  // 05. Expandir la energía
  timeline.to(
    select("[data-parallax-energy]"),
    {
      scale: 1.4,
      x: "-5vw",
      rotation: 8,
      duration: 0.55,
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

  // 07. Desvanecer el personaje
  timeline.to(
    select("[data-parallax-character]"),
    {
      autoAlpha: 0,
      duration: 0.27,
      ease: "power2.inOut",
    },
    0.65
  );

  // 08. Desvanecer las ondas
  timeline.to(
    select("[data-parallax-energy]"),
    {
      autoAlpha: 0,
      duration: 0.25,
    },
    0.68
  );

  // 09. Transición hacia la escena 02
  timeline.to(
    select("[data-scene-transition]"),
    {
      opacity: 1,
      duration: 0.28,
      ease: "power2.inOut",
    },
    0.72
  );

  return timeline;
}
