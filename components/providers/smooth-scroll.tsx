"use client";

import { ReactLenis } from "lenis/react";
import type { LenisRef } from "lenis/react";
import { useCallback, useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { useReducedMotion } from "motion/react";
import { frame, cancelFrame } from "motion/react";

/**
 * Smooth-scroll root. Lenis drives buttery wheel/touch scrolling and powers the
 * vine's draw-on-scroll. We sync Lenis to Framer Motion's frameloop so scroll
 * progress and Lenis stay on the same clock (no double RAF, no jitter).
 *
 * When the visitor prefers reduced motion we hand control back to the native
 * scroller: no smoothing, no lerp, programmatic jumps are instant.
 */
export function SmoothScroll({ children }: { children: React.ReactNode }) {
  const prefersReduced = useReducedMotion();
  const lenisRef = useRef<LenisRef>(null);
  const pathname = usePathname();

  useEffect(() => {
    function update(data: { timestamp: number }) {
      lenisRef.current?.lenis?.raf(data.timestamp);
    }
    frame.update(update, true);
    return () => cancelFrame(update);
  }, []);

  // Route hash navigation (e.g. /#roots, /packages#the-bouquet) through Lenis.
  // A native hash jump would otherwise be pulled back by Lenis's own target.
  const goToHash = useCallback((immediate: boolean) => {
    const hash = window.location.hash;
    if (hash.length < 2) return;
    const el = document.getElementById(decodeURIComponent(hash.slice(1)));
    const lenis = lenisRef.current?.lenis;
    if (el && lenis) lenis.scrollTo(el, { offset: 0, immediate });
  }, []);

  // Initial load + every route change (covers cross-page hash links).
  useEffect(() => {
    let raf2 = 0;
    const raf1 = requestAnimationFrame(() => {
      raf2 = requestAnimationFrame(() => goToHash(true));
    });
    return () => {
      cancelAnimationFrame(raf1);
      cancelAnimationFrame(raf2);
    };
  }, [pathname, goToHash]);

  // Same-page hash changes (e.g. footer link while already on the journey).
  useEffect(() => {
    const onHashChange = () => goToHash(false);
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, [goToHash]);

  return (
    <ReactLenis
      root
      ref={lenisRef}
      options={{
        autoRaf: false,
        lerp: prefersReduced ? 1 : 0.1,
        duration: prefersReduced ? 0 : 1.15,
        smoothWheel: !prefersReduced,
        wheelMultiplier: 1,
        touchMultiplier: 1.5,
        easing: (t: number) => 1 - Math.pow(1 - t, 3),
      }}
    >
      {children}
    </ReactLenis>
  );
}
