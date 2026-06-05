import Link from "next/link";
import { ChapterShell } from "./chapter-shell";
import { Reveal } from "./reveal";
import { Button } from "@/components/ui/button";
import { StoryCarousel } from "./story-carousel";
import { CHAPTERS } from "@/lib/chapters";
import { stories } from "@/lib/content/stories";

export function ChapterGarden() {
  return (
    <ChapterShell
      chapter={CHAPTERS[4]!}
      layout="full"
      dark
      className="grain bg-forest-deep watercolor-forest"
      intro={
        <Reveal>
          <p className="font-display text-2xl font-light italic text-sage-soft">
            Every wedding is a garden with its own weather. Here are a few we&apos;ve had the joy of tending.
          </p>
        </Reveal>
      }
    >
      <Reveal>
        <StoryCarousel stories={stories} />
      </Reveal>

      <Reveal className="mt-12 text-center">
        <Button asChild variant="blush" size="lg">
          <Link href="/stories">Wander the whole garden</Link>
        </Button>
      </Reveal>
    </ChapterShell>
  );
}
