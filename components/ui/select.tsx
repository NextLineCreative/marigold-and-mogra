import * as React from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * A restyled native <select> — keeps full keyboard/AT support while matching
 * the theme. Options are passed as children.
 */
export const Select = React.forwardRef<HTMLSelectElement, React.ComponentProps<"select">>(
  ({ className, children, ...props }, ref) => (
    <div className="relative">
      <select
        ref={ref}
        className={cn(
          "w-full appearance-none rounded-soft border border-sage-deep/30 bg-shell/80 px-4 py-3 pr-10 font-body text-forest transition-colors focus:border-fern focus:bg-shell focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fern/30 aria-[invalid=true]:border-rose",
          className,
        )}
        {...props}
      >
        {children}
      </select>
      <ChevronDown
        className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-sage-deep"
        aria-hidden
      />
    </div>
  ),
);
Select.displayName = "Select";
