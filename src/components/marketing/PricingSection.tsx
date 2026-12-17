import Link from "next/link";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/shared/Container";
import { Reveal } from "@/components/shared/Reveal";
import { cn } from "@/lib/utils/cn";

interface Plan {
  name: string;
  tagline: string;
  price: string;
  per: string;
  recommended: boolean;
  features: string[];
  cta: string;
  href: string;
}

const PLANS: Plan[] = [
  {
    name: "Used Car Inspection",
    tagline: "Before you buy any pre-owned car",
    price: "₹1,999",
    per: "/ 5 seater",
    recommended: true,
    features: [
      "5 seater car — ₹1,999",
      "7 seater car — ₹2,499",
      "200-point checklist",
      "Photographic evidence",
      "Instant PDF report",
    ],
    cta: "Book Used Car Inspection",
    href: "/book?service=used_car",
  },
  {
    name: "New Car PDI",
    tagline: "Before you take delivery of a new car",
    price: "₹2,499",
    per: "/ 5 seater",
    recommended: false,
    features: [
      "5 seater car — ₹2,499",
      "7 seater car — ₹2,999",
      "Pre-delivery checklist",
      "Photographic evidence",
      "Instant PDF report",
    ],
    cta: "Book New Car PDI",
    href: "/book?service=pdi",
  },
];

export function PricingSection() {
  return (
    <section id="pricing" className="bg-card py-20">
      <Container>
        <div className="mb-[52px] text-center">
          <div className="mb-2.5 text-sm font-semibold uppercase tracking-[0.06em] text-primary">
            Pricing
          </div>
          <h2 className="font-heading text-[clamp(28px,4vw,40px)] font-bold text-foreground">
            Simple, transparent pricing
          </h2>
        </div>

        <div className="mx-auto grid max-w-[700px] grid-cols-1 items-stretch gap-6 sm:grid-cols-2">
          {PLANS.map((plan, index) => (
            <Reveal key={plan.name} delay={index * 0.08} className="h-full">
              <div
                className={cn(
                  "relative flex h-full flex-col rounded-2xl p-8",
                  plan.recommended
                    ? "scale-[1.03] border-2 border-primary bg-charcoal text-white shadow-[0_20px_50px_rgba(17,24,39,0.25)]"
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
                  <span
                    className={cn(
                      "text-sm",
                      plan.recommended ? "text-white/60" : "text-muted-foreground"
                    )}
                  >
                    {plan.per}
                  </span>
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
                  <Link href={plan.href}>{plan.cta}</Link>
                </Button>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
