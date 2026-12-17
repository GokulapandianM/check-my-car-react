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
import { SOCIAL_PROFILES } from "@/lib/seo/site";

const TITLE = "Car Inspection in Chennai — Used Car & New Car PDI | Check My Car";
const DESCRIPTION =
  "Book a doorstep car inspection in Chennai: used car inspection from ₹1,999 and new car PDI from ₹2,499. 200-point check, photo evidence and an instant PDF report.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/" },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "/",
    type: "website",
    siteName: "Check My Car",
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "AutomotiveBusiness",
  name: "Check My Car",
  url: "https://www.checkmycar.co.in",
  image: "https://www.checkmycar.co.in/opengraph-image",
  description: DESCRIPTION,
  telephone: "+91-97901-63505",
  priceRange: "₹1,999–₹2,999",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Chennai",
    addressRegion: "Tamil Nadu",
    addressCountry: "IN",
  },
  areaServed: { "@type": "City", name: "Chennai" },
  // Links this site to the brand's social profiles for Google.
  sameAs: SOCIAL_PROFILES,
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
      <CityCoverageSection />
      <PricingSection />
      <FAQSection />
      <CTABannerSection />
    </>
  );
}
