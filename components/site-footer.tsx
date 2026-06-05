import Link from "next/link";
import { FloralDivider } from "@/components/botanical/art";
import { CHAPTERS } from "@/lib/chapters";
import { SATELLITE_NAV, site } from "@/lib/site";

/**
 * The footer is the soil the whole vine grows from: a deep-green ground that
 * gathers the journey, the satellite pages and the studio's details. Unique to
 * this site — not a generic column stack.
 */
export function SiteFooter() {
  const year = 2026;

  return (
    <footer className="relative overflow-hidden bg-forest-deep text-cream">
      <div className="flex justify-center pt-14 text-sage-soft/70">
        <FloralDivider className="h-12 w-64" />
      </div>

      <div className="mx-auto max-w-7xl px-6 pb-12 pt-10 sm:px-8 lg:px-14">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          {/* brand */}
          <div>
            <Link href="/" className="font-display text-3xl text-cream">
              Marigold <span className="font-script text-blush">&amp;</span> Mogra
            </Link>
            <p className="mt-4 max-w-xs font-display text-xl font-light italic text-sage-soft">
              {site.tagline}
            </p>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-cream/60">
              A small, garden-rooted wedding atelier growing slow celebrations across Udaipur,
              Rajasthan, and wherever love takes us across India.
            </p>
          </div>

          {/* the journey */}
          <nav aria-label="The journey">
            <h2 className="eyebrow text-sage-soft/80">The Journey</h2>
            <ul className="mt-4 space-y-2.5">
              {CHAPTERS.map((c) => (
                <li key={c.id}>
                  <Link
                    href={`/#${c.id}`}
                    className="text-cream/75 transition-colors hover:text-blush"
                  >
                    <span className="mr-2 font-display text-xs tracking-widest text-sage/70">
                      {c.number}
                    </span>
                    {c.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* satellite pages */}
          <nav aria-label="Pages">
            <h2 className="eyebrow text-sage-soft/80">Wander</h2>
            <ul className="mt-4 space-y-2.5">
              {SATELLITE_NAV.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-cream/75 transition-colors hover:text-blush">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* studio */}
          <div>
            <h2 className="eyebrow text-sage-soft/80">The Studio</h2>
            <address className="mt-4 space-y-2.5 text-sm not-italic text-cream/75">
              <p>{site.studio}</p>
              <p>{site.region}</p>
              <p>
                <a href={`mailto:${site.email}`} className="transition-colors hover:text-blush">
                  {site.email}
                </a>
              </p>
              <p>
                <a
                  href={`tel:${site.phone.replace(/[^+\d]/g, "")}`}
                  className="transition-colors hover:text-blush"
                >
                  {site.phone}
                </a>
              </p>
              <p className="text-cream/50">Meetings by appointment</p>
            </address>
            <div className="mt-5 flex gap-4 text-sm">
              <a href={site.social.instagram} className="text-cream/75 transition-colors hover:text-blush" rel="noreferrer noopener" target="_blank">
                Instagram
              </a>
              <a href={site.social.pinterest} className="text-cream/75 transition-colors hover:text-blush" rel="noreferrer noopener" target="_blank">
                Pinterest
              </a>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-3 border-t border-cream/15 pt-6 text-xs text-cream/50 sm:flex-row sm:items-center">
          <p>
            © {year} {site.legalName}. Grown in Udaipur.
          </p>
          <p className="font-script text-lg text-sage-soft/70">tended, not staged</p>
        </div>
      </div>
    </footer>
  );
}
