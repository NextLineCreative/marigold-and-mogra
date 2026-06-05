import { ChapterShell } from "./chapter-shell";
import { Reveal } from "./reveal";
import { SeedlingDraw } from "@/components/botanical/art";
import { CHAPTERS } from "@/lib/chapters";
import { seed } from "@/lib/content/journey";

export function ChapterSeed() {
  return (
    <ChapterShell chapter={CHAPTERS[0]!} className="bg-shell" art={<SeedlingDraw className="h-28 w-28" />}>
      <Reveal>
        <p className="max-w-2xl font-display text-3xl font-light leading-snug text-forest sm:text-4xl">
          {seed.lead}
        </p>
      </Reveal>

      <div className="mt-10 max-w-xl space-y-5 text-lg text-ink-soft">
        {seed.paragraphs.map((p, i) => (
          <Reveal key={i} delay={0.05 * i}>
            <p>{p}</p>
          </Reveal>
        ))}
      </div>

      <dl className="mt-16 grid gap-px overflow-hidden rounded-petal border border-sage/30 bg-sage/30 sm:grid-cols-3">
        {seed.tenets.map((tenet, i) => (
          <Reveal key={tenet.name} delay={0.08 * i} className="bg-cream">
            <div className="h-full p-7">
              <dt className="font-display text-2xl text-fern">{tenet.name}</dt>
              <dd className="mt-3 text-base leading-relaxed text-ink-soft">{tenet.body}</dd>
            </div>
          </Reveal>
        ))}
      </dl>
    </ChapterShell>
  );
}
