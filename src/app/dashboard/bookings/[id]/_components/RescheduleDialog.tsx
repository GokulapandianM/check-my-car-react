"use client";

import { useMemo, useState } from "react";
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { DateScroller } from "@/components/booking/DateScroller";
import { TimeSlotGrid } from "@/components/booking/TimeSlotGrid";
import { useAvailableDatesQuery } from "@/lib/hooks/useAvailableDatesQuery";
import { useSlotsQuery } from "@/lib/hooks/useSlotsQuery";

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

interface RescheduleDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  cityId: string;
  isSaving: boolean;
  onConfirm: (date: string, timeSlot: string) => void;
}

/** Real slot availability — same DateScroller/TimeSlotGrid + Slots API pattern as the booking flow's Schedule step, scoped to this booking's city. */
export function RescheduleDialog({ open, onOpenChange, cityId, isSaving, onConfirm }: RescheduleDialogProps) {
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");

  const { from, to } = useMemo(() => dateRange(SCROLLER_DAYS), []);
  const { data: availableDates } = useAvailableDatesQuery(open ? cityId : null, from, to);
  const blockedDates = useMemo(
    () => (availableDates ?? []).filter((d) => !d.hasAvailability).map((d) => d.date),
    [availableDates]
  );

  const { data: slotsResult, isLoading: slotsLoading } = useSlotsQuery(open ? cityId : null, date || null);
  const timeSlots = (slotsResult?.slots ?? []).map((s) => s.time);
  const unavailableSlots = (slotsResult?.slots ?? []).filter((s) => !s.available).map((s) => s.time);

  const handleOpenChange = (next: boolean) => {
    if (!next) {
      setDate("");
      setTime("");
    }
    onOpenChange(next);
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle>Reschedule inspection</DialogTitle>
        </DialogHeader>
        <div className="min-w-0 space-y-5">
          <div>
            <label className="mb-2 block text-[13px] font-semibold text-foreground">New date</label>
            <DateScroller
              selectedDate={date}
              onSelect={(d) => {
                setDate(d);
                setTime("");
              }}
              blockedDates={blockedDates}
              days={SCROLLER_DAYS}
            />
          </div>
          <div>
            <label className="mb-2 block text-[13px] font-semibold text-foreground">New time</label>
            {!date ? (
              <p className="text-[13px] text-muted-foreground">Select a date to see available times.</p>
            ) : slotsLoading ? (
              <div className="grid grid-cols-[repeat(auto-fill,minmax(88px,1fr))] gap-2.5">
                {Array.from({ length: 12 }).map((_, i) => (
                  <Skeleton key={i} className="h-[46px] rounded-[10px]" />
                ))}
              </div>
            ) : (
              <TimeSlotGrid slots={timeSlots} selectedSlot={time} onSelect={setTime} unavailableSlots={unavailableSlots} />
            )}
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => handleOpenChange(false)} disabled={isSaving}>
            Cancel
          </Button>
          <Button disabled={!date || !time || isSaving} onClick={() => onConfirm(date, time)}>
            {isSaving ? "Saving…" : "Confirm New Slot"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
