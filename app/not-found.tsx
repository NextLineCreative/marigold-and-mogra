import Link from "next/link";
import { Button } from "@/components/ui/button";
import { SeedlingDraw } from "@/components/botanical/art";

export default function NotFound() {
  return (
    <main className="watercolor-cream flex min-h-screen flex-col items-center justify-center px-6 py-32 text-center">
      <SeedlingDraw className="h-28 w-28 text-sage" />
      <p className="eyebrow mt-6">Lost in the garden</p>
      <h1 className="mt-4 font-display text-6xl font-light text-forest sm:text-7xl">
        Nothing grows <span className="font-script text-rose">here</span>
      </h1>
      <p className="mx-auto mt-5 max-w-md text-lg text-ink-soft">
        This path hasn&apos;t been planted — or it&apos;s gone to seed. Let&apos;s walk you back to
        somewhere in bloom.
      </p>
      <div className="mt-9 flex flex-col gap-3 sm:flex-row">
        <Button asChild variant="primary" size="lg">
          <Link href="/">Back to the journey</Link>
        </Button>
        <Button asChild variant="secondary" size="lg">
          <Link href="/stories">Wander the real weddings</Link>
        </Button>
      </div>
    </main>
  );
}
