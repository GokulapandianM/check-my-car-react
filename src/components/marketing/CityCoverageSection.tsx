import Link from "next/link";
import { Container } from "@/components/shared/Container";
import { Reveal } from "@/components/shared/Reveal";

// Chennai-only launch — other cities stay in the backend's city master
// data (not deleted), just not surfaced here for now. Re-add a row once
// a city actually goes live.
const CITIES = [{ name: "Chennai", slug: "chennai" }];

export function CityCoverageSection() {
  return (
    <section id="cities" className="bg-card py-20">
      <Container className="max-w-[960px] text-center">
        <div className="mb-2.5 text-sm font-semibold uppercase tracking-[0.06em] text-primary">
          City Coverage
        </div>
        <h2 className="mb-9 font-heading text-[clamp(28px,4vw,40px)] font-bold text-foreground">
          Available in Your City
        </h2>
        <div className="flex flex-wrap justify-center gap-3.5">
          {CITIES.map((city, index) => (
            <Reveal key={city.slug} delay={index * 0.04}>
              <Link
                href={`/cities/${city.slug}`}
                className="group flex items-center gap-2 rounded-full border border-border bg-white px-5 py-3 text-[15px] font-semibold text-foreground shadow-sm transition-all hover:-translate-y-0.5 hover:border-primary hover:text-primary"
              >
                {city.name}
              </Link>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
