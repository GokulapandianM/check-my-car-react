import type { ReactNode } from "react";
import { Container } from "@/components/shared/Container";
import { Reveal } from "@/components/shared/Reveal";

interface BrandLogoGridProps {
  label: string;
  title: string;
  brands: string[];
  note?: ReactNode;
}

/**
 * Grid of brand-name badges. Renders plain text (DM Sans bold, muted →
 * red on hover), not logo images — the source design never used real
 * logos either, and sourcing actual manufacturer trademarks for a
 * placeholder scaffold isn't appropriate. Responsive 5/3/2-column grid.
 */
export function BrandLogoGrid({ label, title, brands, note }: BrandLogoGridProps) {
  return (
    <section className="bg-card py-20">
      <Container className="text-center">
        <div className="mb-2.5 text-sm font-semibold uppercase tracking-[0.06em] text-primary">
          {label}
        </div>
        <h2 className="mb-10 font-heading text-[clamp(28px,4vw,40px)] font-bold text-foreground">
          {title}
        </h2>

        <div className="mx-auto grid max-w-[900px] grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {brands.map((brand, index) => (
            <Reveal key={brand} delay={index * 0.03}>
              <div className="rounded-xl border border-border bg-white px-3 py-[22px] font-heading text-base font-bold text-[#374151] shadow-sm transition-all hover:-translate-y-0.5 hover:border-primary hover:text-primary">
                {brand}
              </div>
            </Reveal>
          ))}
        </div>

        {note && <p className="mt-7 text-[15px] text-muted-foreground">{note}</p>}
      </Container>
    </section>
  );
}
