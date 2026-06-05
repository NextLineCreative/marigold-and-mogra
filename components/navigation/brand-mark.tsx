"use client";

import Link from "next/link";

/**
 * The corner monogram. Persistent on every page, always a link home.
 * Sits at the head of the vine on desktop and top-left on mobile.
 */
export function BrandMark() {
  return (
    <Link
      href="/"
      aria-label="Marigold & Mogra — home"
      className="group fixed left-3 top-3 z-[70] flex items-center gap-2 rounded-pill bg-cream/80 px-2.5 py-2 backdrop-blur-sm transition-colors hover:bg-cream lg:left-4 lg:top-5"
    >
      <span className="flex h-9 w-9 items-center justify-center rounded-full border border-sage-deep/40 text-forest">
        <svg viewBox="0 0 24 24" className="h-5 w-5 text-fern" fill="none" aria-hidden>
          {/* a tiny sprig */}
          <path d="M12 21 V7" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
          <path d="M12 12 C 7 11 5 8 5 4 C 9 4 12 7 12 12 Z" fill="currentColor" opacity="0.85" />
          <path d="M12 15 C 17 14 19 11 19 7 C 15 7 12 10 12 15 Z" fill="currentColor" opacity="0.85" />
        </svg>
      </span>
      <span className="hidden font-display text-lg leading-none text-forest sm:inline">
        Marigold <span className="font-script text-rose">&amp;</span> Mogra
      </span>
    </Link>
  );
}
