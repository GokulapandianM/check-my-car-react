import type { Metadata } from "next";
import Link from "next/link";
import {
  Eye,
  FileText,
  MapPin,
  ShieldCheck,
  Tag,
  Search,
  BadgeCheck,
  type LucideIcon,
} from "lucide-react";
import { Container } from "@/components/shared/Container";
import { Reveal } from "@/components/shared/Reveal";
import { RedCTABanner } from "@/components/services/RedCTABanner";

const TITLE = "About Check My Car — Independent Car Inspection in Chennai";
const DESCRIPTION =
  "Check My Car is an independent vehicle inspection service for buyers in Chennai — certified inspectors, no sales bias, a detailed report before you decide.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/about" },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "/about",
    type: "website",
    siteName: "Check My Car",
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
  },
};

interface ValueProp {
  Icon: LucideIcon;
  title: string;
  description: string;
}

const VALUES: ValueProp[] = [
  {
    Icon: Eye,
    title: "Independent, Always",
    description:
      "We're not paid by dealers or sellers. Our inspectors report exactly what they find, with nothing to gain either way.",
  },
  {
    Icon: ShieldCheck,
    title: "Certified Inspectors",
    description:
      "Every inspection is carried out by a trained, background-verified inspector — not an algorithm or a checklist app.",
  },
  {
    Icon: Tag,
    title: "Transparent Pricing",
    description:
      "One price, shown upfront, before you book. No add-on surprises once the inspector is at the car.",
  },
  {
    Icon: FileText,
    title: "A Report You Can Act On",
    description:
      "Photographic evidence and a clear verdict, delivered as a PDF you can show a seller, a dealer, or just keep for yourself.",
  },
];

interface ServiceLink {
  Icon: LucideIcon;
  title: string;
  description: string;
  href: string;
}

const SERVICES: ServiceLink[] = [
  {
    Icon: Search,
    title: "Used Car Inspection",
    description: "A full physical check before you buy any pre-owned car.",
    href: "/services/used-car-inspection",
  },
  {
    Icon: BadgeCheck,
    title: "New Car PDI",
    description: "A pre-delivery inspection before you accept a new car from the showroom.",
    href: "/services/new-car-pdi",
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="bg-charcoal py-20 text-center text-white">
        <Container>
          <Reveal>
            <div className="mb-2.5 text-sm font-semibold uppercase tracking-[0.06em] text-primary">
              About Us
            </div>
            <h1 className="mx-auto max-w-[18ch] text-balance font-heading text-[clamp(30px,5vw,46px)] font-bold leading-[1.15]">
              An independent second opinion before you buy a car
            </h1>
            <p className="mx-auto mt-5 max-w-[56ch] text-[clamp(15px,2vw,18px)] leading-relaxed text-gray-300">
              Buying a car — new or used — means trusting a seller who has
              every incentive to show you the best side of it. Check My Car
              sends a certified inspector to look at the car for you, and
              hands you a report with no stake in whether you buy it.
            </p>
          </Reveal>
        </Container>
      </section>

      <section className="py-20">
        <Container className="max-w-[760px] text-center">
          <Reveal>
            <h2 className="mb-5 font-heading text-[clamp(24px,3.5vw,32px)] font-bold text-foreground">
              Why we exist
            </h2>
            <p className="text-[15.5px] leading-relaxed text-muted-foreground">
              Most car buyers in India have no way to independently verify a
              car&apos;s real condition before handing over their money —
              they&apos;re relying on a seller&apos;s word, a dealer&apos;s
              own staff, or their own untrained eye. We built Check My Car to
              put a trained, independent inspector between you and that
              decision: someone whose only job is to tell you exactly
              what&apos;s wrong with the car, backed by photos, before you
              commit.
            </p>
          </Reveal>
        </Container>
      </section>

      <section className="bg-card py-20">
        <Container>
          <div className="mb-[52px] text-center">
            <h2 className="font-heading text-[clamp(28px,4vw,40px)] font-bold text-foreground">
              What we do
            </h2>
          </div>
          <div className="mx-auto grid max-w-[760px] grid-cols-1 gap-6 sm:grid-cols-2">
            {SERVICES.map((service, index) => (
              <Reveal key={service.title} delay={index * 0.08}>
                <Link
                  href={service.href}
                  className="group block h-full rounded-2xl border border-border bg-white p-7 shadow-sm transition-all hover:-translate-y-1 hover:border-primary hover:shadow"
                >
                  <div className="mb-4 flex h-[50px] w-[50px] items-center justify-center rounded-[13px] bg-[rgba(232,51,58,0.10)] text-primary">
                    <service.Icon className="h-[22px] w-[22px]" />
                  </div>
                  <h3 className="mb-1.5 text-lg font-semibold text-foreground">
                    {service.title}
                  </h3>
                  <p className="text-[14.5px] leading-relaxed text-muted-foreground">
                    {service.description}
                  </p>
                  <span className="mt-4 inline-block text-[14.5px] font-semibold text-primary group-hover:underline">
                    Learn more →
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-20">
        <Container>
          <div className="mb-[52px] text-center">
            <h2 className="font-heading text-[clamp(28px,4vw,40px)] font-bold text-foreground">
              What we stand for
            </h2>
          </div>
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {VALUES.map((item, index) => (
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

      <section className="bg-card py-20">
        <Container className="max-w-[640px] text-center">
          <Reveal>
            <div className="mx-auto mb-5 flex h-[54px] w-[54px] items-center justify-center rounded-full bg-[rgba(232,51,58,0.10)] text-primary">
              <MapPin className="h-6 w-6" />
            </div>
            <h2 className="mb-3 font-heading text-[clamp(24px,3.5vw,32px)] font-bold text-foreground">
              Currently serving Chennai
            </h2>
            <p className="text-[15.5px] leading-relaxed text-muted-foreground">
              We&apos;re starting with Chennai so every inspection meets the same
              bar before we take on another city.
            </p>
          </Reveal>
        </Container>
      </section>

      <RedCTABanner
        heading="Ready to see a car's real condition?"
        subtext="Book a certified inspector and get your report before you decide."
        ctaText="Book an Inspection →"
        ctaHref="/book"
      />
    </>
  );
}
