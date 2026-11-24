"use client";

import { usePathname } from "next/navigation";
import { useBookingStore } from "@/lib/store/bookingStore";
import { getStepIndexForPath } from "@/lib/booking/steps";
import { formatINR } from "@/lib/utils/currency";

interface SummaryRow {
  icon: string;
  label: string;
  value: string;
}

function formatDateLabel(iso: string): string {
  if (!iso) return "";
  return new Date(iso).toLocaleDateString("en-IN", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

/**
 * The "Your Booking" live summary — shared verbatim between the desktop
 * left rail and the mobile accordion body (both host it on the same dark
 * background). Reads Zustand directly rather than taking props so both
 * hosts stay in sync without prop drilling.
 */
export function LiveBookingSummary() {
  const pathname = usePathname();
  const stepIndex = getStepIndexForPath(pathname ?? "/book");
  const {
    city,
    address,
    brand,
    model,
    year,
    fullName,
    phone,
    inspectionDate,
    timeSlot,
    totalPrice,
  } = useBookingStore();

  const hasLoc = Boolean(city);
  const hasVehicle = Boolean(brand && model && year);
  const hasPrice = stepIndex >= 2;
  const hasContact = Boolean(fullName);
  const hasDate = Boolean(inspectionDate && timeSlot);

  const rows: SummaryRow[] = [];
  if (hasLoc) {
    rows.push({
      icon: "📍",
      label: "Location",
      value: address ? `${city} — ${address.slice(0, 40)}` : city,
    });
  }
  if (hasVehicle) {
    rows.push({ icon: "🚗", label: "Vehicle", value: `${brand} ${model} (${year})` });
  }
  if (hasPrice) {
    rows.push({ icon: "💰", label: "Price", value: formatINR(totalPrice) });
  }
  if (hasContact) {
    rows.push({
      icon: "👤",
      label: "Contact",
      value: phone ? `${fullName} · +91 ${phone}` : fullName,
    });
  }
  if (hasDate) {
    rows.push({ icon: "📅", label: "Date", value: `${formatDateLabel(inspectionDate)} — ${timeSlot}` });
  }

  if (rows.length === 0) {
    return (
      <p className="py-3.5 text-sm text-white/45">
        Fill in details to see your booking summary.
      </p>
    );
  }

  return (
    <div className="flex flex-col">
      {rows.map((row) => (
        <div
          key={row.label}
          className="flex animate-fadeUp gap-3 border-t border-white/[0.08] py-3.5 first:border-t-0"
        >
          <span className="text-base leading-none">{row.icon}</span>
          <div className="min-w-0">
            <div className="text-[11px] font-semibold uppercase tracking-wide text-white/50">
              {row.label}
            </div>
            <div className="truncate text-sm font-medium text-white">{row.value}</div>
          </div>
        </div>
      ))}
    </div>
  );
}
