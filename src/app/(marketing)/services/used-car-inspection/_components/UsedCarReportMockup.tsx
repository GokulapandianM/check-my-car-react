import { AnimatedScoreRing } from "@/components/services/AnimatedScoreRing";

const SCORE_BARS = [
  { name: "Engine & Transmission", val: 92, color: "#15803d" },
  { name: "Body & Paint", val: 74, color: "#b45309" },
  { name: "Electricals", val: 95, color: "#15803d" },
  { name: "Suspension", val: 68, color: "#b45309" },
];

const STATUS_LEGEND = [
  { label: "Normal", color: "#15803d", bg: "#dcfce7" },
  { label: "Repainted", color: "#1d4ed8", bg: "#dbeafe" },
  { label: "Warning", color: "#b45309", bg: "#fef3c7" },
];

/** Report preview mockup for the Used Car Inspection page's Report Preview split section. */
export function UsedCarReportMockup() {
  return (
    <div className="rounded-[18px] bg-white p-7 text-foreground shadow-[0_40px_80px_rgba(0,0,0,0.4)]">
      <div className="flex items-center gap-5 border-b border-border pb-5">
        <AnimatedScoreRing score={78} size={88} label="/ 100" labelColor="#6B7280" />
        <div>
          <div className="text-xs text-muted-foreground">
            Vehicle Health Report
          </div>
          <div className="font-heading text-[19px] font-bold text-foreground">
            Hyundai Creta SX · 2020
          </div>
          <span className="mt-1.5 inline-block rounded-lg bg-[#dcfce7] px-2.5 py-1 text-xs font-bold text-[#15803d]">
            GOOD · NEGOTIATE
          </span>
        </div>
      </div>

      <div className="my-5 flex flex-col gap-3">
        {SCORE_BARS.map((bar) => (
          <div key={bar.name}>
            <div className="mb-1 flex items-center justify-between text-[13px]">
              <span>{bar.name}</span>
              <span className="font-semibold" style={{ color: bar.color }}>
                {bar.val}%
              </span>
            </div>
            <div className="h-[7px] overflow-hidden rounded-full bg-card">
              <div
                className="h-full rounded-full"
                style={{ width: `${bar.val}%`, backgroundColor: bar.color }}
              />
            </div>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap gap-2">
        {STATUS_LEGEND.map((item) => (
          <span
            key={item.label}
            className="rounded-md px-2.5 py-1 text-xs font-semibold"
            style={{ color: item.color, backgroundColor: item.bg }}
          >
            ● {item.label}
          </span>
        ))}
      </div>
    </div>
  );
}
