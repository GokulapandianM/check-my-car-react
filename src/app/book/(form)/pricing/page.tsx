"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { pricingSchema } from "@/lib/validations/booking";
import { useBookingStore, type PackageTier } from "@/lib/store/bookingStore";
import { useCitiesQuery } from "@/lib/hooks/useCitiesQuery";
import { SERVICE_BASE_PRICES } from "@/lib/booking/pricing";
import { useRegisterFormActions } from "@/components/booking/FormActionsContext";
import { StepContainer } from "@/components/booking/StepContainer";
import { SERVICE_LABELS } from "@/lib/booking/service";
import { STEP_ROUTES } from "@/lib/booking/steps";
import { formatINR } from "@/lib/utils/currency";
import { cn } from "@/lib/utils/cn";

const INCLUDES = ["200-point check", "Photo report", "PDF report"];

// Matches the marketing site's two Used Car Inspection tiers exactly
// (PricingSection / the used-car-inspection service page) — this is the
// only service with more than one package.
const USED_CAR_PACKAGES: {
  id: PackageTier;
  name: string;
  price: number;
  recommended?: boolean;
  features: string[];
}[] = [
  {
    id: "standard",
    name: "Standard",
    price: 1500,
    features: ["200-point checklist", "Photographic evidence", "Instant PDF report"],
  },
  {
    id: "comprehensive",
    name: "Comprehensive",
    price: 2500,
    recommended: true,
    features: [
      "Full 200-point checklist",
      "Detailed negotiation report",
      "Accident history",
      "Flood history",
      "Priority scheduling",
    ],
  },
];

export default function PricingStepPage() {
  const router = useRouter();
  const { data: cities } = useCitiesQuery();
  const { serviceType, packageTier, cityId, brand, model, year, totalPrice, updateField } =
    useBookingStore();

  const isUsedCar = serviceType === "used_car";
  const selectedPackage =
    USED_CAR_PACKAGES.find((p) => p.id === packageTier) ?? USED_CAR_PACKAGES[1];
  const cityMultiplier = cities?.find((c) => c._id === cityId)?.basePriceMultiplier ?? 1;
  const flatServicePrice = SERVICE_BASE_PRICES[serviceType];
  const computedPrice = isUsedCar
    ? selectedPackage.price
    : flatServicePrice !== undefined
      ? Math.round(flatServicePrice * cityMultiplier * 100) / 100
      : undefined;
  const isFleet = computedPrice === undefined;

  // No pricing GET endpoint exists — this recomputes the same estimate
  // the real POST /bookings would charge, so it only needs to re-sync
  // when the inputs it depends on actually change. GST/add-ons/coupons
  // removed from this flow, so the total is just the package/service
  // price, no other line items.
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
    canContinue: pricingSchema.safeParse({ serviceType }).success && !isFleet,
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
      ) : isUsedCar ? (
        <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {USED_CAR_PACKAGES.map((pkg) => {
            const isSelected = pkg.id === packageTier;
            return (
              <button
                key={pkg.id}
                type="button"
                onClick={() => updateField("packageTier", pkg.id)}
                className={cn(
                  "relative flex flex-col rounded-2xl border-[1.5px] px-6 py-5 text-left transition-all",
                  isSelected ? "border-primary bg-primary/[0.04]" : "border-border bg-white hover:border-primary/40"
                )}
              >
                {pkg.recommended && (
                  <span className="absolute -top-[11px] left-5 rounded-full bg-primary px-3 py-1 text-[11px] font-bold tracking-[0.02em] text-white">
                    RECOMMENDED
                  </span>
                )}
                <div className="mb-1 flex items-center justify-between gap-3">
                  <span className="font-heading text-[17px] font-bold text-foreground">{pkg.name}</span>
                  <span className="font-heading text-[20px] font-bold text-foreground">
                    {formatINR(pkg.price)}
                  </span>
                </div>
                <div className="flex flex-col gap-1.5">
                  {pkg.features.map((feature) => (
                    <div key={feature} className="flex items-start gap-1.5 text-[13px] text-muted-foreground">
                      <span className="mt-0.5 text-primary">✓</span>
                      {feature}
                    </div>
                  ))}
                </div>
              </button>
            );
          })}
        </div>
      ) : (
        <div className="mb-6 rounded-2xl border-[1.5px] border-border border-l-4 border-l-primary px-6 py-[22px]">
          <div className="mb-4 flex items-start justify-between gap-4">
            <div className="font-heading text-[22px] font-bold text-foreground">
              {formatINR(computedPrice)}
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

      {!isFleet && (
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
