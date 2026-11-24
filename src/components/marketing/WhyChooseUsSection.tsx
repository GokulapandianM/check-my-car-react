import { FileText, RotateCcw, ShieldCheck, Tag, type LucideIcon } from "lucide-react";
import { Container } from "@/components/shared/Container";
import { Reveal } from "@/components/shared/Reveal";

interface ValueProp {
  Icon: LucideIcon;
  title: string;
  description: string;
}

const VALUE_PROPS: ValueProp[] = [
  {
    Icon: ShieldCheck,
    title: "Certified Inspectors",
    description:
      "Every inspector is professionally trained and background verified.",
  },
  {
    Icon: Tag,
    title: "Transparent Pricing",
    description:
      "No hidden fees. Know exactly what you're paying for upfront.",
  },
  {
    Icon: FileText,
    title: "Instant PDF Reports",
    description:
      "Get a detailed, shareable report the moment your inspection is done.",
  },
  {
    Icon: RotateCcw,
    title: "Money-Back Guarantee",
    description:
      "Not satisfied with your inspection? Get a full refund, no questions asked.",
  },
];

export function WhyChooseUsSection() {
  return (
    <section className="bg-card py-20">
      <Container>
        <div className="mb-[52px] text-center">
          <h2 className="font-heading text-[clamp(28px,4vw,40px)] font-bold text-foreground">
            Why Choose Check My Car
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {VALUE_PROPS.map((item, index) => (
            <Reveal key={item.title} delay={index * 0.08}>
              <div className="text-center">
                <div className="mx-auto mb-4 flex h-[54px] w-[54px] items-center justify-center rounded-[13px] bg-[rgba(232,51,58,0.10)] text-primary">
                  <item.Icon className="h-6 w-6" />
                </div>
                <h3 className="mb-1.5 text-lg font-semibold text-foreground">
                  {item.title}
                </h3>
                <p className="mx-auto max-w-[26ch] text-sm text-muted-foreground">
                  {item.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
