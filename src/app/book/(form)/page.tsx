"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { locationSchema, type LocationFormValues } from "@/lib/validations/booking";
import { useBookingStore } from "@/lib/store/bookingStore";
import { useCitiesQuery } from "@/lib/hooks/useCitiesQuery";
import { useRegisterFormActions } from "@/components/booking/FormActionsContext";
import { StepContainer } from "@/components/booking/StepContainer";
import { Textarea } from "@/components/ui/textarea";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils/cn";
import { STEP_ROUTES } from "@/lib/booking/steps";
import type { City } from "@/types/city.types";

export default function LocationStepPage() {
  const router = useRouter();
  const { city, cityId, address, updateField } = useBookingStore();
  const [isLoading, setIsLoading] = useState(false);

  const { data: cities, isLoading: citiesLoading, isError: citiesError } = useCitiesQuery();

  const {
    register,
    setValue,
    watch,
    handleSubmit,
    formState: { errors },
  } = useForm<LocationFormValues>({
    resolver: zodResolver(locationSchema),
    mode: "onChange",
    defaultValues: { city, address },
  });

  const values = watch();

  const onSubmit = handleSubmit(() => {
    setIsLoading(true);
    setTimeout(() => {
      router.push(STEP_ROUTES[1].path);
    }, 320);
  });

  useRegisterFormActions({
    onContinue: onSubmit,
    isLoading,
    canContinue: locationSchema.safeParse(values).success && Boolean(cityId),
    ctaLabel: "Continue →",
    hideBack: true,
  });

  const selectCity = (selected: City) => {
    setValue("city", selected.name, { shouldValidate: true, shouldDirty: true });
    updateField("city", selected.name);
    updateField("cityId", selected._id);
  };

  const handleCitySelect = (option: City) => {
    if (!option.isActive || option.isComingSoon) return;
    selectCity(option);
  };

  return (
    <StepContainer
      title="Where's the car located?"
      subtitle="We'll send our inspector to this address."
    >
      <div className="mb-7">
        <label className="mb-3 block text-[13.5px] font-semibold text-foreground">City</label>
        {citiesLoading ? (
          <div className="grid grid-cols-[repeat(auto-fill,minmax(150px,1fr))] gap-3">
            {Array.from({ length: 6 }).map((_, i) => (
              <Skeleton key={i} className="h-[62px] rounded-xl" />
            ))}
          </div>
        ) : citiesError ? (
          <p className="text-[13px] font-medium text-destructive">
            Couldn&apos;t load cities. Please refresh and try again.
          </p>
        ) : (
          <div
            role="group"
            aria-label="City"
            className="grid grid-cols-[repeat(auto-fill,minmax(150px,1fr))] gap-3"
          >
            {(cities ?? []).map((option) => {
              const active = cityId === option._id;
              const disabled = !option.isActive || option.isComingSoon;
              return (
                <button
                  key={option._id}
                  type="button"
                  disabled={disabled}
                  aria-pressed={active}
                  onClick={() => handleCitySelect(option)}
                  className={cn(
                    "flex flex-col items-start gap-1 rounded-xl border-[1.5px] px-4 py-[14px] text-left transition-all",
                    disabled
                      ? "cursor-not-allowed border-border bg-white opacity-50"
                      : active
                        ? "border-primary bg-primary/10"
                        : "border-border bg-white hover:border-primary/40"
                  )}
                >
                  <span className="text-[15px] font-semibold text-foreground">{option.name}</span>
                  {option.isComingSoon && (
                    <span className="text-[11px] font-medium text-muted-foreground">Coming Soon</span>
                  )}
                  {active && <span className="text-xs font-semibold text-primary">✓ Selected</span>}
                </button>
              );
            })}
          </div>
        )}
        {errors.city && (
          <p className="mt-2 text-[12.5px] font-medium text-destructive">{errors.city.message}</p>
        )}
      </div>

      <div className="mb-6">
        <label className="mb-2 block text-[13.5px] font-semibold text-foreground" htmlFor="address">
          Full Address
        </label>
        <Textarea
          id="address"
          placeholder="House/Flat No, Street, Landmark…"
          className="mb-1.5 min-h-[88px] rounded-[10px] border-[1.5px] px-[15px] py-[13px] text-[15px] focus-visible:border-primary focus-visible:ring-primary/20"
          {...register("address", {
            onChange: (e) => updateField("address", e.target.value),
          })}
        />
        {errors.address && (
          <p className="text-[12.5px] font-medium text-destructive">{errors.address.message}</p>
        )}
      </div>

    </StepContainer>
  );
}
