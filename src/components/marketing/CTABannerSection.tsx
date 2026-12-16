import { RedCTABanner } from "@/components/services/RedCTABanner";

export function CTABannerSection() {
  return (
    <RedCTABanner
      heading="Don't Buy Blind. Book Your Inspection Today."
      subtext="Starting at just ₹2,000 — get a certified 200-point report before you decide."
      ctaText="Book Your Inspection →"
      ctaHref="/book"
    />
  );
}
