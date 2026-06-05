import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageHeader } from "@/components/page-header";
import { ClosingCta } from "@/components/closing-cta";
import { Reveal } from "@/components/journey/reveal";
import { Button } from "@/components/ui/button";
import { LeafBullet } from "@/components/leaf-bullet";
import { packages, comparison, addOns, formatPrice } from "@/lib/content/packages";
import { unsplash, blurURL } from "@/lib/images";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Packages",
  description:
    "The Mogra, The Guldasta and The Bagh — month-of coordination, partial planning and full design. Inclusions, a side-by-side comparison and à-la-carte add-ons in ₹.",
  alternates: { canonical: "/packages" },
  openGraph: { title: "Packages · Marigold & Mogra", url: "/packages" },
};

export default function PackagesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Chapter 04 · In Bloom"
        title="Three ways to"
        script="bloom"
        lead="From a hand-tied posy of help to the whole tended garden. Every package can be grown with the à-la-carte stems below."
      />

      {/* Tiers */}
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        {packages.map((pkg, i) => (
          <section
            key={pkg.slug}
            id={pkg.slug}
            className="scroll-mt-28 border-t border-sage/30 py-16 first:border-t-0 lg:py-20"
          >
            <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
              <Reveal className={cn(i % 2 === 1 && "lg:order-last")}>
                <div className="relative aspect-[4/3] overflow-hidden rounded-bloom shadow-petal">
                  <Image
                    src={unsplash(pkg.image.id, { w: 900, h: 675 })}
                    alt={pkg.image.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 32rem"
                    placeholder="blur"
                    blurDataURL={blurURL(pkg.image.id)}
                    className="object-cover"
                  />
                  <span className="absolute bottom-5 left-6 font-script text-4xl text-cream drop-shadow">
                    {pkg.flower}
                  </span>
                </div>
              </Reveal>

              <Reveal delay={0.08}>
                <div className="flex items-baseline gap-3">
                  {pkg.featured && (
                    <span className="rounded-pill bg-rose px-3 py-1 text-xs font-medium tracking-wide text-cream">
                      Most chosen
                    </span>
                  )}
                  <span className="eyebrow">{pkg.kind}</span>
                </div>
                <h2 className="mt-3 font-display text-5xl font-light text-forest sm:text-6xl">
                  {pkg.name}
                </h2>
                <p className="mt-4 max-w-lg text-lg leading-relaxed text-ink-soft">{pkg.summary}</p>
                <p className="mt-5 text-sm italic text-fern">For: {pkg.idealFor}</p>

                <ul className="mt-7 grid gap-2.5 sm:grid-cols-2">
                  {pkg.inclusions.map((inc) => (
                    <li key={inc} className="flex items-start gap-2.5 text-forest">
                      <LeafBullet />
                      <span>{inc}</span>
                    </li>
                  ))}
                </ul>
                {pkg.buildsOn && (
                  <p className="mt-5 text-sm text-ink-faint">
                    Everything in <span className="font-medium text-fern">{pkg.buildsOn}</span>, and then some.
                  </p>
                )}

                <div className="mt-8 flex flex-wrap items-center gap-5">
                  <p className="font-display text-4xl text-rose">
                    {formatPrice(pkg.priceFrom)}
                    <span className="ml-2 align-middle text-sm text-ink-faint">{pkg.priceNote}</span>
                  </p>
                  <Button asChild variant={pkg.featured ? "primary" : "secondary"}>
                    <Link href="/inquiry">Enquire about {pkg.name}</Link>
                  </Button>
                </div>
              </Reveal>
            </div>
          </section>
        ))}
      </div>

      {/* Comparison */}
      <section className="bg-cream-deep px-6 py-20 sm:px-8">
        <div className="mx-auto max-w-5xl">
          <h2 className="text-center font-display text-4xl font-light text-forest sm:text-5xl">
            Side by side
          </h2>
          <div className="mt-10 overflow-x-auto">
            <table className="w-full min-w-[40rem] border-collapse text-left">
              <caption className="sr-only">Comparison of the three planning packages</caption>
              <thead>
                <tr className="border-b border-sage-deep/30">
                  <th scope="col" className="py-4 pr-4 font-body text-sm font-semibold tracking-wide text-ink-soft">
                    What&apos;s included
                  </th>
                  {packages.map((p) => (
                    <th
                      key={p.slug}
                      scope="col"
                      className={cn(
                        "px-4 py-4 text-center font-display text-2xl font-normal text-forest",
                        p.featured && "rounded-t-soft bg-blush-wash",
                      )}
                    >
                      {p.name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {comparison.map((row) => (
                  <tr key={row.feature} className="border-b border-sage/25">
                    <th scope="row" className="py-4 pr-4 text-left font-body text-base font-medium text-forest">
                      {row.feature}
                    </th>
                    <td className="px-4 py-4 text-center text-ink-soft">{row.posy}</td>
                    <td className="bg-blush-wash/50 px-4 py-4 text-center font-medium text-forest">
                      {row.bouquet}
                    </td>
                    <td className="px-4 py-4 text-center text-ink-soft">{row.garden}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* À la carte */}
      <section className="px-6 py-20 sm:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="text-center">
            <p className="eyebrow">The cutting garden</p>
            <h2 className="mt-3 font-display text-4xl font-light text-forest sm:text-5xl">
              À-la-carte stems
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-ink-soft">
              Add any of these to a package — or to a wedding you&apos;re otherwise planning yourself.
            </p>
          </div>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {addOns.map((addon, i) => (
              <Reveal
                key={addon.name}
                delay={0.04 * i}
                className="flex h-full flex-col rounded-petal border border-sage/30 bg-shell p-6"
              >
                <h3 className="font-display text-xl text-forest">{addon.name}</h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-ink-soft">{addon.description}</p>
                <p className="mt-4 font-display text-lg text-rose">
                  from {formatPrice(addon.priceFrom)}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <ClosingCta heading="Not sure which fits?" body="Tell us about your wedding and we'll point you to the right package — and never to a bigger one than you need." />
    </>
  );
}
