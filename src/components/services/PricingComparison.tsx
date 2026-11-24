import Link from "next/link";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/shared/Container";
import { Reveal } from "@/components/shared/Reveal";
import { cn } from "@/lib/utils/cn";

export interface PricingPlan {
  name: string;
  tagline: string;
  price: string;
  per?: string;
  recommended?: boolean;
  features: string[];
  ctaText: string;
  ctaHref: string;
}

interface PricingComparisonProps {
  label: string;
  title: string;
  plans: PricingPlan[];
}

/**
 * 1-3 card pricing grid. Max-width and column count adapt to the number
 * of plans, so this fits a single centered tier (e.g. PDI's one-price
 * card), a 2-tier lineup, or a 3-tier one (homepage) without a cramped
 * or lopsided layout.
 */
export function PricingComparison({ label, title, plans }: PricingComparisonProps) {
  const maxWidth =
    plans.length === 1
      ? "max-w-[520px]"
      : plans.length <= 2
        ? "max-w-[760px]"
        : "max-w-[1000px]";
  const gridCols =
    plans.length === 1 ? "" : plans.length <= 2 ? "md:grid-cols-2" : "lg:grid-cols-3";

  return (
    <section id="pricing" className="bg-card py-20">
      <Container>
        <div className="mb-[52px] text-center">
          <div className="mb-2.5 text-sm font-semibold uppercase tracking-[0.06em] text-primary">
            {label}
          </div>
          <h2 className="font-heading text-[clamp(28px,4vw,40px)] font-bold text-foreground">
            {title}
          </h2>
        </div>

        <div
          className={cn(
            "mx-auto grid grid-cols-1 items-stretch gap-6",
            maxWidth,
            gridCols
          )}
        >
          {plans.map((plan, index) => (
            <Reveal key={plan.name} delay={index * 0.08} className="h-full">
              <div
                className={cn(
                  "relative flex h-full flex-col rounded-2xl p-8",
                  plan.recommended
                    ? "border-2 border-primary bg-charcoal text-white shadow-[0_20px_50px_rgba(17,24,39,0.25)]"
                    : "border border-border bg-white text-foreground shadow-sm"
                )}
              >
                {plan.recommended && (
                  <span className="absolute -top-[13px] left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-primary px-4 py-1.5 text-xs font-bold tracking-[0.03em] text-white">
                    RECOMMENDED
                  </span>
                )}
                <h3 className="mb-1.5 text-[19px] font-semibold">{plan.name}</h3>
                <p
                  className={cn(
                    "mb-[18px] text-[13.5px]",
                    plan.recommended ? "text-white/70" : "text-muted-foreground"
                  )}
                >
                  {plan.tagline}
                </p>
                <div className="mb-6 flex items-baseline gap-1">
                  <span className="font-heading text-[40px] font-bold">
                    {plan.price}
                  </span>
                  {plan.per && (
                    <span
                      className={cn(
                        "text-sm",
                        plan.recommended ? "text-white/60" : "text-muted-foreground"
                      )}
                    >
                      {plan.per}
                    </span>
                  )}
                </div>
                <div className="mb-7 flex flex-1 flex-col gap-3">
                  {plan.features.map((feature) => (
                    <div
                      key={feature}
                      className="flex items-start gap-2.5 text-[14.5px]"
                    >
                      <Check
                        className={cn(
                          "mt-0.5 h-4 w-4 shrink-0",
                          plan.recommended ? "text-red-400" : "text-primary"
                        )}
                        strokeWidth={3}
                      />
                      {feature}
                    </div>
                  ))}
                </div>
                <Button
                  asChild
                  size="lg"
                  className="h-auto rounded-[11px] py-3.5 text-[15px] transition-all hover:-translate-y-px"
                >
                  <Link href={plan.ctaHref}>{plan.ctaText}</Link>
                </Button>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
