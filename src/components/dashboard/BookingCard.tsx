import Link from "next/link";
import { Car } from "lucide-react";
import { Button } from "@/components/ui/button";
import { StatusBadge } from "./StatusBadge";
import { formatINR } from "@/lib/utils/currency";
import { SERVICE_LABELS } from "@/lib/booking/service";
import type { Booking } from "@/types/booking.types";

export interface BookingCardAction {
  label: string;
  href?: string;
  onClick?: () => void;
  primary?: boolean;
}

export interface BookingCardProps {
  booking: Booking;
  actions?: BookingCardAction[];
}

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
}

/**
 * The row/card unit for a single booking — matches the source design's
 * actual layout, which uses this same treatment on both mobile and
 * desktop rather than a separate table row. Whether `/dashboard/bookings`
 * additionally renders a real `<Table>` on wide viewports is a page-level
 * decision left to that route's own phase.
 */
export function BookingCard({ booking, actions = [] }: BookingCardProps) {
  const vehicleLabel = `${booking.vehicle.brandId.name} ${booking.vehicle.modelId.name}`;

  return (
    <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-border bg-white p-5 shadow-sm transition-shadow hover:shadow-md">
      <div className="min-w-[200px]">
        <div className="mb-2 flex flex-wrap items-center gap-2.5">
          <Car className="h-4 w-4 shrink-0 text-muted-foreground" />
          <Link
            href={`/dashboard/bookings/${booking._id}`}
            className="font-heading text-base font-bold text-foreground hover:text-primary"
          >
            {vehicleLabel}
          </Link>
          <StatusBadge status={booking.status} />
        </div>
        <div className="text-[13px] text-muted-foreground">
          {booking.bookingId} · {SERVICE_LABELS[booking.serviceType]} · {formatDate(booking.scheduledDate)}
          , {booking.scheduledTimeSlot}
        </div>
        <div className="mt-0.5 text-[13px] text-muted-foreground">
          Inspector: {booking.inspector?.fullName ?? "—"} · {formatINR(booking.amount)}
        </div>
      </div>

      {actions.length > 0 && (
        <div className="flex flex-wrap gap-2.5">
          {actions.map((action) =>
            action.href ? (
              <Button
                key={action.label}
                asChild
                size="sm"
                variant={action.primary ? "default" : "outline"}
                className="rounded-[9px]"
              >
                <Link href={action.href}>{action.label}</Link>
              </Button>
            ) : (
              <Button
                key={action.label}
                size="sm"
                variant={action.primary ? "default" : "outline"}
                onClick={action.onClick}
                className="rounded-[9px]"
              >
                {action.label}
              </Button>
            )
          )}
        </div>
      )}
    </div>
  );
}
