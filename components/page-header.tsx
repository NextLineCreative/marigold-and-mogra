import { FloralDivider } from "@/components/botanical/art";
import { cn } from "@/lib/utils";

/**
 * Shared masthead for the satellite pages. Top padding clears the fixed brand
 * mark and menu; a floral divider closes it off.
 */
export function PageHeader({
  eyebrow,
  title,
  script,
  lead,
  className,
}: {
  eyebrow: string;
  title: string;
  /** Optional script word appended after the title. */
  script?: string;
  lead?: string;
  className?: string;
}) {
  return (
    <header
      className={cn(
        "watercolor-cream relative overflow-hidden px-6 pb-12 pt-32 text-center sm:pt-36",
        className,
      )}
    >
      <p className="eyebrow">{eyebrow}</p>
      <h1 className="mx-auto mt-5 max-w-3xl font-display text-5xl font-light leading-[1.04] text-forest sm:text-6xl lg:text-7xl">
        {title}
        {script ? <span className="ml-3 font-script text-rose">{script}</span> : null}
      </h1>
      {lead ? (
        <p className="mx-auto mt-6 max-w-2xl text-lg text-ink-soft sm:text-xl">{lead}</p>
      ) : null}
      <div className="mt-10 flex justify-center text-sage-deep">
        <FloralDivider className="h-10 w-56" />
      </div>
    </header>
  );
}
