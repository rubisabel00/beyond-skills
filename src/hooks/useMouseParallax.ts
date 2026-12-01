
"use client";

import { useEffect, type RefObject } from "react";
import gsap from "gsap";

export function useMouseParallax(
  container: RefObject<HTMLElement | null>
) {

  useEffect(() => {

    const element = container.current;

    if (!element) return;

    const media = gsap.matchMedia();

    media.add(
      "(min-width: 1024px) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
      () => {

        const background =
          element.querySelector(
            "[data-mouse-background]"
          );

        const character =
          element.querySelector(
            "[data-mouse-character]"
          );

        const energy =
          element.querySelector(
            "[data-mouse-energy]"
          );

        if (
          !background ||
          !character ||
          !energy
        ) return;

        const bgX = gsap.quickTo(
          background, "x",
          { duration: 1.2, ease: "power3.out" }
        );

        const bgY = gsap.quickTo(
          background, "y",
          { duration: 1.2, ease: "power3.out" }
        );

        const charX = gsap.quickTo(
          character, "x",
          { duration: 1, ease: "power3.out" }
        );

        const charY = gsap.quickTo(
          character, "y",
          { duration: 1, ease: "power3.out" }
        );

        const energyX = gsap.quickTo(
          energy, "x",
          { duration: 0.8, ease: "power3.out" }
        );

        const energyY = gsap.quickTo(
          energy, "y",
          { duration: 0.8, ease: "power3.out" }
        );

        const onMove = (
          event: PointerEvent
        ) => {

          const rect =
            element.getBoundingClientRect();

          const x =
            ((event.clientX - rect.left)
              / rect.width - 0.5) * 2;

          const y =
            ((event.clientY - rect.top)
              / rect.height - 0.5) * 2;

          bgX(x * 10);
          bgY(y * 7);

          charX(x * 22);
          charY(y * 12);

          energyX(x * 32);
          energyY(y * 20);
        };

        const onLeave = () => {
          bgX(0);
          bgY(0);
          charX(0);
          charY(0);
          energyX(0);
          energyY(0);
        };

        element.addEventListener(
          "pointermove", onMove
        );

        element.addEventListener(
          "pointerleave", onLeave
        );

        return () => {
          element.removeEventListener(
            "pointermove", onMove
          );

          element.removeEventListener(
            "pointerleave", onLeave
          );

          gsap.killTweensOf([
            background,
            character,
            energy,
          ]);

          gsap.set([
            background,
            character,
            energy,
          ], {
            clearProps: "transform",
          });
        };
      }
    );

    return () => media.revert();

  }, [container]);
}
