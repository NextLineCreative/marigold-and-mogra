import * as React from "react";
import { cn } from "@/lib/utils";

const fieldStyles =
  "w-full rounded-soft border border-sage-deep/30 bg-shell/80 px-4 py-3 font-body text-forest placeholder:text-ink-faint transition-colors focus:border-fern focus:bg-shell focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fern/30 disabled:opacity-50 aria-[invalid=true]:border-rose aria-[invalid=true]:ring-rose/30";

export const Input = React.forwardRef<HTMLInputElement, React.ComponentProps<"input">>(
  ({ className, type = "text", ...props }, ref) => (
    <input ref={ref} type={type} className={cn(fieldStyles, className)} {...props} />
  ),
);
Input.displayName = "Input";

export const Textarea = React.forwardRef<HTMLTextAreaElement, React.ComponentProps<"textarea">>(
  ({ className, ...props }, ref) => (
    <textarea ref={ref} className={cn(fieldStyles, "min-h-32 resize-y", className)} {...props} />
  ),
);
Textarea.displayName = "Textarea";
