import { Container } from "@/components/shared/Container";
import { Reveal } from "@/components/shared/Reveal";

const TESTIMONIALS = [
  {
    text: "Saved me from buying a car with a hidden accident history. The report caught frame damage the seller never mentioned.",
    name: "Rohan Mehta",
    meta: "Chennai · Hyundai Creta",
    initial: "R",
    bg: "#f97316",
  },
  {
    text: "Inspector was punctual and thorough. The PDF report helped me negotiate ₹40,000 off the asking price.",
    name: "Ananya Sharma",
    meta: "Chennai · Maruti Swift",
    initial: "A",
    bg: "#8b5cf6",
  },
  {
    text: "As a first-time buyer I had no clue what to check. Check My Car gave me total peace of mind. Worth every rupee.",
    name: "Siddharth Rao",
    meta: "Chennai · Honda City",
    initial: "S",
    bg: "#06b6d4",
  },
];

export function TestimonialsSection() {
  return (
    <section className="py-20">
      <Container>
        <div className="mb-[52px] text-center">
          <div className="mb-2.5 text-sm font-semibold uppercase tracking-[0.06em] text-primary">
            Testimonials
          </div>
          <h2 className="font-heading text-[clamp(28px,4vw,40px)] font-bold text-foreground">
            Trusted by thousands of buyers
          </h2>
        </div>

        {/* Horizontal scroll-snap carousel on mobile, static grid from md up */}
        <div className="-mx-6 flex snap-x snap-mandatory gap-6 overflow-x-auto px-6 pb-2 md:mx-0 md:grid md:grid-cols-3 md:overflow-visible md:px-0 md:pb-0">
          {TESTIMONIALS.map((testimonial, index) => (
            <Reveal
              key={testimonial.name}
              delay={index * 0.08}
              className="w-[85%] shrink-0 snap-center md:w-auto md:shrink"
            >
              <div className="h-full rounded-2xl bg-card p-7 shadow-sm transition-shadow hover:shadow">
                <div className="mb-3.5 text-base tracking-[2px] text-amber-400">
                  ★★★★★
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
