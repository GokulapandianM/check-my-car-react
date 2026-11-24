import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/shared/Container";
import { Reveal } from "@/components/shared/Reveal";
import { cn } from "@/lib/utils/cn";

interface RedCTABannerProps {
  heading: string;
  subtext: string;
  ctaText: string;
  ctaHref: string;
  theme?: "red" | "navy";
}

/**
 * Full-width CTA banner, shared by the homepage and every service page.
 * Defaults to the solid brand-red background; "navy" gives the dark
 * navy-to-charcoal gradient variant (PDI page) — the button switches
 * from white-on-red to red-on-navy to match the source design in each
 * case, rather than always inverting the same way.
 */
export function RedCTABanner({
  heading,
  subtext,
  ctaText,
  ctaHref,
  theme = "red",
}: RedCTABannerProps) {
  const isNavy = theme === "navy";

  return (
    <section
      className={cn(
        "relative overflow-hidden py-20 text-center text-white",
        !isNavy && "bg-primary"
      )}
      style={
        isNavy
          ? { background: "linear-gradient(135deg, #0f2540, #111827)" }
          : undefined
      }
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            "repeating-linear-gradient(-45deg, rgba(255,255,255,0.08) 0, rgba(255,255,255,0.08) 1px, transparent 1px, transparent 22px)",
        }}
      />
      <Container className="relative">
        <Reveal>
          <h2 className="mx-auto max-w-[20ch] font-heading text-[clamp(28px,4.5vw,44px)] font-bold leading-[1.15]">
            {heading}
          </h2>
          <p className="mx-auto mt-4 max-w-[48ch] text-lg text-white/85">
            {subtext}
          </p>
          <Button
            asChild
            size="lg"
            className={cn(
              "mt-8 h-auto rounded-xl px-8 py-4 text-base transition-all hover:-translate-y-px",
              isNavy
                ? "shadow-[0_10px_30px_rgba(232,51,58,0.4)]"
                : "bg-white text-primary hover:bg-white/90"
            )}
          >
            <Link href={ctaHref}>{ctaText}</Link>
          </Button>
        </Reveal>
      </Container>
    </section>
  );
}
