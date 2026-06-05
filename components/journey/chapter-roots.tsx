import Image from "next/image";
import { ChapterShell } from "./chapter-shell";
import { Reveal } from "./reveal";
import { RootsDraw } from "@/components/botanical/art";
import { CHAPTERS } from "@/lib/chapters";
import { roots, stats } from "@/lib/content/journey";
import { team } from "@/lib/content/team";
import { unsplash, blurURL } from "@/lib/images";

const founders = team.slice(0, 2);

export function ChapterRoots() {
  return (
    <ChapterShell chapter={CHAPTERS[1]!} className="bg-cream-deep" art={<RootsDraw className="h-32 w-28" />}>
      <Reveal>
        <p className="max-w-2xl font-display text-3xl font-light leading-snug text-forest sm:text-4xl">
          {roots.lead}
        </p>
      </Reveal>

      <div className="mt-12 grid gap-12 lg:grid-cols-[1fr_auto] lg:items-start">
        <div className="max-w-xl space-y-5 text-lg text-ink-soft">
          {roots.story.map((p, i) => (
            <Reveal key={i} delay={0.05 * i}>
              <p>{p}</p>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1} className="flex gap-5">
          {founders.map((f, i) => (
            <figure key={f.name} className={i === 1 ? "mt-10" : ""}>
              <div className="relative aspect-[3/4] w-36 overflow-hidden rounded-[5rem_5rem_var(--radius-petal)_var(--radius-petal)] shadow-petal sm:w-44">
                <Image
                  src={unsplash(f.portrait.id, { w: 400, h: 540 })}
                  alt={f.portrait.alt}
                  fill
                  sizes="(max-width: 640px) 9rem, 11rem"
                  placeholder="blur"
                  blurDataURL={blurURL(f.portrait.id)}
                  className="object-cover"
                />
              </div>
              <figcaption className="mt-3 text-center">
                <span className="block font-display text-lg leading-tight text-forest">{f.name}</span>
                <span className="eyebrow text-[0.6rem]">{f.role.split("·").pop()?.trim()}</span>
              </figcaption>
            </figure>
          ))}
        </Reveal>
      </div>

      <Reveal delay={0.1}>
        <blockquote className="mt-16 max-w-3xl border-l-2 border-rose/50 pl-6 font-display text-2xl font-light italic leading-snug text-fern sm:text-3xl">
          “{roots.quote.text}”
          <cite className="mt-4 block text-base not-italic text-ink-faint">— {roots.quote.attribution}</cite>
        </blockquote>
      </Reveal>

      <dl className="mt-16 grid grid-cols-2 gap-8 border-t border-sage/30 pt-10 sm:grid-cols-4">
        {stats.map((s, i) => (
          <Reveal key={s.label} delay={0.06 * i}>
            <div>
              <dt className="font-display text-5xl font-light text-rose">
                {s.value}
                <span className="text-2xl text-sage-deep">{s.suffix}</span>
              </dt>
              <dd className="mt-1 text-sm leading-tight text-ink-soft">{s.label}</dd>
            </div>
          </Reveal>
        ))}
      </dl>
    </ChapterShell>
  );
}
