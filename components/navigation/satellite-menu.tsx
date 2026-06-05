"use client";

import { useEffect, useId, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { SATELLITE_NAV } from "@/lib/site";
import { cn } from "@/lib/utils";

const LINKS = [{ href: "/", label: "The Journey" }, ...SATELLITE_NAV];

/**
 * The "tiny menu, top-right" — the only way to reach the satellite pages.
 * A pill toggle that blooms a small panel of links. Keyboard-friendly:
 * Escape closes and restores focus; an outside click dismisses it.
 */
export function SatelliteMenu() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const panelId = useId();
  const containerRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const prefersReduced = useReducedMotion();

  // Close whenever the route changes.
  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    const onClick = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onClick);
    };
  }, [open]);

  return (
    <div ref={containerRef} className="fixed right-3 top-3 z-[70] lg:right-5 lg:top-5">
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        aria-label={open ? "Close menu" : "Open menu"}
        onClick={() => setOpen((o) => !o)}
        className="flex items-center gap-2 rounded-pill border border-sage-deep/30 bg-cream/85 px-4 py-2.5 text-forest shadow-soft backdrop-blur-sm transition-colors hover:border-sage-deep/60 hover:bg-cream focus-visible:outline-2"
      >
        <span className="relative flex h-4 w-4 items-center justify-center" aria-hidden>
          <motion.span
            className="absolute h-px w-4 bg-current"
            animate={open ? { rotate: 45, y: 0 } : { rotate: 0, y: -3 }}
            transition={{ duration: prefersReduced ? 0 : 0.25 }}
          />
          <motion.span
            className="absolute h-px w-4 bg-current"
            animate={open ? { opacity: 0 } : { opacity: 1 }}
            transition={{ duration: prefersReduced ? 0 : 0.2 }}
          />
          <motion.span
            className="absolute h-px w-4 bg-current"
            animate={open ? { rotate: -45, y: 0 } : { rotate: 0, y: 3 }}
            transition={{ duration: prefersReduced ? 0 : 0.25 }}
          />
        </span>
        <span className="text-sm font-medium tracking-wide">Explore</span>
      </button>

      <AnimatePresence>
        {open && (
          <motion.nav
            id={panelId}
            aria-label="Pages"
            initial={{ opacity: 0, y: -8, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.97 }}
            transition={{ duration: prefersReduced ? 0 : 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="absolute right-0 top-[calc(100%+0.6rem)] w-60 origin-top-right overflow-hidden rounded-petal border border-sage/30 bg-shell shadow-bloom"
          >
            <p className="eyebrow border-b border-sage/20 px-5 py-3">Wander off the path</p>
            <ul className="p-2">
              {LINKS.map((link) => {
                const current = pathname === link.href;
                return (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      aria-current={current ? "page" : undefined}
                      className={cn(
                        "flex items-center gap-3 rounded-soft px-3 py-2.5 font-display text-lg transition-colors",
                        current
                          ? "bg-blush-wash text-forest"
                          : "text-ink-soft hover:bg-cream-deep hover:text-forest",
                      )}
                    >
                      <span
                        className={cn(
                          "h-1.5 w-1.5 rounded-full transition-colors",
                          current ? "bg-rose" : "bg-sage",
                        )}
                        aria-hidden
                      />
                      {link.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </div>
  );
}
