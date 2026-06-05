"use client";

import { ScrollDrawSVG, ViewDrawSVG, type DrawPath } from "./draw-svg";
import { cn } from "@/lib/utils";

/* =========================================================================
   A small library of hand-authored botanical line-art. Each motif is just
   path data fed to the draw engine, so it self-draws on scroll or on view.
   Colour comes from the parent's text-* class (paths use currentColor).
   ========================================================================= */

/** Teardrop leaf, tip at (tx,ty), attached to the stem at (sx,sy). */
function leaf(sx: number, sy: number, tx: number, ty: number, curl = 0.5): string {
  const mx = (sx + tx) / 2;
  const my = (sy + ty) / 2;
  const nx = -(ty - sy);
  const ny = tx - sx;
  const len = Math.hypot(nx, ny) || 1;
  const off = (Math.hypot(tx - sx, ty - sy) * curl) / 2;
  const c1x = mx + (nx / len) * off;
  const c1y = my + (ny / len) * off;
  const c2x = mx - (nx / len) * off;
  const c2y = my - (ny / len) * off;
  return `M${sx} ${sy} C ${c1x} ${c1y} ${tx} ${ty} ${tx} ${ty} C ${tx} ${ty} ${c2x} ${c2y} ${sx} ${sy} Z`;
}

/* — A sprouting seedling: for Chapter 01, "The Seed". ——————————————— */
const SEEDLING: DrawPath[] = [
  { d: "M50 96 C 50 78 49 64 50 48", from: 0, to: 0.5 },
  { d: leaf(50, 70, 20, 52, 0.7), from: 0.45, to: 0.8, fill: "currentColor" },
  { d: leaf(50, 66, 80, 50, 0.7), from: 0.5, to: 0.85, fill: "currentColor" },
  { d: leaf(50, 50, 50, 22, 0.55), from: 0.7, to: 1, fill: "currentColor" },
];

export function SeedlingDraw({ className }: { className?: string }) {
  return (
    <ViewDrawSVG
      className={cn("h-24 w-24 text-sage-deep", className)}
      viewBox="0 0 100 100"
      strokeWidth={1.6}
      paths={SEEDLING}
      duration={1.1}
      stagger={0.12}
    />
  );
}

/* — Reaching roots: for Chapter 02, "Roots". ——————————————————————— */
const ROOTS: DrawPath[] = [
  { d: "M60 4 C 60 26 59 40 60 56", from: 0, to: 0.35 },
  { d: "M60 56 C 52 78 40 96 30 118", from: 0.3, to: 0.7 },
  { d: "M60 56 C 68 80 80 98 92 116", from: 0.3, to: 0.7 },
  { d: "M60 56 C 60 84 60 104 60 130", from: 0.35, to: 0.8 },
  { d: "M44 86 C 36 100 30 112 22 132", from: 0.55, to: 0.9 },
  { d: "M76 86 C 84 100 90 112 98 132", from: 0.55, to: 0.9 },
  { d: "M60 100 C 54 116 50 124 46 138", from: 0.7, to: 1 },
  { d: "M60 100 C 66 116 70 124 74 138", from: 0.7, to: 1 },
];

export function RootsDraw({ className }: { className?: string }) {
  return (
    <ViewDrawSVG
      className={cn("h-32 w-28 text-fern", className)}
      viewBox="0 0 120 140"
      strokeWidth={1.4}
      paths={ROOTS}
      duration={1.3}
      stagger={0.08}
    />
  );
}

/* — A slender sprig with alternating leaves; the workhorse accent. ——— */
const SPRIG: DrawPath[] = [
  { d: "M60 356 C 54 300 66 270 60 232 C 54 196 70 150 60 110 C 52 78 64 44 60 10", from: 0, to: 1 },
  { d: leaf(60, 252, 102, 214, 0.6), from: 0.18, to: 0.42, fill: "currentColor" },
  { d: leaf(60, 214, 18, 176, 0.6), from: 0.3, to: 0.54, fill: "currentColor" },
  { d: leaf(60, 168, 100, 132, 0.6), from: 0.46, to: 0.7, fill: "currentColor" },
  { d: leaf(60, 124, 22, 92, 0.6), from: 0.58, to: 0.82, fill: "currentColor" },
  { d: leaf(60, 30, 60, 0, 0.5), from: 0.8, to: 1, fill: "currentColor" },
];

