"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Input, Textarea } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { BloomBud } from "@/components/botanical/bloom-bud";
import { cn } from "@/lib/utils";

const STEPS = [
  { key: "you", title: "First, the two of you", note: "We can't wait to meet you. Who are we celebrating?" },
  { key: "day", title: "Now — the day", note: "Even a rough idea is perfect. Nothing here is set in stone." },
  { key: "dream", title: "The shape of the dream", note: "However much or little you've imagined — there are no wrong answers." },
  { key: "story", title: "Tell us your love story", note: "This is our favourite part. How did the two of you begin?" },
] as const;

const GUESTS = ["Just the two of us", "Under 50", "50 – 150", "150 – 350", "350 – 600", "600 or more"];
const BUDGETS = ["Under ₹25 lakh", "₹25 – 50 lakh", "₹50 lakh – 1 crore", "₹1 – 2 crore", "₹2 crore +", "Still figuring it out"];
const HEARD = ["A friend or family member", "Instagram", "Pinterest", "Our venue or a vendor", "A real-wedding feature", "Somewhere else"];
const PACKAGES = ["The Mogra", "The Guldasta", "The Bagh", "Not sure yet"];

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type FormData = {
  partner1: string;
  partner2: string;
  email: string;
  phone: string;
  date: string;
  guests: string;
  location: string;
  pkg: string;
  budget: string;
  heard: string;
  story: string;
};

const INITIAL: FormData = {
  partner1: "",
  partner2: "",
  email: "",
  phone: "",
  date: "",
  guests: "",
  location: "",
  pkg: "",
  budget: "",
  heard: "",
  story: "",
};

type Errors = Partial<Record<keyof FormData, string>>;

function validateStep(step: number, data: FormData): Errors {
  const e: Errors = {};
  if (step === 0) {
    if (!data.partner1.trim()) e.partner1 = "We'd love at least one of your names.";
    if (!EMAIL_RE.test(data.email.trim())) e.email = "A valid email so we can write back.";
  }
  if (step === 1) {
    if (!data.guests) e.guests = "Even a rough headcount helps us plan.";
  }
  if (step === 2) {
    if (!data.pkg) e.pkg = "Pick the closest fit — or simply “Not sure yet”.";
  }
  return e;
}

export function InquiryForm() {
  const [step, setStep] = useState(0);
  const [data, setData] = useState<FormData>(INITIAL);
  const [errors, setErrors] = useState<Errors>({});
  const [submitted, setSubmitted] = useState(false);
  const [dir, setDir] = useState(1);
  const prefersReduced = useReducedMotion();

  const update = (key: keyof FormData) => (value: string) => {
    setData((d) => ({ ...d, [key]: value }));
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: undefined }));
  };

  function goNext() {
    const e = validateStep(step, data);
    if (Object.keys(e).length) return setErrors(e);
    setErrors({});
    setDir(1);
    setStep((s) => Math.min(s + 1, STEPS.length - 1));
  }

  function goBack() {
    setErrors({});
    setDir(-1);
    setStep((s) => Math.max(s - 1, 0));
  }

  function jumpTo(target: number) {
    if (target <= step) {
      setErrors({});
      setDir(target < step ? -1 : 1);
      setStep(target);
    }
  }

  function onSubmit(ev: React.FormEvent) {
    ev.preventDefault();
    const all: Errors = { ...validateStep(0, data), ...validateStep(1, data), ...validateStep(2, data) };
    if (Object.keys(all).length) {
      setErrors(all);
      // jump back to the earliest step with an error
      for (let s = 0; s < STEPS.length; s++) {
        if (Object.keys(validateStep(s, data)).length) {
          setStep(s);
          break;
        }
      }
      return;
    }
    // No backend — log the inquiry.
    console.log("[Marigold & Mogra] inquiry received:", data);
    setSubmitted(true);
  }

  if (submitted) {
    return <SuccessCard name={data.partner1} />;
  }

  const variants = {
    hidden: { opacity: 0, x: prefersReduced ? 0 : dir * 36 },
    shown: { opacity: 1, x: 0 },
  };

  return (
    <div className="mx-auto max-w-2xl">
      <Progress step={step} onJump={jumpTo} />

      <form onSubmit={onSubmit} noValidate className="mt-10 rounded-bloom border border-sage/30 bg-shell p-7 shadow-petal sm:p-10">
        <div className="min-h-[22rem]">
          <p className="eyebrow text-sage-deep">
            Step {step + 1} of {STEPS.length}
          </p>
          <h2 className="mt-2 font-display text-3xl font-light text-forest sm:text-4xl">{STEPS[step]!.title}</h2>
          <p className="mt-2 text-ink-soft">{STEPS[step]!.note}</p>

          {/* Remount per step (key) and animate in — no exit/`mode=wait`, so the
              panel can never deadlock mid-transition. */}
          <motion.div
            key={step}
            variants={variants}
            initial="hidden"
            animate="shown"
            transition={{ duration: prefersReduced ? 0 : 0.34, ease: [0.22, 1, 0.36, 1] }}
            className="mt-7 space-y-5"
          >
            {step === 0 && <StepYou data={data} errors={errors} update={update} />}
            {step === 1 && <StepDay data={data} errors={errors} update={update} />}
            {step === 2 && <StepDream data={data} errors={errors} update={update} />}
            {step === 3 && <StepStory data={data} update={update} />}
          </motion.div>
        </div>

        <div className="mt-8 flex items-center justify-between gap-4 border-t border-sage/30 pt-6">
          <Button type="button" variant="ghost" onClick={goBack} className={cn(step === 0 && "invisible")}>
            ← Back
          </Button>
          {step < STEPS.length - 1 ? (
            <Button type="button" variant="primary" onClick={goNext}>
              Continue →
            </Button>
          ) : (
            <Button type="submit" variant="primary" size="lg">
              Send our love story
            </Button>
          )}
        </div>
      </form>
    </div>
  );
}

