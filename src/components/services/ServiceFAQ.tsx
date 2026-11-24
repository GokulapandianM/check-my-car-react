"use client";

import Link from "next/link";
import * as AccordionPrimitive from "@radix-ui/react-accordion";
import { Plus } from "lucide-react";
import { Container } from "@/components/shared/Container";

export interface FAQItem {
  q: string;
  a: string;
}

interface ServiceFAQProps {
  title: string;
  faqs: FAQItem[];
  contactHref?: string;
}

/**
 * Same raw-Radix-primitives + custom plus-rotates-to-cross trigger
 * pattern as the homepage FAQ, parameterized so every service page can
 * reuse it with its own questions.
 */
export function ServiceFAQ({ title, faqs, contactHref }: ServiceFAQProps) {
  return (
    <section className="py-20">
      <Container>
        <div className="mb-[52px] text-center">
          <h2 className="font-heading text-[clamp(28px,4vw,40px)] font-bold text-foreground">
            {title}
          </h2>
        </div>

        <AccordionPrimitive.Root
          type="single"
          collapsible
          className="mx-auto grid max-w-[760px] grid-cols-1 items-start gap-4 md:grid-cols-2"
        >
          {faqs.map((faq) => (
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

        {contactHref && (
          <p className="mt-9 text-center text-[15px] text-muted-foreground">
            More questions?{" "}
            <Link
              href={contactHref}
              className="font-semibold text-primary hover:underline"
            >
              Contact us →
            </Link>
          </p>
        )}
      </Container>
    </section>
  );
}
