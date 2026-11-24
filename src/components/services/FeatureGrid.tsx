import type { LucideIcon } from "lucide-react";
import { Container } from "@/components/shared/Container";
import { Reveal } from "@/components/shared/Reveal";

export interface FeatureGridItem {
  Icon: LucideIcon;
  points: number;
  title: string;
  bullets: string[];
}

interface FeatureGridProps {
  label: string;
  title: string;
  items: FeatureGridItem[];
}

/** 3/2/1-column grid of point-count feature cards, shared across service pages. */
export function FeatureGrid({ label, title, items }: FeatureGridProps) {
  return (
    <section id="checks" className="py-20">
      <Container>
        <div className="mb-[52px] text-center">
          <div className="mb-2.5 text-sm font-semibold uppercase tracking-[0.06em] text-primary">
            {label}
          </div>
          <h2 className="font-heading text-[clamp(28px,4vw,40px)] font-bold text-foreground">
            {title}
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {items.map((item, index) => (
            <Reveal key={item.title} delay={index * 0.06}>
              <div className="h-full rounded-2xl border border-border bg-card p-7 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow">
                <div className="mb-[18px] flex items-center justify-between">
                  <div className="flex h-[52px] w-[52px] items-center justify-center rounded-[13px] bg-[rgba(232,51,58,0.10)] text-primary">
                    <item.Icon className="h-6 w-6" />
                  </div>
                  <span className="rounded-full border border-border bg-white px-[11px] py-[5px] text-xs font-bold text-muted-foreground">
                    {item.points} points
                  </span>
                </div>
                <h3 className="mb-3.5 text-[19px] font-semibold text-foreground">
                  {item.title}
                </h3>
                <div className="flex flex-col gap-2.5">
                  {item.bullets.map((bullet) => (
                    <div
                      key={bullet}
                      className="flex items-center gap-2.5 text-sm text-[#374151]"
                    >
                      <span className="h-[5px] w-[5px] shrink-0 rounded-full bg-primary" />
                      {bullet}
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
