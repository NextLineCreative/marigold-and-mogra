import type { Chapter } from "@/lib/chapters";
import { cn } from "@/lib/utils";

/**
 * The frame every chapter shares: a full-height section that reserves the vine
 * rail on desktop, with a sticky title/art column beside scrolling content.
 * `full` chapters (packages, gallery) drop the column and centre the title.
 */
export function ChapterShell({
  chapter,
  art,
  intro,
  children,
  className,
  dark = false,
  layout = "aside",
}: {
  chapter: Chapter;
  art?: React.ReactNode;
  intro?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
  dark?: boolean;
  layout?: "aside" | "full";
}) {
  return (
    <section
      id={chapter.id}
      aria-labelledby={`${chapter.id}-title`}
      className={cn(
        "relative min-h-screen w-full overflow-hidden lg:pl-[var(--vine-rail)]",
        dark ? "text-cream" : "text-forest",
        className,
      )}
    >
      <div className="mx-auto max-w-7xl px-6 py-24 sm:px-8 lg:px-14 lg:py-32">
        {layout === "aside" ? (
          <div className="grid gap-12 lg:grid-cols-[17rem_1fr] lg:gap-20">
            <aside className="lg:sticky lg:top-28 lg:self-start">
              <ChapterTitle chapter={chapter} dark={dark} />
              {art ? <div className="mt-8 hidden lg:block">{art}</div> : null}
            </aside>
            <div>{children}</div>
          </div>
        ) : (
          <div className="flex flex-col items-center">
            <div className="lg:sticky lg:top-24 lg:z-10">
              <ChapterTitle chapter={chapter} dark={dark} centered />
            </div>
            {intro ? <div className="mt-6 max-w-2xl text-center">{intro}</div> : null}
            <div className="mt-16 w-full">{children}</div>
          </div>
        )}
      </div>
    </section>
  );
}

function ChapterTitle({
  chapter,
  dark,
  centered = false,
}: {
  chapter: Chapter;
  dark: boolean;
  centered?: boolean;
}) {
  return (
    <div className={cn(centered && "text-center")}>
      <span
        className={cn(
          "eyebrow flex items-center gap-3",
          centered && "justify-center",
          dark && "text-sage-soft",
        )}
      >
        <span className="h-px w-8 bg-current opacity-50" aria-hidden />
        Chapter {chapter.number}
      </span>
      <h2
        id={`${chapter.id}-title`}
        className={cn(
          "mt-4 font-display text-5xl font-light leading-[1.05] sm:text-6xl lg:text-[4.25rem]",
          dark ? "text-cream" : "text-forest",
        )}
      >
        {chapter.title}
      </h2>
    </div>
  );
}
