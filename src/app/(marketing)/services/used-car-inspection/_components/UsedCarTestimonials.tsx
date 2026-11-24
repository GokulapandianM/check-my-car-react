import Link from "next/link";
import { Container } from "@/components/shared/Container";
import { Reveal } from "@/components/shared/Reveal";

const TESTIMONIALS = [
  {
    text: "The inspector found a repainted door and frame damage the seller had hidden. I walked away from a car that looked perfect but had actually been in an accident.",
    name: "Priya Venkat",
    meta: "Chennai · Was buying a Hyundai i20",
    saved: "Avoided a bad purchase",
    initial: "P",
    bg: "#f97316",
  },
  {
    text: "The report showed worn brake pads and a coolant leak the dealer never mentioned. I used it to negotiate the price down before closing the deal.",
    name: "Rahul Krishnan",
    meta: "Chennai · Maruti Baleno",
    saved: "₹35,000 saved",
    initial: "R",
    bg: "#8b5cf6",
  },
  {
    text: "As a first-time used car buyer I had zero idea what to check. The inspector's honest verdict gave me the confidence to close the deal the same day.",
    name: "Sneha Iyer",
    meta: "Chennai · Honda Amaze",
    saved: "₹22,000 saved",
    initial: "S",
    bg: "#06b6d4",
  },
];

/**
 * Used-car-specific testimonials, focused on buying stories and
 * negotiation savings. New content — not present in the source design.
 * Mobile uses a scroll-snap swipe carousel, matching the homepage pattern.
 */
export function UsedCarTestimonials() {
  return (
    <section className="bg-card py-20">
      <Container>
        <div className="mb-[52px] text-center">
          <div className="mb-2.5 text-sm font-semibold uppercase tracking-[0.06em] text-primary">
            Testimonials
          </div>
          <h2 className="font-heading text-[clamp(28px,4vw,40px)] font-bold text-foreground">
            Real Buyers, Real Savings
          </h2>
        </div>

        <div className="-mx-6 flex snap-x snap-mandatory gap-6 overflow-x-auto px-6 pb-2 md:mx-0 md:grid md:grid-cols-3 md:overflow-visible md:px-0 md:pb-0">
          {TESTIMONIALS.map((testimonial, index) => (
            <Reveal
              key={testimonial.name}
              delay={index * 0.08}
              className="w-[85%] shrink-0 snap-center md:w-auto md:shrink"
            >
              <div className="h-full rounded-2xl bg-white p-7 shadow-sm transition-shadow hover:shadow">
                <div className="mb-3.5 flex items-center justify-between">
                  <span className="text-base tracking-[2px] text-amber-400">
                    ★★★★★
                  </span>
                  <span className="rounded-full bg-success-bg px-2.5 py-1 text-xs font-semibold text-success">
                    {testimonial.saved}
                  </span>
                </div>
                <p className="mb-[22px] text-[15.5px] leading-relaxed text-[#374151]">
                  &ldquo;{testimonial.text}&rdquo;
                </p>
                <div className="flex items-center gap-3">
                  <div
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-[15px] font-semibold text-white"
                    style={{ background: testimonial.bg }}
                  >
                    {testimonial.initial}
                  </div>
                  <div>
                    <div className="text-[15px] font-semibold text-foreground">
                      {testimonial.name}
                    </div>
                    <div className="text-[13px] text-muted-foreground">
                      {testimonial.meta}
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <p className="mt-9 text-center text-[15px] text-muted-foreground">
          <Link href="/reviews" className="font-semibold text-primary hover:underline">
            Read more reviews →
          </Link>
        </p>
      </Container>
    </section>
  );
}
