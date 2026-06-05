"use client";

import { useCallback, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { Story } from "@/lib/content/stories";
import { unsplash, blurURL } from "@/lib/images";
import { cn } from "@/lib/utils";

export function StoryCarousel({ stories }: { stories: Story[] }) {
  const trackRef = useRef<HTMLUListElement>(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  const updateEdges = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    setAtStart(el.scrollLeft <= 4);
    setAtEnd(el.scrollLeft + el.clientWidth >= el.scrollWidth - 4);
  }, []);

  const scrollByPage = useCallback((dir: 1 | -1) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.82, behavior: "smooth" });
  }, []);

  return (
    <div className="relative">
      <div className="mb-6 flex items-center justify-between gap-4">
        <p className="max-w-md text-cream/70">
          Six gardens we&apos;ve grown — each one entirely its own. Drag, swipe, or use the arrows.
        </p>
        <div className="flex gap-2">
          <CarouselButton label="Previous weddings" disabled={atStart} onClick={() => scrollByPage(-1)}>
            <ArrowLeft className="h-5 w-5" />
          </CarouselButton>
          <CarouselButton label="More weddings" disabled={atEnd} onClick={() => scrollByPage(1)}>
            <ArrowRight className="h-5 w-5" />
          </CarouselButton>
        </div>
      </div>

      <ul
        ref={trackRef}
        onScroll={updateEdges}
        tabIndex={0}
        aria-label="Real weddings — scroll horizontally"
        className="no-scrollbar flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sage-soft"
      >
        {stories.map((story) => (
          <li
            key={story.slug}
            className="w-[78vw] shrink-0 snap-start sm:w-[20rem] lg:w-[22rem]"
          >
            <Link
              href={`/stories/${story.slug}`}
              className="group block overflow-hidden rounded-bloom bg-shell shadow-bloom transition-transform duration-500 hover:-translate-y-1"
            >
              <div className="relative aspect-[4/5] overflow-hidden">
                <Image
                  src={unsplash(story.hero.id, { w: 700, h: 875 })}
                  alt={story.hero.alt}
                  fill
                  sizes="(max-width: 640px) 78vw, 22rem"
                  placeholder="blur"
                  blurDataURL={blurURL(story.hero.id)}
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-forest-deep/55 via-transparent to-transparent" />
                <span className="absolute left-4 top-4 rounded-pill bg-cream/90 px-3 py-1 text-xs font-medium tracking-wide text-forest">
                  {story.season}
                </span>
                <div className="absolute inset-x-4 bottom-4 text-cream">
                  <h3 className="font-display text-3xl leading-tight">{story.couple}</h3>
                  <p className="text-sm text-cream/85">{story.venue}</p>
                </div>
              </div>
              <div className="p-5">
                <p className="text-sm leading-relaxed text-ink-soft">{story.excerpt}</p>
                <span className="mt-4 inline-flex items-center gap-1.5 font-body text-sm font-medium text-fern transition-colors group-hover:text-rose">
                  Read their story
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

function CarouselButton({
  children,
  label,
  disabled,
  onClick,
}: {
  children: React.ReactNode;
  label: string;
  disabled: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={label}
      className={cn(
        "flex h-11 w-11 items-center justify-center rounded-full border border-cream/30 text-cream transition-all hover:border-cream hover:bg-cream/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sage-soft",
        disabled && "pointer-events-none opacity-30",
      )}
    >
      {children}
    </button>
  );
}
