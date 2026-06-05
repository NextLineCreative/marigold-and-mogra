import Link from "next/link";
import { ChapterShell } from "./chapter-shell";
import { Reveal } from "./reveal";
import { BloomBranchDraw } from "@/components/botanical/art";
import { NewsletterForm } from "@/components/forms/newsletter-form";
import { Button } from "@/components/ui/button";
import { CHAPTERS } from "@/lib/chapters";
import { testimonials } from "@/lib/content/testimonials";
import { newsletter } from "@/lib/content/journey";
import { cn } from "@/lib/utils";

const ACCENT: Record<string, string> = {
  rose: "bg-blush text-rose-deep",
  sage: "bg-sage-soft text-sage-deep",
  gold: "bg-gold-soft text-ink",
  fern: "bg-sage-soft text-fern",
};

const featured = testimonials.slice(0, 3);

export function ChapterForever() {
  return (
    <ChapterShell chapter={CHAPTERS[5]!} className="bg-cream" art={<BloomBranchDraw className="h-28 w-40" />}>
      <Reveal>
        <p className="max-w-2xl font-display text-3xl font-light leading-snug text-forest sm:text-4xl">
          The truest measure of a wedding is what couples say a year later, when the petals have long been pressed.
        </p>
      </Reveal>

      <div className="mt-12 grid gap-6 md:grid-cols-2">
        <Reveal className="md:row-span-2">
          <figure className="flex h-full flex-col justify-between rounded-bloom bg-shell p-8 shadow-petal">
            <blockquote className="font-display text-2xl font-light leading-snug text-forest">
              “{featured[0]!.quote}”
            </blockquote>
            <figcaption className="mt-8 flex items-center gap-4">
              <Monogram initials={featured[0]!.initials} accent={featured[0]!.accent} />
              <span>
                <span className="block font-display text-xl text-fern">{featured[0]!.name}</span>
                <span className="text-sm text-ink-faint">{featured[0]!.detail}</span>
              </span>
            </figcaption>
          </figure>
        </Reveal>

        {featured.slice(1).map((t, i) => (
          <Reveal key={t.name} delay={0.08 * (i + 1)}>
            <figure className="rounded-petal border border-sage/30 bg-cream p-6">
              <blockquote className="text-lg leading-relaxed text-ink-soft">“{t.quote}”</blockquote>
              <figcaption className="mt-5 flex items-center gap-3">
                <Monogram initials={t.initials} accent={t.accent} small />
                <span>
                  <span className="block font-display text-lg text-forest">{t.name}</span>
                  <span className="text-xs text-ink-faint">{t.detail}</span>
                </span>
              </figcaption>
            </figure>
          </Reveal>
        ))}
      </div>

      {/* join the garden */}
      <Reveal>
        <div className="mt-16 overflow-hidden rounded-bloom border border-sage/30 bg-blush-wash/60 p-8 sm:p-12">
          <span className="eyebrow text-rose-deep">{newsletter.eyebrow}</span>
          <h3 className="mt-3 font-display text-4xl font-light text-forest sm:text-5xl">
            {newsletter.heading}
          </h3>
          <p className="mt-4 max-w-lg text-lg text-ink-soft">{newsletter.body}</p>
          <div className="mt-7">
            <NewsletterForm />
          </div>
        </div>
      </Reveal>

      <Reveal className="mt-14 text-center">
        <p className="font-display text-2xl italic text-fern">Ready to plant your own?</p>
        <Button asChild variant="primary" size="lg" className="mt-5">
          <Link href="/inquiry">Tell us your love story</Link>
        </Button>
      </Reveal>
    </ChapterShell>
  );
}

function Monogram({
  initials,
  accent,
  small = false,
}: {
  initials: string;
  accent: string;
  small?: boolean;
}) {
  return (
    <span
      className={cn(
        "flex shrink-0 items-center justify-center rounded-full font-display",
        small ? "h-11 w-11 text-lg" : "h-14 w-14 text-2xl",
        ACCENT[accent] ?? ACCENT.sage,
      )}
      aria-hidden
    >
      {initials}
    </span>
  );
}
