import type { ReactNode } from "react";
import { Container } from "@/components/shared/Container";

interface WhenToBookSectionProps {
  label: string;
  title: string;
  mainScenario?: string;
  children: ReactNode;
}

/**
 * Section shell (label + heading + optional intro line) around a
 * decision-outcome grid, typically `BeforeAfterScenarios`. Kept separate
 * from the scenario grid itself so either can be reused independently.
 */
export function WhenToBookSection({
  label,
  title,
  mainScenario,
  children,
}: WhenToBookSectionProps) {
  return (
    <section className="py-20">
      <Container>
        <div className="mb-[52px] text-center">
          <div className="mb-2.5 text-sm font-semibold uppercase tracking-[0.06em] text-primary">
            {label}
          </div>
          <h2 className="font-heading text-[clamp(28px,4vw,40px)] font-bold text-foreground">
            {title}
          </h2>
          {mainScenario && (
            <p className="mx-auto mt-3 max-w-[52ch] text-muted-foreground">
              {mainScenario}
            </p>
          )}
        </div>

        {children}
      </Container>
    </section>
  );
}
