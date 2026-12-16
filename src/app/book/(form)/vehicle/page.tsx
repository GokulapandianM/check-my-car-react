"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { vehicleSchema, type VehicleFormValues } from "@/lib/validations/booking";
import { useBookingStore, type SeatingCapacity } from "@/lib/store/bookingStore";
import { SEATING_OPTIONS, isPricedBySeats, priceFor, seaterLabel } from "@/lib/booking/pricing";
import { SERVICE_LABELS } from "@/lib/booking/service";
import { formatINR } from "@/lib/utils/currency";
import { useBrandsQuery } from "@/lib/hooks/useBrandsQuery";
import { useModelsQuery } from "@/lib/hooks/useModelsQuery";
import { useRegisterFormActions } from "@/components/booking/FormActionsContext";
import { StepContainer } from "@/components/booking/StepContainer";
import { PillSelector } from "@/components/booking/PillSelector";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils/cn";
import { STEP_ROUTES } from "@/lib/booking/steps";
import type { Brand, BrandCategory, VehicleModel } from "@/types/vehicle.types";

// Slider maxes out here; "Unlimited" lets a car driven further than that
// still be selected instead of getting stuck at the slider's ceiling.
const UNLIMITED_KM = 200000;

function formatKm(km: number): string {
  return km >= UNLIMITED_KM ? "200,000+ km" : `${km.toLocaleString("en-IN")} km`;
}

const CATEGORY_LABELS: Record<BrandCategory, string> = {
  mass_market: "Mass Market",
  premium: "Premium",
  luxury: "Luxury",
  commercial: "Commercial",
};

const CATEGORY_ORDER: BrandCategory[] = ["mass_market", "premium", "luxury", "commercial"];

function capitalize(value: string): string {
  return value.charAt(0).toUpperCase() + value.slice(1);
}

function groupBrandsByCategory(brands: Brand[]): Array<[BrandCategory, Brand[]]> {
  const groups = new Map<BrandCategory, Brand[]>();
  for (const brand of brands) {
    const list = groups.get(brand.category) ?? [];
    list.push(brand);
    groups.set(brand.category, list);
  }
  return CATEGORY_ORDER.filter((c) => groups.has(c)).map((c) => [c, groups.get(c)!]);
}

