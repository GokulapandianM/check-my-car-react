"use client";

import { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils/cn";

export interface DateScrollerProps {
  selectedDate: string;
  onSelect: (date: string) => void;
  blockedDates?: string[];
  days?: number;
}

interface DateCard {
  key: string;
  dow: string;
  day: string;
  mon: string;
}

const DOWS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

// Local Y-M-D, not toISOString() — that converts to UTC first, which
// rolls back to the previous calendar day in any timezone ahead of UTC
// (e.g. IST), silently misaligning this key against the backend's
// (correctly local) blockedDates.
function toDateKey(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

function buildDateCards(days: number): DateCard[] {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const cards: DateCard[] = [];
  for (let i = 0; i < days; i++) {
    const d = new Date(today);
    d.setDate(today.getDate() + i);
    cards.push({
      key: toDateKey(d),
      dow: DOWS[d.getDay()],
      day: String(d.getDate()),
      mon: MONTHS[d.getMonth()],
    });
  }
  return cards;
}

/**
 * Horizontal 14-day scroller with left/right arrow buttons, matching the
 * source's date-card row. Dates are generated from the real "today"
 * (rather than the source's hardcoded demo date) since this needs to
 * reflect an actual upcoming schedule.
 */
export function DateScroller({
  selectedDate,
  onSelect,
  blockedDates = [],
  days = 14,
}: DateScrollerProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const cards = buildDateCards(days);

  const scroll = (direction: "left" | "right") => {
    scrollRef.current?.scrollBy({ left: direction === "left" ? -160 : 160, behavior: "smooth" });
  };

  return (
    <div className="flex items-center gap-2">
      <button
        type="button"
        onClick={() => scroll("left")}
        aria-label="Scroll dates left"
        className="hidden h-9 w-9 shrink-0 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-primary hover:text-primary sm:flex"
      >
        <ChevronLeft className="h-4 w-4" />
      </button>

      <div
        ref={scrollRef}
        role="group"
        aria-label="Select Date"
        className="flex min-w-0 flex-1 gap-2.5 overflow-x-auto pb-2"
      >
        {cards.map((card) => {
          const blocked = blockedDates.includes(card.key);
          const active = selectedDate === card.key;
          return (
            <button
              key={card.key}
              type="button"
              disabled={blocked}
              aria-pressed={active}
              aria-label={`${card.dow} ${card.day} ${card.mon}${blocked ? ", unavailable" : ""}`}
              onClick={() => onSelect(card.key)}
              className={cn(
                "flex w-[66px] shrink-0 flex-col items-center gap-0.5 rounded-xl border-[1.5px] py-3 transition-all",
                blocked
                  ? "cursor-not-allowed border-border bg-white text-muted-foreground line-through opacity-40"
                  : active
                    ? "border-primary bg-primary text-white"
                    : "border-border bg-white text-foreground hover:border-primary/40"
              )}
            >
              <span className="text-xs opacity-70">{card.dow}</span>
              <span className="font-heading text-[22px] font-bold">{card.day}</span>
              <span className="text-xs opacity-70">{card.mon}</span>
            </button>
          );
        })}
      </div>

      <button
        type="button"
        onClick={() => scroll("right")}
        aria-label="Scroll dates right"
        className="hidden h-9 w-9 shrink-0 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-primary hover:text-primary sm:flex"
      >
        <ChevronRight className="h-4 w-4" />
      </button>
    </div>
  );
}
