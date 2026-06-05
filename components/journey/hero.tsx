"use client";

import Link from "next/link";
import { Petals } from "@/components/botanical/petals";
import { Button } from "@/components/ui/button";
import { Reveal } from "./reveal";
import { hero } from "@/lib/content/journey";
import { useScrollTo } from "@/hooks/use-scroll-to";

export function Hero() {
  const scrollTo = useScrollTo();

  return (
    <header className="watercolor-cream relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden px-6 pb-28 pt-28 text-center lg:pl-[var(--vine-rail)]">
      <Petals count={14} />

      {/* faint botanical line-art behind the words */}
      <svg
        aria-hidden
        viewBox="0 0 400 400"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[120vmin] w-[120vmin] -translate-x-1/2 -translate-y-1/2 text-sage/15"
        fill="none"
        stroke="currentColor"
        strokeWidth={0.5}
      >
        <circle cx="200" cy="200" r="150" />
        <circle cx="200" cy="200" r="120" strokeDasharray="2 6" />
      </svg>

      <div className="relative z-10 mx-auto max-w-3xl">
        <Reveal>
          <p className="eyebrow mb-7">{hero.eyebrow}</p>
        </Reveal>
        <Reveal delay={0.08}>
          <h1 className="font-display text-6xl font-light leading-[0.95] text-forest sm:text-7xl lg:text-8xl">
            Marigold <span className="font-script text-rose">&amp;</span> Mogra
          </h1>
        </Reveal>
        <Reveal delay={0.16}>
          <p className="mx-auto mt-6 max-w-xl font-display text-2xl italic text-fern sm:text-3xl">
            {hero.headlineLead}{" "}
            <span className="ink-underline not-italic">{hero.headlineScript}</span>
          </p>
        </Reveal>
        <Reveal delay={0.24}>
          <p className="mx-auto mt-7 max-w-xl text-lg text-ink-soft">{hero.body}</p>
        </Reveal>
        <Reveal delay={0.32}>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button
              variant="primary"
              size="lg"
              onClick={() => scrollTo("#seed")}
            >
              {hero.primaryCta.label}
            </Button>
            <Button variant="secondary" size="lg" asChild>
              <Link href={hero.secondaryCta.href}>{hero.secondaryCta.label}</Link>
            </Button>
          </div>
        </Reveal>
      </div>

      {/* scroll cue */}
      <button
        type="button"
        onClick={() => scrollTo("#seed")}
        className="group absolute bottom-10 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2 text-sage-deep sm:flex lg:left-[calc(50%+var(--vine-rail)/2)]"
        aria-label="Scroll to the first chapter"
      >
        <span className="eyebrow text-[0.65rem]">{hero.scrollCue}</span>
        <span className="relative h-12 w-px overflow-hidden bg-sage/40">
          <span className="absolute inset-x-0 top-0 h-4 animate-[stem-fall_2.4s_ease-in-out_infinite] bg-fern" />
        </span>
      </button>
    </header>
  );
}
