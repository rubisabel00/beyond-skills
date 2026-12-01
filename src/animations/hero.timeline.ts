
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function createHeroTimeline(
  container: HTMLElement
) {
  const timeline = gsap.timeline({
    scrollTrigger: {
      trigger: container,
      start: "top top",
      end: "bottom top",
      scrub: 1.2,
    },
  });

  // Movimiento del paisaje
  timeline.to(
    container.querySelectorAll(
      "[data-parallax-background]"
    ),
    {
      scale: 1.15,
      y: 40,
      ease: "none",
    },
    0
  );

  // Movimiento del personaje
  timeline.to(
    container.querySelectorAll(
      "[data-parallax-character]"
    ),
    {
      scale: 1.12,
      y: 80,
      ease: "none",
    },
    0
  );

  // Movimiento de las ondas
  timeline.to(
    container.querySelectorAll(
      "[data-parallax-energy]"
    ),
    {
      y: 120,
      scale: 1.12,
      rotation: 8,
      ease: "none",
    },
    0
  );

  // Movimiento de la iluminación
  timeline.to(
    container.querySelectorAll(
      "[data-parallax-glow]"
    ),
    {
      opacity: 0.4,
      scale: 1.1,
      ease: "none",
    },
    0
  );

  // Movimiento del contenido
  timeline.to(
    container.querySelectorAll(
      "[data-parallax-content]"
    ),
    {
      y: -80,
      ease: "none",
    },
    0
  );

  return timeline;
}
