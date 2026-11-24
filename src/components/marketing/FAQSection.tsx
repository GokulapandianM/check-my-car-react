"use client";

import * as AccordionPrimitive from "@radix-ui/react-accordion";
import { Plus } from "lucide-react";
import { Container } from "@/components/shared/Container";

const FAQS = [
  {
    q: "Where does the inspection happen?",
    a: "Our certified inspector travels to the car's location — at the seller's home, a dealership, or any place within our serviceable city zones — at no extra charge.",
  },
  {
    q: "How long does an inspection take?",
    a: "A standard inspection takes about 75 minutes on average. Comprehensive inspections may take up to 2 hours depending on the vehicle.",
  },
  {
    q: "What if I'm not present during the inspection?",
    a: "You don't need to be present. Our inspector coordinates directly with the seller and shares the report with you digitally as soon as it's ready.",
  },
  {
    q: "Do you inspect bikes and two-wheelers?",
    a: "Right now we specialize in four-wheeler inspections. Two-wheeler support is on our roadmap — join the waitlist to be notified when it launches.",
  },
  {
    q: "Can I cancel or reschedule my booking?",
    a: "You can cancel or reschedule free of charge up to 4 hours before the scheduled inspection slot, directly from your dashboard.",
  },
  {
    q: "What payment methods do you accept?",
    a: "We accept UPI, all major credit and debit cards, and net banking through our secure checkout.",
  },
  {
    q: "How long is the inspection report valid?",
    a: "Your report reflects the car's condition on the day of inspection. We recommend booking within a few days of your planned purchase for the most accurate picture.",
  },
  {
    q: "How far in advance should I book?",
    a: "Most slots are available within 24 hours. For urgent same-day inspections, contact us directly — we'll do our best based on inspector availability.",
  },
];

export function FAQSection() {
  return (
    <section className="py-20">
      <Container>
        <div className="mb-[52px] text-center">
          <h2 className="font-heading text-[clamp(28px,4vw,40px)] font-bold text-foreground">
            Frequently asked questions
          </h2>
        </div>

        <AccordionPrimitive.Root
          type="single"
          collapsible
          className="grid grid-cols-1 items-start gap-4 md:grid-cols-2"
        >
          {FAQS.map((faq) => (
            <AccordionPrimitive.Item
              key={faq.q}
              value={faq.q}
              className="overflow-hidden rounded-xl border border-border bg-card"
            >
              <AccordionPrimitive.Header>
                <AccordionPrimitive.Trigger className="group flex w-full items-center justify-between gap-4 px-[22px] py-5 text-left text-base font-semibold text-foreground">
                  {faq.q}
                  <Plus className="h-5 w-5 shrink-0 text-primary transition-transform duration-200 group-data-[state=open]:rotate-45" />
                </AccordionPrimitive.Trigger>
              </AccordionPrimitive.Header>
              <AccordionPrimitive.Content className="overflow-hidden text-sm data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down">
                <p className="px-[22px] pb-5 text-[15px] leading-relaxed text-muted-foreground">
                  {faq.a}
                </p>
              </AccordionPrimitive.Content>
            </AccordionPrimitive.Item>
          ))}
        </AccordionPrimitive.Root>
      </Container>
    </section>
  );
}
