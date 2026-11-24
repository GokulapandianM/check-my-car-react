import { Calendar, Car, FileCheck } from "lucide-react";
import { Container } from "@/components/shared/Container";
import { Reveal } from "@/components/shared/Reveal";

const STEPS = [
  {
    n: 1,
    Icon: Calendar,
    title: "Book Online",
    desc: "Pick your car, service and city in under a minute.",
  },
  {
    n: 2,
    Icon: Car,
    title: "Inspector Visits",
    desc: "A certified expert arrives at the car's location.",
  },
  {
    n: 3,
    Icon: FileCheck,
    title: "Get Your Report",
    desc: "Receive a detailed PDF health report instantly.",
  },
];

export function HowItWorksSection() {
  return (
    <section id="how" className="bg-card py-20">
      <Container>
        <div className="mb-[52px] text-center">
          <div className="mb-2.5 text-sm font-semibold uppercase tracking-[0.06em] text-primary">
            How It Works
          </div>
          <h2 className="font-heading text-[clamp(28px,4vw,40px)] font-bold text-foreground">
            Inspection in 3 Simple Steps
          </h2>
        </div>

        <div className="relative grid grid-cols-1 gap-9 md:grid-cols-3">
          <div className="pointer-events-none absolute left-[16%] right-[16%] top-[34px] hidden h-0.5 [background-image:repeating-linear-gradient(90deg,#E5E7EB_0,#E5E7EB_8px,transparent_8px,transparent_16px)] md:block" />

          {STEPS.map((step, index) => (
            <Reveal key={step.n} delay={index * 0.12}>
              <div className="relative bg-card text-center">
                <div className="relative mx-auto mb-5 flex h-[68px] w-[68px] items-center justify-center rounded-full bg-primary text-white shadow-[0_8px_22px_rgba(232,51,58,0.30)]">
                  <step.Icon className="h-7 w-7" />
                  <span className="absolute -right-1.5 -top-1.5 flex h-[26px] w-[26px] items-center justify-center rounded-full border-2 border-card bg-charcoal text-[13px] font-bold text-white">
                    {step.n}
                  </span>
                </div>
                <h3 className="mb-2 text-xl font-semibold text-foreground">
                  {step.title}
                </h3>
                <p className="mx-auto max-w-[24ch] text-[14.5px] text-muted-foreground">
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
