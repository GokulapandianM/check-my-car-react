import Link from "next/link";
import { BadgeCheck, Search, type LucideIcon } from "lucide-react";
import { Container } from "@/components/shared/Container";
import { Reveal } from "@/components/shared/Reveal";
import { cn } from "@/lib/utils/cn";

interface Service {
  slug: string;
  title: string;
  description: string;
  price: string;
  featured: boolean;
  Icon: LucideIcon;
}

const SERVICES: Service[] = [
  {
    slug: "used-car-inspection",
    title: "Used Car Inspection",
    description:
      "Full 200-point inspection before you buy any pre-owned car. Our most requested service.",
    price: "From ₹2,000",
    featured: true,
    Icon: Search,
  },
  {
    slug: "new-car-pdi",
    title: "New Car PDI",
    description:
      "Pre-delivery inspection to make sure your brand-new car is flawless off the lot.",
    price: "From ₹2,500",
    featured: false,
    Icon: BadgeCheck,
  },
];

export function ServicesGridSection() {
  return (
    <section id="services" className="py-20">
      <Container>
        <div className="mb-[52px] text-center">
          <div className="mb-2.5 text-sm font-semibold uppercase tracking-[0.06em] text-primary">
            Our Services
          </div>
          <h2 className="font-heading text-[clamp(28px,4vw,40px)] font-bold text-foreground">
            Inspections for every need
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {SERVICES.map((service, index) => (
            <Reveal key={service.slug} delay={index * 0.08}>
              <div
                className={cn(
                  "relative h-full rounded-2xl p-[30px] shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow",
                  service.featured
                    ? "border-2 border-primary bg-white"
                    : "border border-border bg-card"
                )}
              >
                {service.featured && (
                  <span className="absolute right-5 top-5 rounded-full bg-primary px-[11px] py-[5px] text-[11px] font-bold uppercase tracking-[0.04em] text-primary-foreground">
                    Most Popular
                  </span>
                )}
                <div className="mb-5 flex h-[54px] w-[54px] items-center justify-center rounded-[13px] bg-[rgba(232,51,58,0.10)] text-primary">
                  <service.Icon className="h-[26px] w-[26px]" />
                </div>
                <h3 className="mb-2 text-xl font-semibold text-foreground">
                  {service.title}
                </h3>
                <p className="mb-5 text-[14.5px] leading-relaxed text-muted-foreground">
                  {service.description}
                </p>
                <div className="flex items-center justify-between border-t border-border pt-[18px]">
                  <div className="text-[13px] text-muted-foreground">
                    Starting from
                    <div className="font-heading text-xl font-bold text-foreground">
                      {service.price}
                    </div>
                  </div>
                  <Link
                    href={`/services/${service.slug}`}
                    className="text-[14.5px] font-semibold text-primary hover:underline"
                  >
                    Learn more →
                  </Link>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
