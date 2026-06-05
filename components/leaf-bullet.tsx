import { cn } from "@/lib/utils";

/** A small leaf used as a list bullet throughout the site. */
export function LeafBullet({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={cn("mt-1 h-4 w-4 shrink-0 text-sage-deep", className)}
      aria-hidden
      fill="currentColor"
    >
      <path d="M5 19 C 5 11 11 5 19 5 C 19 13 13 19 5 19 Z" opacity="0.9" />
      <path d="M6 18 C 9 14 13 10 17 7" stroke="var(--color-cream)" strokeWidth="1" fill="none" />
    </svg>
  );
}
