"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { TOTAL_STEPS, getStepIndexForPath } from "@/lib/booking/steps";

/**
 * Minimal top bar for the booking flow — logo-free (the rail already
 * carries the logo), just the step counter and a "Save & Exit" link.
 * Data is already saved automatically via the sessionStorage-persisted
 * store, so "exit" is just a navigation away.
 */
export function BookingTopBar() {
  const pathname = usePathname();
  const stepIndex = getStepIndexForPath(pathname ?? "/book");

  return (
    <div className="sticky top-0 z-[5] flex items-center justify-between bg-white/90 px-6 py-[22px] backdrop-blur-md md:px-10">
      <span className="text-sm font-semibold text-muted-foreground">
        <span className="text-foreground">{stepIndex + 1}</span> / {TOTAL_STEPS}
      </span>
      <Link
        href="/"
        className="text-sm font-semibold text-muted-foreground transition-colors hover:text-primary"
      >
        Save &amp; Exit
      </Link>
    </div>
  );
}
