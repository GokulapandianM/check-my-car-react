import Link from "next/link";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/shared/Container";
import { Reveal } from "@/components/shared/Reveal";
import { AnimatedScoreRing } from "@/components/services/AnimatedScoreRing";

const REPORT_ROWS = [
  { name: "Engine & Transmission", score: 92, color: "#15803d", bg: "#dcfce7" },
  { name: "Brakes & Suspension", score: 88, color: "#15803d", bg: "#dcfce7" },
  { name: "Body & Paint", score: 74, color: "#b45309", bg: "#fef3c7" },
  { name: "Electricals & AC", score: 95, color: "#15803d", bg: "#dcfce7" },
];

const FEATURES = [
  "Photographic evidence for every check",
  "Complete 200-point checklist",
  "Overall health score out of 100",
  "Clear Buy / Negotiate / Avoid verdict",
  "Shareable PDF report link",
];

export function SampleReportSection() {
  return (
    <section className="bg-charcoal py-20 text-white">
      <Container className="grid grid-cols-1 items-center gap-14 md:grid-cols-2">
        <Reveal>
          <div className="animate-floaty rounded-[18px] bg-white p-[26px] text-foreground shadow-[0_40px_80px_rgba(0,0,0,0.4)]">
            <div className="flex items-center justify-between border-b border-border pb-4">
              <div>
                <div className="text-xs text-muted-foreground">
                  Vehicle Health Report
                </div>
                <div className="font-heading text-lg font-bold text-foreground">
                  Honda City VX · 2019
                </div>
              </div>
              <span className="rounded-lg bg-[#dcfce7] px-3 py-1.5 text-xs font-bold text-[#15803d]">
                BUY ✓
              </span>
            </div>

            <div className="flex items-center justify-center gap-4 border-b border-border py-5">
              <AnimatedScoreRing score={78} size={110} label="Good" />
              <div className="text-sm">
                <div className="font-heading text-base font-semibold text-foreground">
                  Overall Health Score
                </div>
                <div className="mt-1 text-[#6b7280]">
                  Based on 150 inspection points
                </div>
              </div>
            </div>

            <div className="my-[18px] flex gap-2.5">
              {["exterior.jpg", "engine.jpg"].map((label) => (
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

            <div className="space-y-3">
              {REPORT_ROWS.map((row) => (
                <div key={row.name}>
                  <div className="flex items-center justify-between">
                    <span className="text-[13.5px] text-[#374151]">
                      {row.name}
                    </span>
                    <span
                      className="rounded-md px-2 py-0.5 text-xs font-semibold"
                      style={{ color: row.color, backgroundColor: row.bg }}
                    >
                      {row.score}/100
                    </span>
                  </div>
                  <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-[#eef0f3]">
                    <div
                      className="h-full rounded-full"
                      style={{ width: `${row.score}%`, backgroundColor: row.color }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.15}>
          <div>
            <div className="mb-3.5 text-sm font-semibold uppercase tracking-[0.06em] text-primary">
              Sample Report
            </div>
            <h2 className="mb-[22px] font-heading text-[clamp(26px,3.6vw,38px)] font-bold text-white">
              See exactly what you&apos;re paying for
            </h2>
            <div className="mb-8 flex flex-col gap-4">
              {FEATURES.map((feature) => (
                <div key={feature} className="flex items-center gap-3.5">
                  <span className="flex h-[26px] w-[26px] shrink-0 items-center justify-center rounded-full bg-primary">
                    <Check className="h-3.5 w-3.5 text-white" strokeWidth={3} />
                  </span>
                  <span className="text-base text-gray-200">{feature}</span>
                </div>
              ))}
            </div>
            <Button
              asChild
              size="lg"
              className="h-auto rounded-xl bg-white px-[26px] py-[15px] text-base text-charcoal hover:-translate-y-px hover:bg-white/90"
            >
              <Link href="#">View Sample Report →</Link>
            </Button>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
