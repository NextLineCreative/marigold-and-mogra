"use client";

import { useLenis } from "lenis/react";
import { useReducedMotion } from "motion/react";
import { useCallback } from "react";

/**
 * Returns a function that scrolls to a hash target or element, routed through
 * Lenis when available and snapping instantly when reduced motion is requested.
 */
export function useScrollTo() {
  const lenis = useLenis();
  const prefersReduced = useReducedMotion();

  return useCallback(
    (target: string | HTMLElement, offset = 0) => {
      if (lenis) {
        lenis.scrollTo(target, {
          offset,
          immediate: Boolean(prefersReduced),
          duration: prefersReduced ? 0 : 1.2,
        });
        return;
      }
      const el =
        typeof target === "string" ? document.querySelector(target) : target;
      el?.scrollIntoView({ behavior: prefersReduced ? "auto" : "smooth" });
    },
    [lenis, prefersReduced],
  );
}
