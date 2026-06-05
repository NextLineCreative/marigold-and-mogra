import { ChapterShell } from "./chapter-shell";
import { Reveal } from "./reveal";
import { SprigDraw } from "@/components/botanical/art";
import { CHAPTERS } from "@/lib/chapters";
import { tending } from "@/lib/content/journey";

export function ChapterTending() {
  return (
    <ChapterShell chapter={CHAPTERS[2]!} className="watercolor-sage bg-cream" art={<SprigDraw className="h-64 w-20" />}>
      <Reveal>
        <p className="max-w-2xl font-display text-3xl font-light leading-snug text-forest sm:text-4xl">
          {tending.lead}
        </p>
      </Reveal>

      <ol className="relative mt-14 space-y-12">
        {/* the growing stem behind the stage nodes */}
        <span
          className="absolute left-[1.4rem] top-3 bottom-3 w-px bg-gradient-to-b from-sage-deep/60 via-sage-deep/40 to-transparent"
          aria-hidden
        />
        {tending.stages.map((stage, i) => (
          <Reveal key={stage.step} delay={0.06 * i} className="relative grid grid-cols-[2.8rem_1fr] gap-5 sm:gap-7">
            <div className="relative z-10 flex h-11 w-11 items-center justify-center rounded-full border border-sage-deep/40 bg-cream font-display text-lg text-fern shadow-bud">
              {stage.step}
            </div>
            <div className="pt-1">
              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <h3 className="font-display text-2xl text-forest sm:text-3xl">{stage.name}</h3>
                <span className="font-script text-xl text-rose">{stage.botanical}</span>
              </div>
              <p className="eyebrow mt-1 text-[0.65rem]">{stage.when}</p>
              <p className="mt-3 max-w-xl text-lg text-ink-soft">{stage.body}</p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {stage.doing.map((d) => (
                  <li
                    key={d}
                    className="rounded-pill border border-sage/40 bg-sage-soft/40 px-3.5 py-1.5 text-sm text-forest"
                  >
                    {d}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </ol>
    </ChapterShell>
  );
}
