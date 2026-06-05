import { Hero } from "@/components/journey/hero";
import { ChapterSeed } from "@/components/journey/chapter-seed";
import { ChapterRoots } from "@/components/journey/chapter-roots";
import { ChapterTending } from "@/components/journey/chapter-tending";
import { ChapterBloom } from "@/components/journey/chapter-bloom";
import { ChapterGarden } from "@/components/journey/chapter-garden";
import { ChapterForever } from "@/components/journey/chapter-forever";
import { FloralDivider } from "@/components/botanical/art";

export default function Home() {
  return (
    <>
      <Hero />
      <main id="journey-main">
        <ChapterSeed />
        <ChapterRoots />
        <ChapterTending />
        <ChapterBloom />
        <ChapterGarden />
        <div className="flex justify-center bg-cream py-12 lg:pl-[var(--vine-rail)]">
          <FloralDivider className="h-12 w-72" />
        </div>
        <ChapterForever />
      </main>
    </>
  );
}