/* ------------------------------------------------------------------ */
function Progress({ step, onJump }: { step: number; onJump: (i: number) => void }) {
  return (
    <ol className="flex items-center justify-center gap-2 sm:gap-4">
      {STEPS.map((s, i) => (
        <li key={s.key} className="flex items-center gap-2 sm:gap-4">
          <button
            type="button"
            onClick={() => onJump(i)}
            disabled={i > step}
            aria-current={i === step ? "step" : undefined}
            aria-label={`Step ${i + 1}: ${s.title}`}
            className="flex items-center gap-2 rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 disabled:cursor-default"
          >
            <BloomBud active={i === step} visited={i < step} size={i === step ? 30 : 22} />
          </button>
          {i < STEPS.length - 1 && (
            <span className={cn("h-px w-6 sm:w-12", i < step ? "bg-fern" : "bg-sage/40")} aria-hidden />
          )}
        </li>
      ))}
    </ol>
  );
}

function Field({
  label,
  htmlFor,
  error,
  children,
  optional,
}: {
  label: string;
  htmlFor: string;
  error?: string;
  children: React.ReactNode;
  optional?: boolean;
}) {
  return (
    <div>
      <Label htmlFor={htmlFor} className="mb-2 flex items-baseline justify-between">
        <span>{label}</span>
        {optional && <span className="text-xs font-normal text-ink-faint">optional</span>}
      </Label>
      {children}
      {error && (
        <p className="mt-1.5 text-sm text-rose-deep" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

type StepProps = { data: FormData; errors: Errors; update: (k: keyof FormData) => (v: string) => void };

function StepYou({ data, errors, update }: StepProps) {
  return (
    <>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Your name" htmlFor="partner1" error={errors.partner1}>
          <Input id="partner1" value={data.partner1} onChange={(e) => update("partner1")(e.target.value)} aria-invalid={!!errors.partner1} autoComplete="given-name" />
        </Field>
        <Field label="Your partner's name" htmlFor="partner2" optional>
          <Input id="partner2" value={data.partner2} onChange={(e) => update("partner2")(e.target.value)} />
        </Field>
      </div>
      <Field label="Email" htmlFor="email" error={errors.email}>
        <Input id="email" type="email" inputMode="email" autoComplete="email" value={data.email} onChange={(e) => update("email")(e.target.value)} aria-invalid={!!errors.email} />
      </Field>
      <Field label="Phone" htmlFor="phone" optional>
        <Input id="phone" type="tel" autoComplete="tel" value={data.phone} onChange={(e) => update("phone")(e.target.value)} />
      </Field>
    </>
  );
}

function StepDay({ data, errors, update }: StepProps) {
  return (
    <>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Wedding date (or season)" htmlFor="date" optional>
          <Input id="date" type="date" value={data.date} onChange={(e) => update("date")(e.target.value)} />
        </Field>
        <Field label="Guest count" htmlFor="guests" error={errors.guests}>
          <Select id="guests" value={data.guests} onChange={(e) => update("guests")(e.target.value)} aria-invalid={!!errors.guests}>
            <option value="" disabled>
              Choose a rough number…
            </option>
            {GUESTS.map((g) => (
              <option key={g} value={g}>
                {g}
              </option>
            ))}
          </Select>
        </Field>
      </div>
      <Field label="Where (venue, town, or just a dream)" htmlFor="location" optional>
        <Input id="location" value={data.location} onChange={(e) => update("location")(e.target.value)} placeholder="A palace in Udaipur, a beach in Goa, somewhere we haven't found yet…" />
      </Field>
    </>
  );
}

function StepDream({ data, errors, update }: StepProps) {
  return (
    <>
      <fieldset>
        <legend className="mb-3 font-body text-sm font-medium text-forest">Which package feels closest?</legend>
        <div className="grid grid-cols-2 gap-3">
          {PACKAGES.map((p) => {
            const active = data.pkg === p;
            return (
              <label
                key={p}
                className={cn(
                  "cursor-pointer rounded-petal border px-4 py-3 text-center font-display text-lg transition-colors",
                  active ? "border-rose/50 bg-blush-wash text-forest" : "border-sage/40 bg-cream text-ink-soft hover:border-sage-deep/60",
                )}
              >
                <input type="radio" name="pkg" value={p} checked={active} onChange={(e) => update("pkg")(e.target.value)} className="sr-only" />
                {p}
              </label>
            );
          })}
        </div>
        {errors.pkg && (
          <p className="mt-2 text-sm text-rose-deep" role="alert">
            {errors.pkg}
          </p>
        )}
      </fieldset>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Overall budget" htmlFor="budget" optional>
          <Select id="budget" value={data.budget} onChange={(e) => update("budget")(e.target.value)}>
            <option value="" disabled>
              Choose a range…
            </option>
            {BUDGETS.map((b) => (
              <option key={b} value={b}>
                {b}
              </option>
            ))}
          </Select>
        </Field>
        <Field label="How did you find us?" htmlFor="heard" optional>
          <Select id="heard" value={data.heard} onChange={(e) => update("heard")(e.target.value)}>
            <option value="" disabled>
              Choose one…
            </option>
            {HEARD.map((h) => (
              <option key={h} value={h}>
                {h}
              </option>
            ))}
          </Select>
        </Field>
      </div>
    </>
  );
}

function StepStory({ data, update }: { data: FormData; update: (k: keyof FormData) => (v: string) => void }) {
  return (
    <Field label="Your story" htmlFor="story" optional>
      <Textarea
        id="story"
        value={data.story}
        onChange={(e) => update("story")(e.target.value)}
        placeholder="How you met, what you're dreaming of, the detail you can't stop thinking about, the one thing you absolutely don't want…"
        className="min-h-44"
      />
    </Field>
  );
}

function SuccessCard({ name }: { name: string }) {
  return (
    <div className="mx-auto max-w-xl rounded-bloom border border-sage/30 bg-shell p-10 text-center shadow-bloom">
      <div className="mx-auto flex justify-center">
        <BloomBud active size={56} />
      </div>
      <h2 className="mt-6 font-display text-4xl font-light text-forest">
        Thank you{name ? `, ${name}` : ""}.
      </h2>
      <p className="mx-auto mt-4 max-w-md text-lg text-ink-soft">
        Your love story has landed in our Udaipur studio. We read every inquiry ourselves and will
        write back within two business days — usually with a few warm questions and a cup of chai brewing.
      </p>
      <p className="mt-6 font-script text-2xl text-rose">Until soon —</p>
      <p className="font-display text-lg text-fern">Meera &amp; Aanya</p>
    </div>
  );
}
