"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useBookingStore } from "@/lib/store/bookingStore";
import { STEP_ROUTES, TOTAL_STEPS, getStepIndexForPath } from "@/lib/booking/steps";
import { SERVICE_LABELS } from "@/lib/booking/service";
import { LiveBookingSummary } from "./LiveBookingSummary";
import { StepIndicator } from "./StepIndicator";

const STEP_LABELS = STEP_ROUTES.map((step) => step.label);

const TRUST_LINES = [
  "🛡️ Secure payment via Razorpay",
  "⭐ 4.9 rating from 2,400+ users",
  "↩️ Free cancellation up to 24hrs",
];

/**
 * Desktop-only (≥901px, matching the source's own `matchMedia` breakpoint)
 * dark summary rail. Below 901px, `MobileSummaryAccordion` takes over —
 * both read the same store, so nothing needs to be passed between them.
 */
export function LeftSummaryRail() {
  const pathname = usePathname();
  const serviceType = useBookingStore((state) => state.serviceType);
  const stepIndex = getStepIndexForPath(pathname ?? "/book");

  return (
    <aside className="sticky top-0 hidden h-screen flex-col gap-7 overflow-y-auto bg-charcoal px-[34px] py-9 min-[901px]:flex">
      <Link
        href="/"
        className="flex items-baseline gap-px font-heading text-[26px] font-bold tracking-[-0.03em] text-white"
      >
        Check My Car
        <span className="ml-0.5 inline-block h-[9px] w-[9px] -translate-y-0.5 rounded-full bg-primary" />
      </Link>

      <div className="inline-flex w-fit items-center gap-2 rounded-full border border-white/[0.12] bg-white/[0.08] px-3.5 py-[7px] text-[13px] font-semibold text-white">
        <span className="h-[7px] w-[7px] rounded-full bg-primary" />
        {SERVICE_LABELS[serviceType]}
      </div>

      <div className="flex flex-col gap-0.5 rounded-2xl border border-white/[0.09] bg-white/5 p-6">
        <h3 className="mb-1 text-lg text-white">Your Booking</h3>
        <LiveBookingSummary />
      </div>

      <div className="mt-auto flex flex-col gap-4">
        <StepIndicator
          currentStep={stepIndex + 1}
          totalSteps={TOTAL_STEPS}
          stepLabels={STEP_LABELS}
          variant="full"
        />
        <div className="flex flex-col gap-2.5 border-t border-white/[0.08] pt-1.5">
          {TRUST_LINES.map((line) => (
            <div key={line} className="text-[12.5px] text-white/60">
              {line}
            </div>
          ))}
        </div>
      </div>
    </aside>
  );
}
