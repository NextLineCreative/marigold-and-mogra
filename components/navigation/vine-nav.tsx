"use client";

import { motion, useScroll, useReducedMotion } from "motion/react";
import { CHAPTERS } from "@/lib/chapters";
import { useActiveChapter } from "@/hooks/use-active-chapter";
import { useScrollTo } from "@/hooks/use-scroll-to";
import { BloomBud } from "@/components/botanical/bloom-bud";
import { cn } from "@/lib/utils";

// Vertical position of each bud along the rail, as a percentage of its height.
const BUD_TOPS = [16, 30, 44, 58, 72, 86];

// A gently waving vine, drawn in a tall thin viewBox. preserveAspectRatio is
// "none" so it stretches to the rail's full height; vector-effect keeps the
// stroke an even weight despite the stretch.
const VINE_D =
  "M36 -10 C 52 70 20 150 36 232 C 52 314 20 392 36 474 C 52 556 20 636 36 716 C 52 796 22 872 36 952 C 42 988 36 1010 36 1030";
const LEAVES = [
  "M36 196 C 60 188 74 166 74 140 C 50 146 38 168 36 196 Z",
  "M36 396 C 12 388 -2 366 -2 340 C 22 346 34 368 36 396 Z",
  "M36 636 C 60 628 74 606 74 580 C 50 586 38 608 36 636 Z",
  "M36 836 C 12 828 -2 806 -2 780 C 22 786 34 808 36 836 Z",
];

export function VineNav() {
  const activeIndex = useActiveChapter();
  const scrollTo = useScrollTo();
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll();

  return (
    <nav
      aria-label="Chapters of the journey"
      className="pointer-events-none fixed left-0 top-0 z-[60] hidden h-screen w-[var(--vine-rail)] lg:block"
    >
      <svg
        className="absolute inset-0 h-full w-full"
        viewBox="0 0 72 1000"
        preserveAspectRatio="none"
        fill="none"
        aria-hidden
      >
        {/* faint guide rail */}
        <path
          d={VINE_D}
          className="text-sage/35"
          stroke="currentColor"
          strokeWidth={2}
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
        />
        {LEAVES.map((d, i) => (
          <path key={i} d={d} className="text-sage/25" fill="currentColor" />
        ))}
        {/* the vine that grows as you scroll */}
        <motion.path
          d={VINE_D}
          className="text-fern"
          stroke="currentColor"
          strokeWidth={2.5}
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
          style={{ pathLength: prefersReduced ? 1 : scrollYProgress }}
        />
      </svg>

      <ul className="absolute inset-0">
        {CHAPTERS.map((chapter, i) => {
          const active = i === activeIndex;
          const visited = i < activeIndex;
          return (
            <li
              key={chapter.id}
              className="pointer-events-auto absolute left-1/2 -translate-x-1/2 -translate-y-1/2"
              style={{ top: `${BUD_TOPS[i]}%` }}
            >
              <a
                href={`#${chapter.id}`}
                aria-label={`Chapter ${chapter.number} — ${chapter.title}. ${chapter.blurb}`}
                aria-current={active ? "step" : undefined}
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo(`#${chapter.id}`);
                }}
                className="group/bud relative flex items-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-4"
              >
                <BloomBud active={active} visited={visited} size={30} />
                {/* label appears on hover / keyboard focus */}
                <span
                  className={cn(
                    "pointer-events-none absolute left-[calc(100%+0.5rem)] flex items-center gap-2 whitespace-nowrap rounded-pill bg-forest px-3.5 py-1.5 text-cream opacity-0 shadow-petal transition-all duration-300 group-hover/bud:opacity-100 group-focus-visible/bud:opacity-100",
                    !prefersReduced && "-translate-x-1 group-hover/bud:translate-x-0 group-focus-visible/bud:translate-x-0",
                  )}
                >
                  <span className="font-display text-xs tracking-widest text-sage-soft">
                    {chapter.number}
                  </span>
                  <span className="font-display text-base leading-none">{chapter.title}</span>
                </span>
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
