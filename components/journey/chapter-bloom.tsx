import Image from "next/image";
import Link from "next/link";
import { ChapterShell } from "./chapter-shell";
import { Reveal } from "./reveal";
import { Button } from "@/components/ui/button";
import { LeafBullet } from "@/components/leaf-bullet";
import { CHAPTERS } from "@/lib/chapters";
import { packages, formatPrice } from "@/lib/content/packages";
import { unsplash, blurURL } from "@/lib/images";
import { cn } from "@/lib/utils";

export function ChapterBloom() {
  return (
    <ChapterShell
      chapter={CHAPTERS[3]!}
      layout="full"
      className="watercolor-cream bg-blush-wash/40"
      intro={
        <Reveal>
          <p className="font-display text-2xl font-light italic text-fern">
            Three ways to grow a wedding with us — from a hand-tied posy of help to the whole, tended garden.
          </p>
        </Reveal>
      }
    >
      <div className="grid items-stretch gap-7 md:grid-cols-3">
        {packages.map((pkg, i) => (
          <Reveal
            key={pkg.slug}
            delay={0.12 * i}
            y={36}
            className={cn("h-full", pkg.featured && "md:-mt-4")}
          >
            <article
              className={cn(
                "relative flex h-full flex-col overflow-hidden rounded-bloom border bg-shell shadow-petal transition-shadow duration-500 hover:shadow-bloom",
                pkg.featured ? "border-rose/40 ring-1 ring-rose/30" : "border-sage/30",
              )}
            >
              {pkg.featured && (
                <span className="absolute right-5 top-5 z-10 rounded-pill bg-rose px-3 py-1 text-xs font-medium tracking-wide text-cream shadow-soft">
                  Most chosen
                </span>
              )}

              <div className="relative aspect-[5/4] w-full overflow-hidden">
                <Image
                  src={unsplash(pkg.image.id, { w: 720, h: 576 })}
                  alt={pkg.image.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 24rem"
                  placeholder="blur"
                  blurDataURL={blurURL(pkg.image.id)}
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-forest-deep/45 to-transparent" />
                <span className="absolute bottom-4 left-5 font-script text-3xl text-cream drop-shadow">
                  {pkg.flower}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-7">
                <h3 className="font-display text-3xl text-forest">{pkg.name}</h3>
                <p className="eyebrow mt-1 text-[0.65rem]">{pkg.kind}</p>
                <p className="mt-4 text-base leading-relaxed text-ink-soft">{pkg.bloom}</p>

                <ul className="mt-5 space-y-2 text-sm text-forest">
                  {pkg.inclusions.slice(0, 4).map((inc) => (
                    <li key={inc} className="flex items-start gap-2.5">
                      <LeafBullet />
                      <span>{inc}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-auto pt-7">
                  <p className="font-display text-3xl text-rose">
                    {formatPrice(pkg.priceFrom)}
                    <span className="ml-2 align-middle text-sm text-ink-faint">{pkg.priceNote}</span>
                  </p>
                  <Button
                    asChild
                    variant={pkg.featured ? "primary" : "secondary"}
                    className="mt-5 w-full"
                  >
                    <Link href={`/packages#${pkg.slug}`}>Explore {pkg.name}</Link>
                  </Button>
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>

      <Reveal className="mt-10 text-center">
        <Button asChild variant="link" size="md">
          <Link href="/packages">See everything included &amp; the à-la-carte garden →</Link>
        </Button>
      </Reveal>
    </ChapterShell>
  );
}
