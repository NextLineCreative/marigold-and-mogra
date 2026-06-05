import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageHeader } from "@/components/page-header";
import { ClosingCta } from "@/components/closing-cta";
import { stories } from "@/lib/content/stories";
import { unsplash, blurURL } from "@/lib/images";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Real Weddings",
  description:
    "A garden of real weddings grown by Marigold & Mogra across India — palaces and farmhouses, beaches, backwaters, the hills and the lake.",
  alternates: { canonical: "/stories" },
  openGraph: { title: "Real Weddings · Marigold & Mogra", url: "/stories" },
};

const ASPECT: Record<string, string> = {
  tall: "aspect-[3/4]",
  wide: "aspect-[4/3]",
  square: "aspect-square",
};

export default function StoriesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Chapter 05 · The Garden"
        title="Real"
        script="weddings"
        lead="Six gardens we've had the joy of tending — each one entirely, unmistakably its own."
      />

      <div className="mx-auto max-w-6xl px-6 pb-24 sm:px-8">
        <div className="columns-1 gap-5 sm:columns-2 lg:columns-3 [&>*]:mb-5 [&>*]:break-inside-avoid">
          {stories.map((story) => (
            <Link
              key={story.slug}
              href={`/stories/${story.slug}`}
              className="group block overflow-hidden rounded-bloom bg-shell shadow-petal transition-shadow duration-500 hover:shadow-bloom"
            >
              <div className={cn("relative overflow-hidden", ASPECT[story.aspect] ?? ASPECT.tall)}>
                <Image
                  src={unsplash(story.hero.id, { w: 720, h: 900 })}
                  alt={story.hero.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 22rem"
                  placeholder="blur"
                  blurDataURL={blurURL(story.hero.id)}
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-forest-deep/60 via-forest-deep/5 to-transparent" />
                <span className="absolute left-4 top-4 rounded-pill bg-cream/90 px-3 py-1 text-xs font-medium tracking-wide text-forest">
                  {story.season} · {story.year}
                </span>
                <div className="absolute inset-x-5 bottom-5 text-cream">
                  <h2 className="font-display text-3xl leading-tight">{story.couple}</h2>
                  <p className="text-sm text-cream/85">
                    {story.venue} · {story.location.split(",")[0]}
                  </p>
                </div>
              </div>
              <div className="p-5">
                <p className="text-sm leading-relaxed text-ink-soft">{story.excerpt}</p>
                <span className="mt-3 inline-block font-body text-sm font-medium text-fern transition-colors group-hover:text-rose">
                  Read their story →
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>

      <ClosingCta heading="Could yours be next?" body="We take just twenty-two weddings a year. Tell us your story and we'll see if your date is still in bloom." />
    </>
  );
}
