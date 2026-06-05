"use client";

import { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { newsletter } from "@/lib/content/journey";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState(false);
  const prefersReduced = useReducedMotion();

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!EMAIL_RE.test(email.trim())) {
      setError("Please enter a valid email so we know where to send the letter.");
      return;
    }
    setError(null);
    // No backend — log the captured signup.
    console.log("[Marigold & Mogra] newsletter signup:", { email: email.trim() });
    setDone(true);
  }

  return (
    <div className="w-full max-w-md">
      <AnimatePresence mode="wait" initial={false}>
        {done ? (
          <motion.p
            key="done"
            initial={{ opacity: 0, y: prefersReduced ? 0 : 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-petal bg-blush-wash px-6 py-5 font-display text-xl italic text-forest"
            role="status"
          >
            {newsletter.success}
          </motion.p>
        ) : (
          <motion.form
            key="form"
            onSubmit={onSubmit}
            noValidate
            initial={false}
            exit={{ opacity: 0 }}
            className="flex flex-col gap-3"
          >
            <Label htmlFor="newsletter-email" className="sr-only">
              Email address
            </Label>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Input
                id="newsletter-email"
                type="email"
                inputMode="email"
                autoComplete="email"
                placeholder={newsletter.placeholder}
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (error) setError(null);
                }}
                aria-invalid={Boolean(error)}
                aria-describedby={error ? "newsletter-error" : undefined}
                className="sm:flex-1"
              />
              <Button type="submit" variant="primary" className="shrink-0">
                {newsletter.cta}
              </Button>
            </div>
            {error ? (
              <p id="newsletter-error" className="text-sm text-rose-deep" role="alert">
                {error}
              </p>
            ) : (
              <p className="text-sm text-ink-faint">{newsletter.fineprint}</p>
            )}
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