export function SprigDraw({ className }: { className?: string }) {
  return (
    <ViewDrawSVG
      className={cn("h-72 w-24 text-sage", className)}
      viewBox="0 0 120 360"
      strokeWidth={1.3}
      paths={SPRIG}
      duration={1.4}
      stagger={0.1}
    />
  );
}

/* — A tall climbing vine that draws as the visitor scrolls past it. —— */
const CLIMBING_VINE: DrawPath[] = [
  { d: "M40 600 C 70 540 14 500 40 440 C 64 384 8 344 40 284 C 70 226 14 188 40 128 C 60 84 30 44 44 4" },
  { d: leaf(40, 470, 96, 446, 0.6), from: 0.12, to: 0.28, fill: "currentColor" },
  { d: leaf(40, 410, -18, 388, 0.6), from: 0.24, to: 0.4, fill: "currentColor" },
  { d: leaf(40, 312, 98, 288, 0.6), from: 0.42, to: 0.58, fill: "currentColor" },
  { d: leaf(40, 250, -16, 228, 0.6), from: 0.54, to: 0.7, fill: "currentColor" },
  { d: leaf(40, 152, 96, 128, 0.6), from: 0.72, to: 0.86, fill: "currentColor" },
];

export function ClimbingVineDraw({ className }: { className?: string }) {
  return (
    <ScrollDrawSVG
      className={cn("h-full w-20 text-sage-deep", className)}
      viewBox="0 0 80 600"
      strokeWidth={1.4}
      paths={CLIMBING_VINE}
      offset={["start 0.95", "end 0.3"]}
    />
  );
}

/* — A blooming branch with open flowers; for headers & "in bloom". —— */
function flower(cx: number, cy: number, r: number): DrawPath[] {
  const petals: DrawPath[] = [];
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2 - Math.PI / 2;
    const tx = cx + Math.cos(a) * r;
    const ty = cy + Math.sin(a) * r;
    petals.push({ d: leaf(cx, cy, tx, ty, 1.15), fill: "currentColor", from: 0.5 + i * 0.04, to: 0.85 + i * 0.03 });
  }
  petals.push({ d: `M${cx} ${cy} m -2 0 a 2 2 0 1 0 4 0 a 2 2 0 1 0 -4 0`, from: 0.9, to: 1 });
  return petals;
}

const BLOOM_BRANCH: DrawPath[] = [
  { d: "M12 150 C 60 140 110 120 168 70", from: 0, to: 0.5 },
  { d: leaf(70, 124, 56, 92, 0.7), from: 0.3, to: 0.5, fill: "currentColor" },
  { d: leaf(112, 104, 128, 74, 0.7), from: 0.36, to: 0.56, fill: "currentColor" },
  ...flower(176, 60, 18),
];

export function BloomBranchDraw({ className }: { className?: string }) {
  return (
    <ViewDrawSVG
      className={cn("h-32 w-44 text-blush-deep", className)}
      viewBox="0 0 200 160"
      strokeWidth={1.4}
      paths={BLOOM_BRANCH}
      duration={1.3}
      stagger={0.05}
    />
  );
}

/* — A symmetric floral divider to sit between chapters/sections. ——— */
const DIVIDER: DrawPath[] = [
  { d: "M10 30 C 90 30 120 28 146 30", from: 0, to: 0.45 },
  { d: "M290 30 C 210 30 180 28 154 30", from: 0, to: 0.45 },
  { d: leaf(120, 30, 96, 14, 0.8), from: 0.3, to: 0.5, fill: "currentColor" },
  { d: leaf(180, 30, 204, 14, 0.8), from: 0.3, to: 0.5, fill: "currentColor" },
  { d: leaf(110, 30, 88, 44, 0.8), from: 0.35, to: 0.55, fill: "currentColor" },
  { d: leaf(190, 30, 212, 44, 0.8), from: 0.35, to: 0.55, fill: "currentColor" },
  ...flower(150, 30, 15),
];

export function FloralDivider({ className }: { className?: string }) {
  return (
    <ViewDrawSVG
      className={cn("h-12 w-72 text-sage-deep", className)}
      viewBox="0 0 300 60"
      strokeWidth={1.3}
      paths={DIVIDER}
      duration={1}
      stagger={0.04}
    />
  );
}
