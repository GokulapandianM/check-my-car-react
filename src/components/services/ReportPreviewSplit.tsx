import Link from "next/link";
import { Check } from "lucide-react";
import type { ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/shared/Container";
import { Reveal } from "@/components/shared/Reveal";

interface ReportPreviewSplitProps {
  heading: string;
  mockup: ReactNode;
  features: string[];
  ctaText: string;
  ctaHref: string;
}

/**
 * Dark split section: a page-specific report mockup on one side, a
 * feature checklist + CTA on the other. Each service's report mockup
 * looks different, so it's passed in as a slot rather than hardcoded.
 */
export function ReportPreviewSplit({
  heading,
  mockup,
  features,
  ctaText,
  ctaHref,
}: ReportPreviewSplitProps) {
  return (
    <section id="report" className="bg-charcoal py-20 text-white">
      <Container className="grid grid-cols-1 items-center gap-14 lg:grid-cols-2">
        <Reveal>{mockup}</Reveal>

        <Reveal delay={0.15}>
          <div>
            <h2 className="mb-[26px] font-heading text-[clamp(26px,3.6vw,38px)] font-bold">
              {heading}
            </h2>
            <div className="mb-8 flex flex-col gap-4">
              {features.map((feature) => (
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
              <Link href={ctaHref}>{ctaText}</Link>
            </Button>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
