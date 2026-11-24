import { cn } from "@/lib/utils/cn";

export interface TimeSlotGridProps {
  slots: string[];
  selectedSlot: string;
  onSelect: (slot: string) => void;
  unavailableSlots?: string[];
}

export function TimeSlotGrid({
  slots,
  selectedSlot,
  onSelect,
  unavailableSlots = [],
}: TimeSlotGridProps) {
  return (
    <div
      role="group"
      aria-label="Select Time"
      className="grid grid-cols-[repeat(auto-fill,minmax(88px,1fr))] gap-2.5"
    >
      {slots.map((slot) => {
        const unavailable = unavailableSlots.includes(slot);
        const active = selectedSlot === slot;
        return (
          <button
            key={slot}
            type="button"
            disabled={unavailable}
            aria-pressed={active}
            aria-label={unavailable ? `${slot}, unavailable` : slot}
            onClick={() => onSelect(slot)}
            className={cn(
              "h-[46px] rounded-[10px] border-[1.5px] text-[13.5px] font-semibold transition-all",
              unavailable
                ? "cursor-not-allowed border-border bg-white text-muted-foreground/60 line-through opacity-45"
                : active
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-white text-foreground hover:border-primary/40"
            )}
          >
            {slot}
          </button>
        );
      })}
    </div>
  );
}
