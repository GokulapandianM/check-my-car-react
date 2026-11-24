import type { LucideIcon } from "lucide-react";
import { Container } from "@/components/shared/Container";
import { Reveal } from "@/components/shared/Reveal";
import { cn } from "@/lib/utils/cn";

export interface TimelineStep {
  Icon: LucideIcon;
  title: string;
  desc: string;
}

interface ProcessTimelineProps {
  label: string;
  title: string;
  steps: TimelineStep[];
}

/**
 * Numbered-circle process timeline with a dotted connector on desktop,
 * stacked vertically on mobile. Column count adapts to the number of
 * steps so this works for a 3-step or 5-step process alike.
 */
export function ProcessTimeline({ label, title, steps }: ProcessTimelineProps) {
  const gridColsClass =
    steps.length >= 5
      ? "md:grid-cols-3 lg:grid-cols-5"
      : steps.length === 4
        ? "md:grid-cols-2 lg:grid-cols-4"
        : "md:grid-cols-3";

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

        <div className={cn("relative grid grid-cols-1 gap-9", gridColsClass)}>
          <div className="pointer-events-none absolute left-[10%] right-[10%] top-[30px] hidden h-0.5 [background-image:repeating-linear-gradient(90deg,#E5E7EB_0,#E5E7EB_8px,transparent_8px,transparent_16px)] md:block" />

          {steps.map((step, index) => (
            <Reveal key={step.title} delay={index * 0.1}>
              <div className="relative bg-card text-center">
                <div className="relative mx-auto mb-[18px] flex h-[60px] w-[60px] items-center justify-center rounded-full bg-primary text-white shadow-[0_8px_22px_rgba(232,51,58,0.30)]">
                  <step.Icon className="h-6 w-6" />
                  <span className="absolute -right-1.5 -top-1.5 flex h-6 w-6 items-center justify-center rounded-full border-2 border-card bg-charcoal text-xs font-bold text-white">
                    {index + 1}
                  </span>
                </div>
                <h3 className="mb-1.5 text-[17px] font-semibold text-foreground">
                  {step.title}
                </h3>
                <p className="mx-auto max-w-[20ch] text-[13.5px] text-muted-foreground">
                  {step.desc}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
