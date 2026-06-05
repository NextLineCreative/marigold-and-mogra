import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/journey/reveal";
import { BloomBranchDraw } from "@/components/botanical/art";

/**
 * Shared closing call-to-action that sends visitors toward the inquiry form.
 * Used at the foot of the satellite pages.
 */
export function ClosingCta({
  heading = "Shall we begin?",
  body = "Tell us where you're getting married, roughly when, and a little about the two of you. We read every word.",
  cta = "Tell us your love story",
}: {
  heading?: string;
  body?: string;
  cta?: string;
}) {
  return (
    <section className="watercolor-sage bg-cream px-6 py-24 text-center">
      <Reveal className="mx-auto flex max-w-2xl flex-col items-center">
        <BloomBranchDraw className="h-24 w-36 text-blush-deep" />
        <h2 className="mt-6 font-display text-4xl font-light text-forest sm:text-5xl">{heading}</h2>
        <p className="mt-5 text-lg text-ink-soft">{body}</p>
        <Button asChild variant="primary" size="lg" className="mt-8">
          <Link href="/inquiry">{cta}</Link>
        </Button>
      </Reveal>
    </section>
  );
}
