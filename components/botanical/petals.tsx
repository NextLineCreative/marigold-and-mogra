"use client";

import { useEffect, useMemo, useState, type CSSProperties } from "react";
import { useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

const PETAL_PATH = "M12 1.5 C 18.5 6 21 13 12 22.5 C 3 13 5.5 6 12 1.5 Z";
const TINTS = ["text-blush", "text-blush-deep", "text-sage-soft", "text-rose/70"];

/** Deterministic pseudo-random in [0,1) so memo values are stable. */
function rand(i: number, salt: number) {
  const x = Math.sin((i + 1) * 12.9898 + salt * 78.233) * 43758.5453;
  return x - Math.floor(x);
}

/**
 * Petals drifting down through the hero. Animation is pure transform + opacity
 * (GPU-composited, no per-frame layout), driven by CSS keyframes so it costs
 * almost nothing. Honours prefers-reduced-motion by settling into still petals.
 * Decorative + aria-hidden, mounted client-side only to avoid hydration jitter.
 */
export function Petals({ count = 12, className }: { count?: number; className?: string }) {
  const prefersReduced = useReducedMotion();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const petals = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        left: Math.round(rand(i, 1) * 10000) / 100,
        size: Math.round(9 + rand(i, 2) * 15),
        fall: Math.round((12 + rand(i, 3) * 10) * 10) / 10,
        sway: Math.round((3 + rand(i, 9) * 3) * 10) / 10,
        delay: Math.round(-rand(i, 4) * 22 * 10) / 10,
        drift: Math.round((rand(i, 5) - 0.5) * 80),
        spin: rand(i, 6) > 0.5 ? 200 : -200,
        startTop: Math.round(rand(i, 7) * 9000) / 100,
        opacity: Math.round((0.4 + rand(i, 8) * 0.45) * 100) / 100,
        tint: TINTS[i % TINTS.length],
      })),
    [count],
  );

  if (!mounted) return null;

  return (
    <div aria-hidden className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}>
      {petals.map((p, i) => {
        const Petal = (
          <svg viewBox="0 0 24 24" width={p.size} height={p.size} className={p.tint}>
            <path d={PETAL_PATH} fill="currentColor" />
          </svg>
        );

        if (prefersReduced) {
          return (
            <span
              key={i}
              className={cn("absolute block", p.tint)}
              style={{ left: `${p.left}%`, top: `${p.startTop}%`, opacity: p.opacity * 0.75, transform: `rotate(${p.drift}deg)` }}
            >
              {Petal}
            </span>
          );
        }

        return (
          <span
            key={i}
            className="absolute top-0 block will-change-transform"
            style={
              {
                left: `${p.left}%`,
                opacity: p.opacity,
                animationName: "petal-fall",
                animationDuration: `${p.fall}s`,
                animationDelay: `${p.delay}s`,
                animationTimingFunction: "linear",
                animationIterationCount: "infinite",
              } as CSSProperties
            }
          >
            <span
              className="block will-change-transform"
              style={
                {
                  animationName: "petal-sway",
                  animationDuration: `${p.sway}s`,
                  animationDelay: `${p.delay}s`,
                  animationTimingFunction: "ease-in-out",
                  animationIterationCount: "infinite",
                  animationDirection: "alternate",
                  "--drift": `${p.drift}px`,
                  "--spin": `${p.spin}deg`,
                } as CSSProperties
              }
            >
              {Petal}
            </span>
          </span>
        );
      })}
    </div>
  );
}
