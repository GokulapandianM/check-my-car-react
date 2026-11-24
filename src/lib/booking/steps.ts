export interface BookingStepConfig {
  path: string;
  label: string;
}

/**
 * Canonical step order for the booking flow. Step number/progress is
 * derived from matching the current pathname against this array rather
 * than from Zustand's `currentStep`, so a direct visit to a step URL
 * (refresh, back/forward, shared link) always reflects the real route.
 */
// "Your Info" (/book/info) is hidden for now — step file is still on
// disk, just not wired into the sequence. Re-add it here (and fix up
// the neighboring steps' STEP_ROUTES indices) to bring it back.
export const STEP_ROUTES: readonly BookingStepConfig[] = [
  { path: "/book", label: "Location" },
  { path: "/book/vehicle", label: "Car Details" },
  { path: "/book/pricing", label: "Review Pricing" },
  { path: "/book/schedule", label: "Date & Time" },
  { path: "/book/payment", label: "Payment" },
];

export const TOTAL_STEPS = STEP_ROUTES.length;

export function getStepIndexForPath(pathname: string): number {
  const index = STEP_ROUTES.findIndex((step) => step.path === pathname);
  return index === -1 ? 0 : index;
}
