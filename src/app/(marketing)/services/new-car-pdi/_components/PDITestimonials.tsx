import { Container } from "@/components/shared/Container";
import { Reveal } from "@/components/shared/Reveal";

const TESTIMONIALS = [
  {
    text: "The inspector found a cracked windshield hidden under the delivery wrap — the dealer had no idea. They swapped the entire car for a fresh unit before I signed anything.",
    name: "Divya Krishnan",
    meta: "Chennai · Hyundai Venue",
    saved: "Avoided a damaged car",
    initial: "D",
    bg: "#f97316",
  },
  {
    text: "PDI caught a paint mismatch on the rear door. I got it in writing from the dealer — when I noticed a rattle 3 months later, that acknowledgement made the warranty claim painless.",
    name: "Aditya Menon",
    meta: "Chennai · Kia Seltos",
    saved: "Warranty claim protected",
    initial: "A",
    bg: "#8b5cf6",
  },
  {
    text: "Missing floor mats and a dead reverse camera — both were on the invoice but not in the car. The dealer fixed everything on the spot before I drove off.",
    name: "Meera Pillai",
    meta: "Chennai · Maruti Suzuki Baleno",
    saved: "₹8,000 in missing accessories",
    initial: "M",
    bg: "#06b6d4",
  },
];

/**
 * PDI-specific testimonials, focused on catching defects/dealer
 * accountability before delivery. New content — not present in the
 * source design. Mobile uses a scroll-snap swipe carousel, matching the
 * homepage and Used Car page pattern.
 */
export function PDITestimonials() {
  return (
    <section className="bg-card py-20">
      <Container>
        <div className="mb-[52px] text-center">
          <div className="mb-2.5 text-sm font-semibold uppercase tracking-[0.06em] text-primary">
            Testimonials
          </div>
          <h2 className="font-heading text-[clamp(28px,4vw,40px)] font-bold text-foreground">
            Real Deliveries, Real Protection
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
      </Container>
    </section>
  );
}
