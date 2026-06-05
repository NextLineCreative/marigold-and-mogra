"use client";

import { motion, useScroll, useTransform, useReducedMotion } from "motion/react";
import { CHAPTERS } from "@/lib/chapters";
import { useActiveChapter } from "@/hooks/use-active-chapter";
import { useScrollTo } from "@/hooks/use-scroll-to";
import { BloomBud } from "@/components/botanical/bloom-bud";

/**
 * Mobile equivalent of the vine: a slim, bottom-anchored stem with a bloom dot
 * per chapter. The stem fills as you scroll; the current dot is in bloom; tap
 * any dot to jump. Hidden on desktop where the full vine takes over.
 */
export function MobileStem() {
  const activeIndex = useActiveChapter();
  const scrollTo = useScrollTo();
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const fillWidth = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  const current = activeIndex >= 0 ? CHAPTERS[activeIndex] : undefined;

  return (
    <nav
      aria-label="Chapters of the journey"
      className="fixed inset-x-0 bottom-0 z-[60] flex justify-center px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] lg:hidden"
    >
      <div className="w-full max-w-sm rounded-pillow border border-sage/30 bg-cream/90 px-4 pb-2.5 pt-3 shadow-bloom backdrop-blur-md">
        <p className="mb-1.5 text-center text-xs">
          {current ? (
            <>
              <span className="font-display tracking-[0.3em] text-sage-deep">{current.number}</span>
              <span className="mx-2 text-sage/60">·</span>
              <span className="font-display text-base text-forest">{current.title}</span>
            </>
          ) : (
            <span className="eyebrow">Scroll to begin the journey</span>
          )}
        </p>

        <div className="relative flex items-center justify-between">
          <span className="absolute inset-x-3 top-1/2 h-px -translate-y-1/2 bg-sage/40" aria-hidden />
          <motion.span
            className="absolute left-3 top-1/2 h-[2px] -translate-y-1/2 rounded-full bg-fern"
            style={{ width: prefersReduced ? `${((activeIndex + 1) / CHAPTERS.length) * 100}%` : fillWidth, maxWidth: "calc(100% - 1.5rem)" }}
            aria-hidden
          />
          {CHAPTERS.map((chapter, i) => (
            <button
              key={chapter.id}
              type="button"
              onClick={() => scrollTo(`#${chapter.id}`)}
              aria-label={`Chapter ${chapter.number} — ${chapter.title}`}
              aria-current={i === activeIndex ? "step" : undefined}
              className="relative flex h-10 w-10 items-center justify-center rounded-full focus-visible:outline-2"
            >
              <span className="absolute inset-1.5 rounded-full bg-cream" aria-hidden />
              <BloomBud active={i === activeIndex} visited={i < activeIndex} size={22} />
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
}
