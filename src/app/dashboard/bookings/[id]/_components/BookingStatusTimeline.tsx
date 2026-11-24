import { Check } from "lucide-react";
import { cn } from "@/lib/utils/cn";

// Matches the backend's real 6 non-cancelled statuses exactly (pending →
// confirmed → assigned → in_progress → review → completed) — no fake
// "Report Ready" step, since no Reports feature exists to ever reach it.
const STEPS = ["Booking Placed", "Confirmed", "Inspector Assigned", "In Progress", "Under Review", "Completed"];

interface BookingStatusTimelineProps {
  completedSteps: boolean[];
}

/**
 * Data-driven, not status-string-driven: each step's completion is
 * derived from what's actually present on the booking (inspector
 * assigned, report linked, etc.) rather than a hardcoded status→step
 * lookup, so the timeline can't silently drift out of sync with the
 * booking's real data.
 */
export function BookingStatusTimeline({ completedSteps }: BookingStatusTimelineProps) {
  const currentIndex = completedSteps.lastIndexOf(true);

  return (
    <div className="overflow-x-auto rounded-2xl border border-border bg-white p-6 shadow-sm">
      <div className="flex min-w-[560px] items-start">
        {STEPS.map((step, index) => {
          const done = completedSteps[index];
          const isCurrent = index === currentIndex;
          return (
            <div key={step} className="flex flex-1 flex-col items-center text-center">
              <div className="flex w-full items-center">
                <div
                  className={cn("h-[2px] flex-1", index === 0 ? "invisible" : done ? "bg-success" : "bg-border")}
                />
                <div
                  className={cn(
                    "flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-bold",
                    done
                      ? isCurrent
                        ? "bg-primary text-white"
                        : "bg-success text-white"
                      : "border-2 border-border bg-white text-muted-foreground"
                  )}
                >
                  {done && !isCurrent ? <Check className="h-4 w-4" strokeWidth={3} /> : index + 1}
                </div>
                <div
                  className={cn(
                    "h-[2px] flex-1",
                    index === STEPS.length - 1
                      ? "invisible"
                      : completedSteps[index + 1]
                        ? "bg-success"
                        : "bg-border"
                  )}
                />
              </div>
              <span
                className={cn(
                  "mt-2 px-1 text-[11.5px] font-semibold",
                  done ? "text-foreground" : "text-muted-foreground"
                )}
              >
                {step}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
