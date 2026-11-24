"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { scheduleSchema } from "@/lib/validations/booking";
import { useBookingStore } from "@/lib/store/bookingStore";
import { useSlotsQuery } from "@/lib/hooks/useSlotsQuery";
import { useAvailableDatesQuery } from "@/lib/hooks/useAvailableDatesQuery";
import { useRegisterFormActions } from "@/components/booking/FormActionsContext";
import { StepContainer } from "@/components/booking/StepContainer";
import { DateScroller } from "@/components/booking/DateScroller";
import { TimeSlotGrid } from "@/components/booking/TimeSlotGrid";
import { Textarea } from "@/components/ui/textarea";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils/cn";
import { STEP_ROUTES } from "@/lib/booking/steps";

const SCROLLER_DAYS = 14;

function formatDate(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const dd = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${dd}`;
}

function dateRange(days: number): { from: string; to: string } {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const end = new Date(today);
  end.setDate(today.getDate() + days - 1);
  return { from: formatDate(today), to: formatDate(end) };
}

export default function ScheduleStepPage() {
  const router = useRouter();
  const { cityId, inspectionDate, timeSlot, specialInstructions, updateField } = useBookingStore();
  const [isLoading, setIsLoading] = useState(false);

  const { from, to } = useMemo(() => dateRange(SCROLLER_DAYS), []);
  const { data: availableDates } = useAvailableDatesQuery(cityId || null, from, to);
  const blockedDates = useMemo(
    () => (availableDates ?? []).filter((d) => !d.hasAvailability).map((d) => d.date),
    [availableDates]
  );

  const { data: slotsResult, isLoading: slotsLoading } = useSlotsQuery(
    cityId || null,
    inspectionDate || null
  );
  const timeSlots = (slotsResult?.slots ?? []).map((s) => s.time);
  const unavailableSlots = (slotsResult?.slots ?? []).filter((s) => !s.available).map((s) => s.time);
  const availableCount = timeSlots.length - unavailableSlots.length;

  // If a previously-picked slot is no longer available for the (possibly
  // new) date, clear it rather than silently keeping an invalid selection.
  useEffect(() => {
    if (timeSlot && slotsResult && unavailableSlots.includes(timeSlot)) {
      updateField("timeSlot", "");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [slotsResult]);

  const canContinue = scheduleSchema.safeParse({ inspectionDate, timeSlot }).success;

  const onSubmit = () => {
    setIsLoading(true);
    setTimeout(() => {
      router.push(STEP_ROUTES[4].path);
    }, 320);
  };

  useRegisterFormActions({
    onContinue: onSubmit,
    onBack: () => router.push(STEP_ROUTES[2].path),
    isLoading,
    canContinue,
    ctaLabel: "Continue →",
  });

  return (
    <StepContainer
      title="Pick your inspection slot"
      subtitle="Inspections typically take 60–90 minutes."
    >
      <div className="mb-7">
        <label className="mb-3 block text-[13.5px] font-semibold text-foreground">Select Date</label>
        <DateScroller
          selectedDate={inspectionDate}
          onSelect={(date) => updateField("inspectionDate", date)}
          blockedDates={blockedDates}
          days={SCROLLER_DAYS}
        />
      </div>

      <div className="mb-7">
        <div className="mb-3 flex items-center justify-between">
          <label className="text-[13.5px] font-semibold text-foreground">Select Time</label>
          {inspectionDate && !slotsLoading && (
            <span
              className={cn(
                "text-[12.5px] font-semibold",
                availableCount <= 3 ? "text-[#b45309]" : "text-success"
              )}
            >
              {availableCount <= 3
                ? `🟡 Only ${availableCount} slot${availableCount === 1 ? "" : "s"} left`
                : `🟢 ${availableCount} slots available`}
            </span>
          )}
        </div>
        {!inspectionDate ? (
          <p className="text-[13px] text-muted-foreground">Select a date to see available times.</p>
        ) : slotsLoading ? (
          <div className="grid grid-cols-[repeat(auto-fill,minmax(88px,1fr))] gap-2.5">
            {Array.from({ length: 12 }).map((_, i) => (
              <Skeleton key={i} className="h-[46px] rounded-[10px]" />
            ))}
          </div>
        ) : (
          <TimeSlotGrid
            slots={timeSlots}
            selectedSlot={timeSlot}
            onSelect={(slot) => updateField("timeSlot", slot)}
            unavailableSlots={unavailableSlots}
          />
        )}
        {!canContinue && !timeSlot && inspectionDate && (
          <p className="mt-2 text-[12.5px] font-medium text-destructive">Please select a time slot</p>
        )}
      </div>

      <div>
        <label className="mb-2 block text-[13.5px] font-semibold text-foreground" htmlFor="instructions">
          Special Instructions <span className="font-normal text-muted-foreground">(optional)</span>
        </label>
        <Textarea
          id="instructions"
          value={specialInstructions}
          onChange={(e) => updateField("specialInstructions", e.target.value)}
          placeholder="Any specific requests for the inspector?"
          className="min-h-[80px] rounded-[10px] border-[1.5px] px-[15px] py-[13px] text-[15px] focus-visible:border-primary focus-visible:ring-primary/20"
        />
      </div>
    </StepContainer>
  );
}
