"use client";

import { useEffect, useState } from "react";
import { CHAPTERS } from "@/lib/chapters";

/**
 * Scroll-spy for the journey. A chapter becomes active once its top edge
 * crosses the vertical middle of the viewport; the last such chapter wins.
 * Returns -1 while the visitor is still in the hero (no bud bloomed yet).
 * rAF-throttled, so it's cheap even under Lenis's continuous scroll.
 */
export function useActiveChapter(): number {
  const [active, setActive] = useState(-1);

  useEffect(() => {
    let frame = 0;

    const compute = () => {
      frame = 0;
      const mid = window.innerHeight * 0.5;
      let next = -1;
      CHAPTERS.forEach((chapter, i) => {
        const el = document.getElementById(chapter.id);
        if (el && el.getBoundingClientRect().top <= mid) next = i;
      });
      setActive((prev) => (prev === next ? prev : next));
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(compute);
    };

    compute();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return active;
}
