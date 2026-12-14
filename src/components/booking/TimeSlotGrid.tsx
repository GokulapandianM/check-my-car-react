import { cn } from "@/lib/utils/cn";

// Must match each inspection's duration in the backend's SLOT_DEFINITIONS
// (check-my-car-api/src/modules/slots/config/slot-config.ts) — the API only
// returns each slot's start time, so the end time shown here is derived,
// not server-provided.
const SLOT_DURATION_MINUTES = 90;

function formatSlotRange(start: string): string {
  const [h, m] = start.split(":").map(Number);
  const endTotalMinutes = h * 60 + m + SLOT_DURATION_MINUTES;
  const endH = Math.floor(endTotalMinutes / 60) % 24;
  const endM = endTotalMinutes % 60;
  const end = `${String(endH).padStart(2, "0")}:${String(endM).padStart(2, "0")}`;
  return `${start} - ${end}`;
}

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
      className="grid grid-cols-[repeat(auto-fill,minmax(118px,1fr))] gap-2.5"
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
            aria-label={unavailable ? `${formatSlotRange(slot)}, unavailable` : formatSlotRange(slot)}
            onClick={() => onSelect(slot)}
            className={cn(
              "h-[46px] rounded-[10px] border-[1.5px] px-1.5 text-[12px] font-semibold transition-all",
              unavailable
                ? "cursor-not-allowed border-border bg-white text-muted-foreground/60 line-through opacity-45"
                : active
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-white text-foreground hover:border-primary/40"
            )}
          >
            {formatSlotRange(slot)}
          </button>
        );
      })}
    </div>
  );
}
