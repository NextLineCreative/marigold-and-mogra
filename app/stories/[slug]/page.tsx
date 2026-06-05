import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Reveal } from "@/components/journey/reveal";
import { FloralDivider } from "@/components/botanical/art";
import { stories, getStory, storySlugs } from "@/lib/content/stories";
import { unsplash, blurURL } from "@/lib/images";

export function generateStaticParams() {
  return storySlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const story = getStory(slug);
  if (!story) return {};
  const title = `${story.couple} · ${story.venue}`;
  const description = story.excerpt;
  return {
    title,
    description,
    alternates: { canonical: `/stories/${slug}` },
    openGraph: {
      title: `${title} · Marigold & Mogra`,
      description,
      url: `/stories/${slug}`,
      type: "article",
      images: [{ url: unsplash(story.hero.id, { w: 1200, h: 630 }), width: 1200, height: 630, alt: story.hero.alt }],
    },
  };
}

export default async function StoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const story = getStory(slug);
  if (!story) notFound();

  const index = stories.findIndex((s) => s.slug === slug);
  const prev = stories[(index - 1 + stories.length) % stories.length]!;
  const next = stories[(index + 1) % stories.length]!;

  return (
    <article>
      {/* Hero */}
      <header className="relative h-[78vh] min-h-[30rem] w-full overflow-hidden">
        <Image
          src={unsplash(story.hero.id, { w: 1800, h: 1400 })}
          alt={story.hero.alt}
          fill
          priority
          sizes="100vw"
          placeholder="blur"
          blurDataURL={blurURL(story.hero.id)}
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-forest-deep/80 via-forest-deep/20 to-forest-deep/30" />
        <div className="absolute inset-x-0 bottom-0 px-6 pb-14 text-center text-cream sm:pb-20">
          <p className="eyebrow text-sage-soft">
            {story.season} · {story.date}
          </p>
          <h1 className="mt-4 font-display text-5xl font-light leading-tight sm:text-7xl">
            {story.couple}
          </h1>
          <p className="mt-3 font-display text-xl italic text-cream/85">
            {story.venue}, {story.location}
          </p>
        </div>
      </header>

      {/* Body */}
      <div className="mx-auto max-w-5xl px-6 py-16 sm:px-8 lg:py-24">
        <div className="grid gap-12 lg:grid-cols-[15rem_1fr] lg:gap-16">
          {/* Meta */}
          <aside className="lg:sticky lg:top-28 lg:self-start">
            <dl className="space-y-6">
              <div>
                <dt className="eyebrow text-sage-deep">Guests</dt>
                <dd className="mt-1 font-display text-2xl text-forest">{story.guests}</dd>
              </div>
              <div>
                <dt className="eyebrow text-sage-deep">Palette</dt>
                <dd className="mt-2 flex flex-wrap gap-2">
                  {story.palette.map((c) => (
                    <span key={c} className="rounded-pill border border-sage/40 bg-cream-deep px-3 py-1 text-sm text-forest">
                      {c}
                    </span>
                  ))}
                </dd>
              </div>
              <div>
                <dt className="eyebrow text-sage-deep">In flower</dt>
                <dd className="mt-2 space-y-1 text-base text-ink-soft">
                  {story.florals.map((f) => (
                    <p key={f}>{f}</p>
                  ))}
                </dd>
              </div>
            </dl>
          </aside>

          {/* Narrative */}
          <div>
            <div className="space-y-6 text-xl leading-relaxed text-ink">
              {story.narrative.map((p, i) => (
                <Reveal key={i} delay={0.04 * i}>
                  <p className={i === 0 ? "drop-cap" : undefined}>{p}</p>
                </Reveal>
              ))}
            </div>

            <Reveal>
              <blockquote className="my-12 border-l-2 border-rose/50 pl-6 font-display text-3xl font-light italic leading-snug text-fern">
                “{story.quote.text}”
                <cite className="mt-3 block text-base not-italic text-ink-faint">— {story.quote.attribution}</cite>
              </blockquote>
            </Reveal>
          </div>
        </div>

        {/* Gallery */}
        <div className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {story.gallery.map((img, i) => (
            <Reveal key={img.id + i} delay={0.05 * i} className="overflow-hidden rounded-petal">
              <div className="relative aspect-[3/4]">
                <Image
                  src={unsplash(img.id, { w: 500, h: 666 })}
                  alt={img.alt}
                  fill
                  sizes="(max-width: 1024px) 50vw, 18rem"
                  placeholder="blur"
                  blurDataURL={blurURL(img.id)}
                  className="object-cover transition-transform duration-700 hover:scale-105"
                />
              </div>
            </Reveal>
          ))}
        </div>

        {/* Credits */}
        <div className="mt-16 flex justify-center text-sage-deep">
          <FloralDivider className="h-10 w-52" />
        </div>
        <dl className="mx-auto mt-10 grid max-w-2xl grid-cols-2 gap-x-8 gap-y-4 sm:grid-cols-3">
          {story.credits.map((credit) => (
            <div key={credit.role} className="text-center">
              <dt className="eyebrow text-[0.6rem] text-sage-deep">{credit.role}</dt>
              <dd className="mt-1 font-display text-lg text-forest">{credit.name}</dd>
            </div>
          ))}
        </dl>
      </div>

      {/* Prev / next */}
      <nav className="border-t border-sage/30 bg-cream-deep" aria-label="More weddings">
        <div className="mx-auto grid max-w-5xl grid-cols-2 divide-x divide-sage/30">
          <Link href={`/stories/${prev.slug}`} className="group flex items-center gap-3 px-6 py-8 transition-colors hover:bg-cream sm:px-10">
            <ArrowLeft className="h-5 w-5 shrink-0 text-sage-deep transition-transform group-hover:-translate-x-1" />
            <span>
              <span className="eyebrow text-[0.6rem]">Previous</span>
              <span className="block font-display text-xl text-forest">{prev.couple}</span>
            </span>
          </Link>
          <Link href={`/stories/${next.slug}`} className="group flex items-center justify-end gap-3 px-6 py-8 text-right transition-colors hover:bg-cream sm:px-10">
            <span>
              <span className="eyebrow text-[0.6rem]">Next</span>
              <span className="block font-display text-xl text-forest">{next.couple}</span>
            </span>
            <ArrowRight className="h-5 w-5 shrink-0 text-sage-deep transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </nav>

      <div className="bg-cream-deep pb-16 text-center">
        <Link href="/stories" className="font-body text-sm font-medium text-fern underline-offset-4 hover:text-rose hover:underline">
          ← Back to all real weddings
        </Link>
      </div>
    </article>
  );
}
