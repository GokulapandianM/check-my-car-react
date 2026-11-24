import { BadgeCheck, Clock, FileCheck, ListChecks } from "lucide-react";
import { Container } from "@/components/shared/Container";
import { Reveal } from "@/components/shared/Reveal";

const TRUST_ITEMS = [
  { Icon: ListChecks, stat: "200+", label: "Point Checklist" },
  { Icon: Clock, stat: "75 Min", label: "Avg Inspection" },
  { Icon: BadgeCheck, stat: "Certified", label: "Expert Inspectors" },
  { Icon: FileCheck, stat: "Instant", label: "PDF Report" },
];

export function TrustIndicatorsBar() {
  return (
    <section className="bg-white py-14">
      <Container>
        <div className="grid grid-cols-2 gap-5 md:grid-cols-4">
          {TRUST_ITEMS.map((item, index) => (
            <Reveal key={item.label} delay={index * 0.08}>
              <div className="flex items-center gap-4">
                <div className="flex h-[52px] w-[52px] shrink-0 items-center justify-center rounded-xl bg-[rgba(232,51,58,0.10)] text-primary">
                  <item.Icon className="h-6 w-6" />
                </div>
                <div>
                  <div className="font-heading text-[22px] font-bold text-foreground">
                    {item.stat}
                  </div>
                  <div className="text-[13.5px] text-muted-foreground">
                    {item.label}
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
