import { Loader2 } from "lucide-react";
import { cn } from "@/lib/utils/cn";

export interface FormActionsProps {
  onBack?: () => void;
  onContinue: () => void;
  isLoading?: boolean;
  canContinue?: boolean;
  ctaLabel?: string;
  hideBack?: boolean;
}

/**
 * Sticky Back/Continue bar shared across every booking step. `canContinue`
 * gates the CTA against each step's Zod schema so a user can't advance with
 * invalid data; `hideBack` matches the source's step-1 behavior of hiding
 * (not just disabling) the Back button.
 */
export function FormActions({
  onBack,
  onContinue,
  isLoading = false,
  canContinue = true,
  ctaLabel = "Continue →",
  hideBack = false,
}: FormActionsProps) {
  return (
    <div className="sticky bottom-0 z-[6] flex items-center justify-between gap-4 border-t border-border bg-white/92 px-6 py-4 backdrop-blur-md md:px-10">
      <button
        type="button"
        onClick={onBack}
        className={cn(
          "h-[52px] rounded-xl px-[22px] text-[15px] font-semibold text-muted-foreground transition-colors hover:text-foreground",
          hideBack && "pointer-events-none opacity-0"
        )}
      >
        ← Back
      </button>
      <button
        type="button"
        onClick={onContinue}
        disabled={isLoading || !canContinue}
        className={cn(
          "flex h-[52px] items-center gap-2.5 rounded-xl bg-primary px-8 text-[15.5px] font-bold text-primary-foreground shadow-cta transition-transform hover:-translate-y-px disabled:pointer-events-none disabled:opacity-70"
        )}
      >
        {isLoading && <Loader2 className="h-4 w-4 animate-spin" />}
        {ctaLabel}
      </button>
    </div>
  );
}
