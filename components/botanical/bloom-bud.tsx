"use client";

import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

const PETALS = [0, 1, 2, 3, 4];

/**
 * A chapter marker that lives on the vine. Closed and green when dormant;
 * blooms open, blush and gold-hearted, when its chapter is active.
 */
export function BloomBud({
  active,
  visited = false,
  size = 30,
  className,
}: {
  active: boolean;
  visited?: boolean;
  size?: number;
  className?: string;
}) {
  const prefersReduced = useReducedMotion();
  const spring = prefersReduced
    ? { duration: 0 }
    : { type: "spring" as const, stiffness: 220, damping: 18 };

  return (
    <span
      className={cn(
        "relative inline-flex items-center justify-center transition-colors duration-500",
        active ? "text-blush-deep" : visited ? "text-sage" : "text-sage-deep/70",
        className,
      )}
      style={{ width: size, height: size }}
    >
      <svg viewBox="0 0 24 24" width={size} height={size} className="overflow-visible">
        {/* soft halo when in bloom */}
        <motion.circle
          cx={12}
          cy={12}
          r={11}
          className="text-blush"
          fill="currentColor"
          initial={false}
          animate={{ opacity: active ? 0.22 : 0, scale: active ? 1 : 0.4 }}
          transition={{ duration: prefersReduced ? 0 : 0.5 }}
          style={{ transformOrigin: "12px 12px", transformBox: "view-box" }}
        />
        {PETALS.map((i) => (
          <motion.ellipse
            key={i}
            cx={12}
            cy={6.4}
            rx={2.5}
            ry={5.2}
            fill="currentColor"
            initial={false}
            animate={{ scale: active ? 1 : 0.26, opacity: active ? 1 : 0.9 }}
            transition={{ ...spring, delay: prefersReduced ? 0 : (active ? i * 0.045 : 0) }}
            style={{ rotate: i * 72, transformOrigin: "12px 12px", transformBox: "view-box" }}
          />
        ))}
        {/* flower heart */}
        <motion.circle
          cx={12}
          cy={12}
          r={2.6}
          className="text-gold"
          fill="currentColor"
          initial={false}
          animate={{ scale: active ? 1 : 0.001 }}
          transition={{ ...spring, delay: prefersReduced ? 0 : 0.12 }}
          style={{ transformOrigin: "12px 12px", transformBox: "view-box" }}
        />
      </svg>
    </span>
  );
}
