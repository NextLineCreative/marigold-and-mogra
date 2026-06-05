"use client";

import { useRef, type RefObject } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
  type MotionValue,
  type UseScrollOptions,
} from "motion/react";
import { cn } from "@/lib/utils";

export type DrawPath = {
  d: string;
  /** Where in the 0–1 timeline this path starts/finishes drawing. */
  from?: number;
  to?: number;
  /** Optional fill that fades in once the outline is drawn. */
  fill?: string;
  strokeWidth?: number;
  className?: string;
};

type CommonProps = {
  paths: DrawPath[];
  viewBox: string;
  className?: string;
  strokeWidth?: number;
  /** Title for screen readers; when omitted the art is aria-hidden. */
  title?: string;
};

const EASE = [0.65, 0, 0.35, 1] as const;

/* ------------------------------------------------------------------ */
/* Scroll-linked: the path length tracks the element's pass through    */
/* the viewport — it literally draws itself as you scroll.             */
/* ------------------------------------------------------------------ */
export function ScrollDrawSVG({
  paths,
  viewBox,
  className,
  strokeWidth = 1.5,
  title,
  offset = ["start 0.85", "end 0.45"],
}: CommonProps & { offset?: UseScrollOptions["offset"] }) {
  const ref = useRef<SVGSVGElement>(null);
  const reduce = useReducedMotion();
  // motion types `target` as an HTMLElement ref; an SVG element works at
  // runtime (getBoundingClientRect), so we narrow the type here.
  const { scrollYProgress } = useScroll({
    target: ref as unknown as RefObject<HTMLElement>,
    offset,
  });

  return (
    <svg
      ref={ref}
      viewBox={viewBox}
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={cn("overflow-visible", className)}
      role={title ? "img" : "presentation"}
      aria-hidden={title ? undefined : true}
      aria-label={title}
      focusable="false"
    >
      {paths.map((p, i) => (
        <ScrollPath
          key={i}
          path={p}
          progress={scrollYProgress}
          reduce={Boolean(reduce)}
          strokeWidth={p.strokeWidth ?? strokeWidth}
        />
      ))}
    </svg>
  );
}

function ScrollPath({
  path,
  progress,
  reduce,
  strokeWidth,
}: {
  path: DrawPath;
  progress: MotionValue<number>;
  reduce: boolean;
  strokeWidth: number;
}) {
  const length = useTransform(progress, [path.from ?? 0, path.to ?? 1], [0, 1]);
  const fillOpacity = useTransform(progress, [(path.to ?? 1) - 0.05, path.to ?? 1], [0, 1]);
  return (
    <motion.path
      d={path.d}
      className={path.className}
      strokeWidth={strokeWidth}
      style={{ pathLength: reduce ? 1 : length }}
      fill={path.fill ?? "none"}
      fillOpacity={path.fill ? (reduce ? 1 : fillOpacity) : undefined}
    />
  );
}

/* ------------------------------------------------------------------ */
/* In-view: draws itself once, the moment it scrolls into view.        */
/* ------------------------------------------------------------------ */
export function ViewDrawSVG({
  paths,
  viewBox,
  className,
  strokeWidth = 1.5,
  title,
  duration = 1.6,
  stagger = 0.18,
  once = true,
}: CommonProps & { duration?: number; stagger?: number; once?: boolean }) {
  const reduce = useReducedMotion();

  return (
    <svg
      viewBox={viewBox}
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={cn("overflow-visible", className)}
      role={title ? "img" : "presentation"}
      aria-hidden={title ? undefined : true}
      aria-label={title}
      focusable="false"
    >
      {paths.map((p, i) => (
        <motion.path
          key={i}
          d={p.d}
          className={p.className}
          strokeWidth={p.strokeWidth ?? strokeWidth}
          fill={p.fill ?? "none"}
          initial={reduce ? { pathLength: 1, fillOpacity: p.fill ? 1 : undefined } : { pathLength: 0, fillOpacity: p.fill ? 0 : undefined }}
          whileInView={{ pathLength: 1, fillOpacity: p.fill ? 1 : undefined }}
          viewport={{ once, margin: "0px 0px -12% 0px" }}
          transition={{
            pathLength: { duration: reduce ? 0 : duration, ease: EASE, delay: reduce ? 0 : i * stagger + (p.from ?? 0) },
            fillOpacity: { duration: reduce ? 0 : 0.6, delay: reduce ? 0 : i * stagger + duration * 0.7 },
          }}
        />
      ))}
    </svg>
  );
}
