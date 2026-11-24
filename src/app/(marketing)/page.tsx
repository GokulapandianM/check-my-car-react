import type { Metadata } from "next";
import { HeroSection } from "@/components/marketing/HeroSection";
import { TrustIndicatorsBar } from "@/components/marketing/TrustIndicatorsBar";
import { HowItWorksSection } from "@/components/marketing/HowItWorksSection";
import { ServicesGridSection } from "@/components/marketing/ServicesGridSection";
import { WhyChooseUsSection } from "@/components/marketing/WhyChooseUsSection";
import { CityCoverageSection } from "@/components/marketing/CityCoverageSection";
import { PricingSection } from "@/components/marketing/PricingSection";
import { FAQSection } from "@/components/marketing/FAQSection";
import { CTABannerSection } from "@/components/marketing/CTABannerSection";

const TITLE = "Check My Car — India's Most Trusted Vehicle Inspection Platform";
const DESCRIPTION =
  "Book a certified 200-point car inspection in minutes. Get a detailed PDF health report before you buy or sell any vehicle in India.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    type: "website",
    siteName: "Check My Car",
  },
  twitter: {
    card: "summary",
    title: TITLE,
    description: DESCRIPTION,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "Check My Car",
  description: DESCRIPTION,
  priceRange: "₹1,500–₹2,500",
  areaServed: "Chennai, India",
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <HeroSection />
      <TrustIndicatorsBar />
      <HowItWorksSection />
      <ServicesGridSection />
      {/* SampleReportSection hidden for now — remove this comment and
          the import above to bring it back. */}
      <WhyChooseUsSection />
      {/* TestimonialsSection hidden for now — remove this comment and
          the import above to bring it back. */}
      <CityCoverageSection />
      <PricingSection />
      <FAQSection />
      <CTABannerSection />
    </>
  );
}
