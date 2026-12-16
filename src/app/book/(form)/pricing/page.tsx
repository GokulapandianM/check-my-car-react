"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useBookingStore } from "@/lib/store/bookingStore";
import { useCitiesQuery } from "@/lib/hooks/useCitiesQuery";
import { isPricedBySeats, priceFor, seaterLabel } from "@/lib/booking/pricing";
import { useRegisterFormActions } from "@/components/booking/FormActionsContext";
import { StepContainer } from "@/components/booking/StepContainer";
import { SERVICE_LABELS } from "@/lib/booking/service";
import { STEP_ROUTES } from "@/lib/booking/steps";
import { formatINR } from "@/lib/utils/currency";

const INCLUDES = ["Complete checklist", "Photo evidence", "Instant PDF report"];

export default function PricingStepPage() {
  const router = useRouter();
  const { data: cities } = useCitiesQuery();
  const { serviceType, seatingCapacity, cityId, brand, model, year, totalPrice, updateField } =
    useBookingStore();

  const needsSeats = isPricedBySeats(serviceType);
  const cityMultiplier = cities?.find((c) => c._id === cityId)?.basePriceMultiplier ?? 1;
  const listPrice = priceFor(serviceType, seatingCapacity);
  const computedPrice =
    listPrice === undefined ? undefined : Math.round(listPrice * cityMultiplier * 100) / 100;
  const isFleet = serviceType === "fleet";
  const missingSeats = needsSeats && seatingCapacity === null;

  // No pricing GET endpoint exists — this recomputes the same estimate
  // the real POST /bookings would charge, so it only needs to re-sync
  // when the inputs it depends on actually change. GST/add-ons/coupons
  // removed from this flow, so the total is just the service price for
  // this car size, no other line items.
  useEffect(() => {
    if (computedPrice !== undefined && computedPrice !== totalPrice) {
      updateField("basePrice", computedPrice);
      updateField("gstAmount", 0);
      updateField("totalPrice", computedPrice);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [computedPrice]);

  const vehicleSummary = brand && model && year ? `${brand} ${model} (${year})` : "Vehicle details pending";

  const onSubmit = () => {
    router.push(STEP_ROUTES[3].path);
  };

  useRegisterFormActions({
    onContinue: onSubmit,
    onBack: () => router.push(STEP_ROUTES[1].path),
    isLoading: false,
    canContinue: computedPrice !== undefined && !isFleet,
    ctaLabel: "Continue →",
  });

  return (
    <StepContainer
      title="Review your inspection package"
      subtitle="Transparent pricing, no hidden charges."
    >
      <div className="mb-6">
        <div className="font-heading text-[19px] font-bold text-foreground">
          {SERVICE_LABELS[serviceType]}
        </div>
        <div className="text-sm text-muted-foreground">{vehicleSummary}</div>
      </div>

      {isFleet ? (
        <div className="mb-6 rounded-xl border border-border bg-gray-50 px-4 py-[13px] text-[13px] text-muted-foreground">
          Fleet inspections are priced per fleet size and requirements — our team will reach out with a
          custom quote after you submit your details.
        </div>
      ) : missingSeats ? (
        <div className="mb-6 rounded-xl border border-border bg-gray-50 px-4 py-[13px] text-[13px] text-muted-foreground">
          Please go back to Car Details and choose whether the car is a 5 seater or 7 seater.
        </div>
      ) : (
        <div className="mb-6 rounded-2xl border-[1.5px] border-border border-l-4 border-l-primary px-6 py-[22px]">
          <div className="mb-4 flex items-start justify-between gap-4">
            <div>
              <div className="text-[13px] font-semibold text-muted-foreground">
                {SERVICE_LABELS[serviceType]}
                {seatingCapacity ? ` · ${seaterLabel(seatingCapacity)}` : ""}
              </div>
              <div className="font-heading text-[22px] font-bold text-foreground">
                {formatINR(computedPrice ?? 0)}
              </div>
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            {INCLUDES.map((item) => (
              <span
                key={item}
                className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-gray-50 px-[11px] py-1.5 text-[12.5px] font-medium text-foreground"
              >
                ✓ {item}
              </span>
            ))}
          </div>
        </div>
      )}

      {!isFleet && computedPrice !== undefined && (
        <div className="mb-5 flex items-center justify-between rounded-2xl border border-border bg-gray-50 px-[22px] py-5">
          <span className="text-base font-bold text-foreground">Total</span>
          <span className="font-heading text-2xl font-bold text-primary">{formatINR(totalPrice)}</span>
        </div>
      )}

      <div className="rounded-xl border border-[#fed7aa] bg-[#fff7ed] px-4 py-[13px] text-[13px] text-[#9a3412]">
        💡 Confirm car availability with seller before booking.
      </div>
    </StepContainer>
  );
}