export default function VehicleStepPage() {
  const router = useRouter();
  const {
    brand,
    brandId,
    model,
    modelId,
    year,
    fuelType,
    transmission,
    registrationNumber,
    kmDriven,
    seatingCapacity,
    serviceType,
    updateField,
  } = useBookingStore();
  const needsSeats = isPricedBySeats(serviceType);
  const [isLoading, setIsLoading] = useState(false);

  const { data: brands, isLoading: brandsLoading, isError: brandsError } = useBrandsQuery();
  const { data: models, isLoading: modelsLoading } = useModelsQuery(brandId || null);
  const selectedModel = models?.find((m) => m._id === modelId);

  const {
    setValue,
    resetField,
    watch,
    handleSubmit,
    formState: { errors },
  } = useForm<VehicleFormValues>({
    resolver: zodResolver(vehicleSchema),
    mode: "onChange",
    defaultValues: {
      brand,
      model,
      year: year ?? undefined,
      fuelType: (fuelType || undefined) as VehicleFormValues["fuelType"] | undefined,
      transmission: (transmission || undefined) as VehicleFormValues["transmission"] | undefined,
    },
  });

  const values = watch();
  const hasVehicle = Boolean(values.brand && values.model && values.year);
  const vehicleSpecs = [
    values.fuelType ? capitalize(values.fuelType) : "",
    values.transmission ? capitalize(values.transmission) : "",
    seatingCapacity ? seaterLabel(seatingCapacity) : "",
    kmDriven ? formatKm(kmDriven) : "",
  ]
    .filter(Boolean)
    .join(" · ");

  const onSubmit = handleSubmit(() => {
    setIsLoading(true);
    setTimeout(() => {
      router.push(STEP_ROUTES[2].path);
    }, 320);
  });

  useRegisterFormActions({
    onContinue: onSubmit,
    onBack: () => router.push(STEP_ROUTES[0].path),
    isLoading,
    canContinue:
      vehicleSchema.safeParse(values).success &&
      Boolean(brandId) &&
      Boolean(modelId) &&
      (!needsSeats || seatingCapacity !== null),
    ctaLabel: "Continue →",
  });

  const handleBrandSelect = (selected: Brand) => {
    setValue("brand", selected.name, { shouldValidate: true, shouldDirty: true });
    setValue("model", "", { shouldValidate: true });
    resetField("year");
    resetField("fuelType");
    resetField("transmission");
    updateField("brand", selected.name);
    updateField("brandId", selected._id);
    updateField("model", "");
    updateField("modelId", "");
    updateField("year", null);
    updateField("fuelType", "");
    updateField("transmission", "");
  };

  const handleModelSelect = (selected: VehicleModel) => {
    setValue("model", selected.name, { shouldValidate: true, shouldDirty: true });
    updateField("model", selected.name);
    updateField("modelId", selected._id);
    // A model may not support the fuel/transmission the previous model
    // did — clear both so the user re-picks from what this one actually offers.
    resetField("fuelType");
    resetField("transmission");
    updateField("fuelType", "");
    updateField("transmission", "");
  };

  const handleYearChange = (value: string) => {
    const parsed = Number(value);
    setValue("year", parsed, { shouldValidate: true, shouldDirty: true });
    updateField("year", parsed);
  };

  const handleFuelChange = (value: string) => {
    setValue("fuelType", value as VehicleFormValues["fuelType"], { shouldValidate: true });
    updateField("fuelType", value);
  };

  const handleTransmissionChange = (value: string) => {
    setValue("transmission", value as VehicleFormValues["transmission"], { shouldValidate: true });
    updateField("transmission", value);
  };

  const years = selectedModel
    ? Array.from(
        { length: selectedModel.yearsAvailable.to - selectedModel.yearsAvailable.from + 1 },
        (_, i) => selectedModel.yearsAvailable.to - i
      )
    : [];

  const fuelOptions = (selectedModel?.fuelTypes ?? []).map((f) => ({
    label: capitalize(f),
    value: f,
  }));
  const transmissionOptions = (selectedModel?.transmissionTypes ?? []).map((t) => ({
    label: capitalize(t),
    value: t,
  }));

  return (
    <StepContainer
      title="Tell us about the car"
      subtitle="This helps us bring the right tools and expertise."
    >
      <div className="mb-6">
        <label className="mb-3 block text-[13.5px] font-semibold text-foreground">Brand</label>
        {brandsLoading ? (
          <div className="grid grid-cols-[repeat(auto-fill,minmax(96px,1fr))] gap-2.5">
            {Array.from({ length: 8 }).map((_, i) => (
              <Skeleton key={i} className="h-[74px] rounded-xl" />
            ))}
          </div>
        ) : brandsError ? (
          <p className="text-[13px] font-medium text-destructive">
            Couldn&apos;t load brands. Please refresh and try again.
          </p>
        ) : (
          <div className="space-y-4">
            {groupBrandsByCategory(brands ?? []).map(([category, categoryBrands]) => (
              <div key={category}>
                <div className="mb-2 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
                  {CATEGORY_LABELS[category]}
                </div>
                <div
                  role="group"
                  aria-label={CATEGORY_LABELS[category]}
                  className="grid grid-cols-[repeat(auto-fill,minmax(96px,1fr))] gap-2.5"
                >
                  {categoryBrands.map((option) => {
                    const active = brandId === option._id;
                    return (
                      <button
                        key={option._id}
                        type="button"
                        aria-pressed={active}
                        onClick={() => handleBrandSelect(option)}
                        className={cn(
                          "flex flex-col items-center gap-2 rounded-xl border-[1.5px] px-2 py-[14px] transition-all",
                          active
                            ? "border-primary bg-primary/10"
                            : "border-border bg-white hover:border-primary/40"
                        )}
                      >
                        {option.logoUrl ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img
                            src={option.logoUrl}
                            alt=""
                            className="h-[34px] w-[34px] rounded-[9px] object-contain"
                          />
                        ) : (
                          <span className="flex h-[34px] w-[34px] items-center justify-center rounded-[9px] bg-charcoal font-heading text-[15px] font-bold text-white">
                            {option.name[0]}
                          </span>
                        )}
                        <span className="text-[12.5px] font-semibold text-foreground">
                          {option.name}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        )}
        {errors.brand && (
          <p className="mt-2 text-[12.5px] font-medium text-destructive">{errors.brand.message}</p>
        )}
      </div>

      {brandId && (
        <div className="mb-6 animate-fadeUp">
          <label className="mb-2 block text-[13.5px] font-semibold text-foreground">Model</label>
          {modelsLoading ? (
            <div className="flex flex-wrap gap-[9px]">
              {Array.from({ length: 4 }).map((_, i) => (
                <Skeleton key={i} className="h-11 w-24 rounded-full" />
              ))}
            </div>
          ) : (
            <div role="group" aria-label="Model" className="flex flex-wrap gap-[9px]">
              {(models ?? []).map((option) => {
                const active = modelId === option._id;
                return (
                  <button
                    key={option._id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => handleModelSelect(option)}
                    className={cn(
                      "flex h-11 items-center justify-center gap-1.5 rounded-full border-[1.5px] px-[18px] text-sm font-semibold transition-all",
                      active
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-border bg-white text-foreground hover:border-primary/40"
                    )}
                  >
                    {option.name}
                  </button>
                );
              })}
            </div>
          )}
          {errors.model && (
            <p className="mt-2 text-[12.5px] font-medium text-destructive">{errors.model.message}</p>
          )}
        </div>
      )}

      <div className="mb-6 grid grid-cols-2 gap-4">
        <div>
          <label className="mb-2 block text-[13.5px] font-semibold text-foreground" htmlFor="year">
            Year
          </label>
          <Select
            value={values.year ? String(values.year) : ""}
            onValueChange={handleYearChange}
            disabled={!selectedModel}
          >
            <SelectTrigger id="year" className="h-12 rounded-[10px] border-[1.5px] px-3 text-[15px]">
              <SelectValue placeholder="Select year" />
            </SelectTrigger>
            <SelectContent>
              {years.map((y) => (
                <SelectItem key={y} value={String(y)}>
                  {y}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          {errors.year && (
            <p className="mt-1.5 text-[12.5px] font-medium text-destructive">{errors.year.message}</p>
          )}
        </div>
        <div>
          <label className="mb-2 block text-[13.5px] font-semibold text-foreground" htmlFor="regNo">
            Reg. Number <span className="font-normal text-muted-foreground">(optional)</span>
          </label>
          <Input
            id="regNo"
            placeholder="TN02AB1234"
            value={registrationNumber}
            onChange={(e) => updateField("registrationNumber", e.target.value.toUpperCase())}
            className="h-12 rounded-[10px] border-[1.5px] px-[15px] text-[15px] uppercase focus-visible:border-primary focus-visible:ring-primary/20"
          />
        </div>
      </div>

      <div className="mb-6">
        <label className="mb-2.5 block text-[13.5px] font-semibold text-foreground">Fuel Type</label>
        <PillSelector
          options={fuelOptions}
          value={values.fuelType ?? ""}
          onChange={handleFuelChange}
          ariaLabel="Fuel Type"
        />
        {errors.fuelType && (
          <p className="mt-2 text-[12.5px] font-medium text-destructive">{errors.fuelType.message}</p>
        )}
      </div>

      <div className="mb-6">
        <label className="mb-2.5 block text-[13.5px] font-semibold text-foreground">Transmission</label>
        <PillSelector
          options={transmissionOptions}
          value={values.transmission ?? ""}
          onChange={handleTransmissionChange}
          ariaLabel="Transmission"
        />
        {errors.transmission && (
          <p className="mt-2 text-[12.5px] font-medium text-destructive">
            {errors.transmission.message}
          </p>
        )}
      </div>

      {needsSeats && (
        <div className="mb-6">
          <label className="mb-1 block text-[13.5px] font-semibold text-foreground">Car Size</label>
          <p className="mb-2.5 text-[12.5px] text-muted-foreground">
            {SERVICE_LABELS[serviceType]} is priced by the number of seats.
          </p>
          <div role="group" aria-label="Car size" className="grid max-w-[420px] grid-cols-2 gap-3">
            {SEATING_OPTIONS.map((seats: SeatingCapacity) => {
              const active = seatingCapacity === seats;
              return (
                <button
                  key={seats}
                  type="button"
                  aria-pressed={active}
                  onClick={() => updateField("seatingCapacity", seats)}
                  className={cn(
                    "flex flex-col items-start gap-0.5 rounded-xl border-[1.5px] px-4 py-3 text-left transition-all",
                    active ? "border-primary bg-primary/10" : "border-border bg-white hover:border-primary/40"
                  )}
                >
                  <span className="text-[15px] font-semibold text-foreground">{seaterLabel(seats)}</span>
                  <span className="text-[13px] font-semibold text-primary">
                    {formatINR(priceFor(serviceType, seats) ?? 0)}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      <div className="mb-7">
        <label className="mb-2.5 block text-[13.5px] font-semibold text-foreground">
          Approx. KM Driven — <span className="text-primary">{formatKm(kmDriven ?? 50000)}</span>
        </label>
        <input
          type="range"
          min={0}
          max={UNLIMITED_KM}
          step={5000}
          value={Math.min(kmDriven ?? 50000, UNLIMITED_KM)}
          disabled={(kmDriven ?? 0) >= UNLIMITED_KM}
          onChange={(e) => updateField("kmDriven", Number(e.target.value))}
          className="w-full accent-primary disabled:opacity-40"
        />
        <label className="mt-3 flex cursor-pointer items-center gap-[9px]">
          <Checkbox
            checked={(kmDriven ?? 0) >= UNLIMITED_KM}
            onCheckedChange={(checked) =>
              updateField("kmDriven", checked === true ? UNLIMITED_KM : 50000)
            }
          />
          <span className="text-[13.5px] text-foreground">200,000+ km (Unlimited)</span>
        </label>
      </div>

      <div className="mb-7 rounded-2xl border border-border bg-gray-50 px-5 py-4">
        <div className="text-[14.5px] font-semibold text-foreground">This vehicle will be saved</div>
        <div className="text-[12.5px] text-muted-foreground">
          It&apos;ll appear in your saved vehicles, so you can skip re-entering these details next time.
        </div>
      </div>

      {hasVehicle && (
        <div className="flex animate-popIn items-center gap-4 rounded-2xl border border-border bg-gray-50 px-5 py-[18px]">
          <span className="flex h-[52px] w-[52px] items-center justify-center rounded-xl bg-charcoal text-2xl">
            🚗
          </span>
          <div>
            <div className="font-heading text-[17px] font-bold text-foreground">
              {values.brand} {values.model} ({values.year})
            </div>
            <div className="text-[13px] text-muted-foreground">{vehicleSpecs}</div>
          </div>
        </div>
      )}
    </StepContainer>
  );
}
