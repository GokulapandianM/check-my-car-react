import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import { Container } from "@/components/shared/Container";
import { Reveal } from "@/components/shared/Reveal";
import { cn } from "@/lib/utils/cn";

export interface Inspector {
  name: string;
  exp: string;
  cert: string;
  rating: string;
  jobs: string;
  initial: string;
  bg: string;
  href?: string;
}

export interface TrustBadge {
  name: string;
  Icon: LucideIcon;
}

interface InspectorTrustSectionProps {
  label: string;
  title: string;
  inspectors: Inspector[];
  trustBadges: TrustBadge[];
}

/** Inspector profile cards plus a trust-badge row underneath. */
export function InspectorTrustSection({
  label,
  title,
  inspectors,
  trustBadges,
}: InspectorTrustSectionProps) {
  // 3-item grids skip the intermediate 2-column step (it would orphan the
  // 3rd card alone in its own row); 2 or 4+ items are fine with it.
  const gridCols =
    inspectors.length >= 4
      ? "sm:grid-cols-2 lg:grid-cols-4"
      : inspectors.length === 3
        ? "lg:grid-cols-3"
        : "sm:grid-cols-2";

  return (
    <section className="bg-card py-20">
      <Container>
        <div className="mb-[52px] text-center">
          <div className="mb-2.5 text-sm font-semibold uppercase tracking-[0.06em] text-primary">
            {label}
          </div>
          <h2 className="font-heading text-[clamp(28px,4vw,40px)] font-bold text-foreground">
            {title}
          </h2>
        </div>

        <div className={cn("mb-11 grid grid-cols-1 gap-6", gridCols)}>
          {inspectors.map((inspector, index) => {
            const card = (
              <div className="h-full rounded-2xl border border-border bg-white p-7 text-center shadow-sm">
                <div
                  className="mx-auto mb-4 flex h-[84px] w-[84px] items-center justify-center rounded-full font-heading text-3xl font-bold text-white"
                  style={{ background: inspector.bg }}
                >
                  {inspector.initial}
                </div>
                <h3 className="text-lg font-semibold text-foreground">
                  {inspector.name}
                </h3>
                <div className="my-2.5 text-[13.5px] text-muted-foreground">
                  {inspector.exp} · {inspector.cert}
                </div>
                <div className="mb-2 text-sm tracking-[1px] text-amber-400">
                  ★★★★★{" "}
                  <span className="text-xs text-muted-foreground">
                    {inspector.rating}
                  </span>
                </div>
                <div className="text-[13px] text-muted-foreground">
                  {inspector.jobs} inspections completed
                </div>
              </div>
            );

            return (
              <Reveal key={inspector.name} delay={index * 0.08}>
                {inspector.href ? <Link href={inspector.href}>{card}</Link> : card}
              </Reveal>
            );
          })}
        </div>

        <div className="flex flex-wrap justify-center gap-3.5">
          {trustBadges.map((badge) => (
            <span
              key={badge.name}
              className="inline-flex items-center gap-2 rounded-full border border-border bg-white px-5 py-[11px] text-sm font-semibold shadow-sm"
            >
              <badge.Icon className="h-4 w-4 text-success" />
              {badge.name}
            </span>
          ))}
        </div>
      </Container>
    </section>
  );
}
