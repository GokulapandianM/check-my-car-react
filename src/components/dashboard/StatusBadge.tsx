import { cn } from "@/lib/utils/cn";

export type StatusBadgeVariant = "booking" | "rating" | "payment";

export interface StatusBadgeProps {
  status: string;
  variant?: StatusBadgeVariant;
  className?: string;
}

interface StatusStyle {
  color: string;
  bg: string;
  label?: string;
}

// Booking statuses per the mega-prompt's explicit color spec (pending
// amber, confirmed blue, in-progress green, completed gray, cancelled
// red). Confirmed/Completed/Cancelled colors match the source design's
// literal token values exactly (--blue/--gray/--red-dark are its own
// script constants, not shared site tokens).
// The real backend has 7 booking statuses (pending/confirmed/assigned/
// in_progress/review/completed/cancelled) — assigned/review were missing
// here, which silently fell back to the "Pending" style/label below.
const BOOKING_STYLES: Record<string, StatusStyle> = {
  pending: { color: "#b45309", bg: "#fef3c7", label: "Pending" },
  confirmed: { color: "#1d4ed8", bg: "#dbeafe", label: "Confirmed" },
  assigned: { color: "#0e7490", bg: "#cffafe", label: "Assigned" },
  in_progress: { color: "#15803d", bg: "#dcfce7", label: "In Progress" },
  review: { color: "#6d28d9", bg: "#ede9fe", label: "In Review" },
  completed: { color: "#6B7280", bg: "#f1f3f5", label: "Completed" },
  cancelled: { color: "#c9282f", bg: "#fee2e2", label: "Cancelled" },
};

const RATING_STYLES: Record<string, StatusStyle> = {
  EXCELLENT: { color: "#15803d", bg: "#dcfce7" },
  GOOD: { color: "#15803d", bg: "#dcfce7" },
  FAIR: { color: "#b45309", bg: "#fef3c7" },
  POOR: { color: "#c9282f", bg: "#fee2e2" },
};

// Real PaymentStatus values (types/booking.types.ts) — "successful" was
// a mock-only label; the backend only ever produces pending/paid/refunded/failed.
const PAYMENT_STYLES: Record<string, StatusStyle> = {
  pending: { color: "#b45309", bg: "#fef3c7", label: "Pending" },
  paid: { color: "#15803d", bg: "#dcfce7", label: "Paid" },
  failed: { color: "#c9282f", bg: "#fee2e2", label: "Failed" },
  refunded: { color: "#1d4ed8", bg: "#dbeafe", label: "Refunded" },
};

const STYLE_MAP: Record<StatusBadgeVariant, Record<string, StatusStyle>> = {
  booking: BOOKING_STYLES,
  rating: RATING_STYLES,
  payment: PAYMENT_STYLES,
};

/** Reusable status pill — `variant` selects the color/label map, `status` is the raw value within it. */
export function StatusBadge({ status, variant = "booking", className }: StatusBadgeProps) {
  const style = STYLE_MAP[variant][status] ?? STYLE_MAP[variant][Object.keys(STYLE_MAP[variant])[0]];

  return (
    <span
      className={cn("inline-block whitespace-nowrap rounded-md px-[9px] py-[3px] text-[11px] font-bold", className)}
      style={{ color: style.color, background: style.bg }}
    >
      {style.label ?? status}
    </span>
  );
}
