const CHECKLIST_STATUS = [
  { name: "Paint & Body", status: "Passed", color: "#15803d", bg: "#dcfce7" },
  { name: "Interior Fittings", status: "Passed", color: "#15803d", bg: "#dcfce7" },
  { name: "Electricals & Features", status: "2 Issues", color: "#b45309", bg: "#fef3c7" },
  { name: "Documentation", status: "Passed", color: "#15803d", bg: "#dcfce7" },
  { name: "Accessories", status: "1 Issue", color: "#b45309", bg: "#fef3c7" },
];

/**
 * Report preview mockup for the New Car PDI page — checklist statuses,
 * defect photo placeholders, and a dealer-acknowledgement box. No score
 * ring: PDI is pass/fail per category, not a 0-100 condition score like
 * the Used Car page's report.
 */
export function PDIReportMockup() {
  return (
    <div className="rounded-[18px] bg-white p-7 text-foreground shadow-[0_40px_80px_rgba(0,0,0,0.4)]">
      <div className="flex items-center justify-between border-b border-border pb-5">
        <div>
          <div className="text-xs text-muted-foreground">New Car PDI Report</div>
          <div className="font-heading text-[19px] font-bold text-foreground">
            Tata Nexon XZ+ · New
          </div>
        </div>
        <span className="rounded-lg bg-[#fef3c7] px-2.5 py-1 text-xs font-bold text-[#b45309]">
          3 Issues Found
        </span>
      </div>

      <div className="my-5 flex flex-col gap-2.5">
        {CHECKLIST_STATUS.map((row) => (
          <div
            key={row.name}
            className="flex items-center justify-between text-[13.5px]"
          >
            <span className="text-[#374151]">{row.name}</span>
            <span
              className="rounded-md px-2 py-0.5 text-xs font-semibold"
              style={{ color: row.color, backgroundColor: row.bg }}
            >
              {row.status}
            </span>
          </div>
        ))}
      </div>

      <div className="mb-5 flex gap-2.5">
        {["scratch_bumper.jpg", "missing_mat.jpg"].map((label) => (
          <div
            key={label}
            className="flex aspect-[4/3] flex-1 items-center justify-center rounded-[10px] font-mono text-[10px] text-gray-400"
            style={{
              backgroundImage:
                "repeating-linear-gradient(45deg,#eef0f3,#eef0f3 8px,#e6e8ec 8px,#e6e8ec 16px)",
            }}
          >
            {label}
          </div>
        ))}
      </div>

      <div className="rounded-xl border border-dashed border-border bg-card p-4">
        <div className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
          Dealer Acknowledgement
        </div>
        <div className="mt-2 h-8 border-b border-[#9ca3af]" />
        <div className="mt-1.5 text-[11px] text-muted-foreground">
          Signed by showroom manager on delivery
        </div>
      </div>
    </div>
  );
}
