import type { Metadata } from "next";
import { Phone, MapPin, Clock } from "lucide-react";
import { Container } from "@/components/shared/Container";
import { Reveal } from "@/components/shared/Reveal";
import { RedCTABanner } from "@/components/services/RedCTABanner";
import { InstagramIcon } from "@/components/shared/icons";
import { INSTAGRAM_HANDLE, INSTAGRAM_URL } from "@/lib/seo/site";

const TITLE = "Contact Check My Car — Book a Car Inspection in Chennai";
const DESCRIPTION =
  "Get in touch with Check My Car — call us to book an inspection or ask a question about a booking in Chennai.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/contact" },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "/contact",
    type: "website",
    siteName: "Check My Car",
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
  },
};

const PHONE_DISPLAY = "+91 97901 63505";
const PHONE_HREF = "tel:+919790163505";

const CONTACT_CARDS = [
  {
    Icon: Phone,
    title: "Call Us",
    description: "Fastest way to reach us — for bookings, rescheduling, or any question.",
    content: (
      <a href={PHONE_HREF} className="text-lg font-semibold text-primary hover:underline">
        {PHONE_DISPLAY}
      </a>
    ),
  },
  {
    Icon: InstagramIcon,
    title: "Follow Us",
    description: "Inspection tips, real findings and updates from our team on Instagram.",
    content: (
      <a
        href={INSTAGRAM_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="text-lg font-semibold text-primary hover:underline"
      >
        @{INSTAGRAM_HANDLE}
      </a>
    ),
  },
  {
    Icon: MapPin,
    title: "Where We Operate",
    description: "Our inspectors currently cover Chennai, visiting the car's own location.",
    content: <span className="text-lg font-semibold text-foreground">Chennai, India</span>,
  },
  {
    Icon: Clock,
    title: "Response Time",
    description: "Most inspection slots are available within 24 hours of booking — call us for urgent, same-day requests.",
    content: <span className="text-lg font-semibold text-foreground">Within 24 hours</span>,
  },
];

export default function ContactPage() {
  return (
    <>
      <section className="bg-charcoal py-20 text-center text-white">
        <Container>
          <Reveal>
            <div className="mb-2.5 text-sm font-semibold uppercase tracking-[0.06em] text-primary">
              Contact Us
            </div>
            <h1 className="mx-auto max-w-[18ch] text-balance font-heading text-[clamp(30px,5vw,46px)] font-bold leading-[1.15]">
              Have a question? Call us.
            </h1>
            <p className="mx-auto mt-5 max-w-[48ch] text-[clamp(15px,2vw,18px)] leading-relaxed text-gray-300">
              Whether you want to book an inspection or just ask something
              about one, the quickest way to reach us is by phone.
            </p>
            <a
              href={PHONE_HREF}
              className="mt-8 inline-flex items-center gap-2.5 rounded-xl bg-primary px-6 py-4 text-lg font-bold text-white shadow-[0_8px_22px_rgba(232,51,58,0.32)] transition-all hover:-translate-y-px"
            >
              <Phone className="h-5 w-5" />
              {PHONE_DISPLAY}
            </a>
          </Reveal>
        </Container>
      </section>

      <section className="py-20">
        <Container>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {CONTACT_CARDS.map((card, index) => (
              <Reveal key={card.title} delay={index * 0.08}>
                <div className="h-full rounded-2xl border border-border bg-card p-7 text-center">
                  <div className="mx-auto mb-4 flex h-[50px] w-[50px] items-center justify-center rounded-[13px] bg-[rgba(232,51,58,0.10)] text-primary">
                    <card.Icon className="h-[22px] w-[22px]" />
                  </div>
                  <h3 className="mb-1.5 text-lg font-semibold text-foreground">
                    {card.title}
                  </h3>
                  <p className="mb-4 text-[14px] leading-relaxed text-muted-foreground">
                    {card.description}
                  </p>
                  {card.content}
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <RedCTABanner
        heading="Or skip straight to booking"
        subtext="If you already know what you need, book your inspection online in a few minutes."
        ctaText="Book an Inspection →"
        ctaHref="/book"
      />
    </>
  );
}
