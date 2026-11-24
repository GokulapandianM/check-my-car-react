interface LiveCheck {
  name: string;
  status: string;
  mark: string;
  color: string;
  bg: string;
  delay: string;
}

const LIVE_CHECKS: LiveCheck[] = [
  {
    name: "Engine oil level",
    status: "Normal",
    mark: "✓",
    color: "#15803d",
    bg: "#dcfce7",
    delay: "0s",
  },
  {
    name: "Front-left panel",
    status: "Repainted",
    mark: "!",
    color: "#1d4ed8",
    bg: "#dbeafe",
    delay: "0.15s",
  },
  {
    name: "Brake pads",
    status: "Warning",
    mark: "!",
    color: "#b45309",
    bg: "#fef3c7",
    delay: "0.3s",
  },
  {
    name: "Battery health",
    status: "Normal",
    mark: "✓",
    color: "#15803d",
    bg: "#dcfce7",
    delay: "0.45s",
  },
  {
    name: "Suspension",
    status: "Critical",
    mark: "✕",
    color: "#c9282f",
    bg: "#fee2e2",
    delay: "0.6s",
  },
];

/**
 * Hero mockup for the Used Car Inspection page: a "live inspection"
 * checklist that ticks its rows in with staggered CSS delays, matching
 * the source design's animation exactly. Pure CSS — no client JS.
 */
export function LiveChecklistMockup() {
  return (
    <div className="animate-floaty rounded-[20px] bg-white p-6 text-foreground shadow-[0_30px_70px_rgba(0,0,0,0.35)]">
      <div className="mb-1.5 flex items-center justify-between border-b border-border pb-3.5">
        <div className="font-heading text-base font-bold text-foreground">
          Live Inspection
        </div>
        <div className="text-xs text-muted-foreground">42 / 150 checked</div>
      </div>
      {LIVE_CHECKS.map((check) => (
        <div
          key={check.name}
          className="animate-tickIn flex items-center justify-between border-b border-card py-[11px] last:border-b-0"
          style={{ animationDelay: check.delay }}
        >
          <span className="flex items-center gap-2.5 text-sm">
            <span
              className="flex h-5 w-5 items-center justify-center rounded-full text-xs font-bold"
              style={{ background: check.bg, color: check.color }}
            >
              {check.mark}
            </span>
            {check.name}
          </span>
          <span
            className="rounded-md px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-[0.03em]"
            style={{ background: check.bg, color: check.color }}
          >
            {check.status}
          </span>
        </div>
      ))}
    </div>
  );
}
