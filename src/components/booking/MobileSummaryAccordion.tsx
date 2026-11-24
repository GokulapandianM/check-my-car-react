"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils/cn";
import { STEP_ROUTES, TOTAL_STEPS, getStepIndexForPath } from "@/lib/booking/steps";
import { LiveBookingSummary } from "./LiveBookingSummary";
import { StepIndicator } from "./StepIndicator";

/**
 * Sub-901px counterpart to `LeftSummaryRail` — a sticky collapsible bar
 * instead of a persistent sidebar. Open/closed state is local and
 * intentionally not persisted (matches the source, which resets it on
 * every step transition).
 */
export function MobileSummaryAccordion() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const stepIndex = getStepIndexForPath(pathname ?? "/book");

  return (
    <div className="sticky top-0 z-20 min-[901px]:hidden">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className="flex w-full items-center justify-between bg-charcoal px-5 py-3.5 text-white"
      >
        <span className="flex items-center gap-2.5 text-[15px] font-semibold">
          <span className="flex items-baseline gap-px font-heading font-bold">
            Check My Car
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-primary" />
          </span>
          <span className="opacity-50">·</span>
          Booking Summary
        </span>
        <ChevronDown
          className={cn("h-4 w-4 transition-transform duration-200", open && "rotate-180")}
        />
      </button>

      {open && (
        <div className="flex flex-col bg-charcoal px-5 pb-[18px]">
          <LiveBookingSummary />
        </div>
      )}

      <StepIndicator
        currentStep={stepIndex + 1}
        totalSteps={TOTAL_STEPS}
        stepLabels={STEP_ROUTES.map((step) => step.label)}
        variant="bar"
      />
    </div>
  );
}
