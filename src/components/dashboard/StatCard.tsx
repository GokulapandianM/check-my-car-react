import type { LucideIcon } from "lucide-react";
import { ArrowDown, ArrowUp, Minus } from "lucide-react";
import { cn } from "@/lib/utils/cn";

export interface StatCardProps {
  label: string;
  value: string;
  icon: LucideIcon;
  trend?: "up" | "down" | "neutral";
  trendValue?: string;
  color?: string;
}

const TREND_ICON = { up: ArrowUp, down: ArrowDown, neutral: Minus };

/** `trend`/`trendValue` are optional — the source design's stat cards don't show a delta at all, so omitting them renders the plain icon/value/label card exactly as designed. */
export function StatCard({ label, value, icon: Icon, trend, trendValue, color = "#E8333A" }: StatCardProps) {
  const TrendIcon = trend ? TREND_ICON[trend] : null;

  return (
    <div className="rounded-2xl border border-border bg-white p-[22px] shadow-sm transition-shadow hover:shadow-md">
      <div
        className="mb-3.5 flex h-[42px] w-[42px] items-center justify-center rounded-[11px]"
        style={{ background: `${color}1A`, color }}
      >
        <Icon className="h-5 w-5" />
      </div>
      <div className="font-heading text-[30px] font-bold text-foreground">{value}</div>
      <div className="flex flex-wrap items-center gap-1.5 text-[13.5px] text-muted-foreground">
        {label}
        {TrendIcon && trendValue && (
          <span
            className={cn(
              "flex items-center gap-0.5 font-semibold",
              trend === "up" && "text-success",
              trend === "down" && "text-destructive",
              trend === "neutral" && "text-muted-foreground"
            )}
          >
            <TrendIcon className="h-3 w-3" />
            {trendValue}
          </span>
        )}
      </div>
    </div>
  );
}
