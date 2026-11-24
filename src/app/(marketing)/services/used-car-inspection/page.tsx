import type { Metadata } from "next";
import {
  ArrowRightCircle,
  Armchair,
  Calendar,
  Car,
  CircleDot,
  ClipboardCheck,
  FileText,
  Layers,
  MapPin,
  ShieldCheck,
  Wrench,
  Zap,
} from "lucide-react";
import { ServiceHero } from "@/components/services/ServiceHero";
import { FeatureGrid } from "@/components/services/FeatureGrid";
import { ReportPreviewSplit } from "@/components/services/ReportPreviewSplit";
import { ProcessTimeline } from "@/components/services/ProcessTimeline";
import { PricingComparison } from "@/components/services/PricingComparison";
import { InspectorTrustSection } from "@/components/services/InspectorTrustSection";
import { ServiceFAQ } from "@/components/services/ServiceFAQ";
import { RedCTABanner } from "@/components/services/RedCTABanner";
import { MobileStickyCTA } from "@/components/services/MobileStickyCTA";
import { LiveChecklistMockup } from "./_components/LiveChecklistMockup";
import { UsedCarReportMockup } from "./_components/UsedCarReportMockup";
import { ComparisonSection } from "./_components/ComparisonSection";
import { UsedCarTestimonials } from "./_components/UsedCarTestimonials";

const TITLE = "Used Car Inspection Service India | 200-Point Check | Check My Car";
const DESCRIPTION =
  "Professional pre-purchase used car inspection service in India. 200-point checklist, certified inspectors, instant PDF report. Book from ₹1,500.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    "used car inspection",
    "pre-purchase inspection India",
    "car check service",
    "vehicle inspection near me",
  ],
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
  "@type": "Service",
  serviceType: "Used Car Inspection",
  name: "Used Car Inspection",
  description: DESCRIPTION,
  provider: {
    "@type": "Organization",
    name: "Check My Car",
  },
  areaServed: "Chennai, India",
  offers: {
    "@type": "AggregateOffer",
    priceCurrency: "INR",
    lowPrice: "799",
    highPrice: "1299",
  },
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "4.9",
    reviewCount: "2400",
  },
};

const FAQS = [
  {
    q: "Where does the inspection happen?",
    a: "At the car's location — the seller's home, a dealership, or wherever the vehicle is parked, anywhere within Chennai city limits.",
  },
  {
    q: "How long does it take?",
    a: "A full 200-point inspection takes about 75 minutes on average. You get the report within 2 hours of completion.",
  },
  {
    q: "What if I'm not present during inspection?",
    a: "No problem. Our inspector shares live photos and the complete digital report, so you can review everything remotely.",
  },
  {
    q: "Do you inspect all car brands?",
    a: "Yes — we inspect all car brands and models, from popular hatchbacks to luxury imports. Our inspectors are trained across every major manufacturer sold in India.",
  },
  {
    q: "Can I cancel or reschedule?",
    a: "Yes, free of charge up to 4 hours before your scheduled slot, directly from your dashboard.",
  },
  {
    q: "Is the report legally valid for negotiations?",
    a: "The report is a professional assessment with photographic evidence, widely accepted for price negotiation. It is not a legal certificate of ownership.",
  },
];

const PRICING_PLANS = [
  {
    name: "Standard",
    tagline: "Essential checks for a quick buy",
    price: "₹1,500",
    features: ["200-point check", "Exterior + engine bay", "Basic report PDF"],
    ctaText: "Book Now",
    ctaHref: "/book?service=used_car",
  },
  {
    name: "Comprehensive",
    tagline: "The complete truth about the car",
    price: "₹2,500",
    recommended: true,
    features: [
      "Full 200-point check",
      "Photos + video walkthrough",
      "Premium PDF report",
      "Accident history",
      "Flood history",
      "WhatsApp delivery",
    ],
    ctaText: "Book Now",
    ctaHref: "/book?service=used_car",
  },
];

const INSPECTORS = [
  {
    name: "Arjun Nair",
    exp: "8 yrs exp",
    cert: "ASE Certified",
    rating: "4.9",
    jobs: "1,240",
    initial: "A",
    bg: "#f97316",
    href: "/inspectors/arjun-nair",
  },
  {
    name: "Vikram Reddy",
    exp: "6 yrs exp",
    cert: "Bosch Certified",
    rating: "4.8",
    jobs: "980",
    initial: "V",
    bg: "#8b5cf6",
    href: "/inspectors/vikram-reddy",
  },
  {
    name: "Karthik Iyer",
    exp: "10 yrs exp",
    cert: "OEM Trained",
    rating: "5.0",
    jobs: "1,560",
    initial: "K",
    bg: "#06b6d4",
    href: "/inspectors/karthik-iyer",
  },
];

const TRUST_BADGES = [
  { name: "Government Certified", Icon: ShieldCheck },
  { name: "Insurance Backed", Icon: ShieldCheck },
  { name: "Background Verified", Icon: ShieldCheck },
];

const REPORT_FEATURES = [
  "Photographic evidence for every issue",
  "Clear Buy / Negotiate / Avoid verdict",
  "Section-wise health scores",
  "Inspector's personal recommendation",
  "Shareable PDF + online link",
];

const TIMELINE_STEPS = [
  { Icon: Calendar, title: "Book Online", desc: "In just 2 minutes" },
  { Icon: MapPin, title: "Inspector Arrives", desc: "At your chosen location" },
  { Icon: ClipboardCheck, title: "150-Point Check", desc: "Performed on-site" },
  { Icon: FileText, title: "Report Shared", desc: "Generated instantly" },
  {
    Icon: ArrowRightCircle,
    title: "You Decide",
    desc: "Buy, negotiate or walk away",
  },
];

const CHECK_AREAS = [
  {
    Icon: Car,
    points: 25,
    title: "Exterior Body",
    bullets: [
      "Panel gaps & alignment",
      "Paint thickness",
      "Dent detection",
      "Repaint mapping",
    ],
  },
  {
    Icon: Wrench,
    points: 30,
    title: "Engine Bay",
    bullets: [
      "Oil & coolant condition",
      "Belts & hoses",
      "Leak detection",
      "Engine mounts",
    ],
  },
  {
    Icon: Armchair,
    points: 20,
    title: "Interior Cabin",
    bullets: [
      "AC performance",
      "Electronics & infotainment",
      "Upholstery wear",
      "Odometer tamper check",
    ],
  },
  {
    Icon: Zap,
    points: 15,
    title: "Electricals",
    bullets: [
      "Battery & alternator",
      "All lights",
      "Sensors & cameras",
      "Power windows",
    ],
  },
  {
    Icon: CircleDot,
    points: 20,
    title: "Tyres & Wheels",
    bullets: [
      "Tread depth",
      "Wheel alignment",
      "Alloy condition",
      "Spare & tools",
    ],
  },
  {
    Icon: Layers,
    points: 20,
    title: "Under-carriage",
    bullets: [
      "Frame integrity",
      "Exhaust system",
      "Suspension",
      "Rust & corrosion",
    ],
  },
];

export default function UsedCarInspectionPage() {
  return (
    <div className="pb-20 md:pb-0">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ServiceHero
        theme="dark"
        breadcrumb={[
          { label: "Home", href: "/" },
          { label: "Services", href: "/services" },
          { label: "Used Car Inspection" },
        ]}
        badge="USED CAR INSPECTION"
        title={
          <>
            Used Car Inspection — Know Every{" "}
            <span className="text-primary">Flaw</span> Before You Pay
          </>
        }
        subtitle="Our certified inspectors do a 200-point physical check on the car you're planning to buy — so you never get cheated."
        primaryCta={{ label: "Book Inspection ₹1,500 →", href: "/book?service=used_car" }}
        secondaryCta={{ label: "View Sample Report", href: "/report/sample" }}
        mockup={<LiveChecklistMockup />}
      />

      <FeatureGrid
        label="What's Included"
        title="What We Check — All 150 Points"
        items={CHECK_AREAS}
      />

      <ReportPreviewSplit
        heading="You Get a Report That Tells the Full Truth"
        mockup={<UsedCarReportMockup />}
        features={REPORT_FEATURES}
        ctaText="See Full Sample Report →"
        ctaHref="/report/sample"
      />

      <ProcessTimeline
        label="The Process"
        title="How the Inspection Works"
        steps={TIMELINE_STEPS}
      />

      <PricingComparison
        label="Pricing"
        title="Choose your inspection"
        plans={PRICING_PLANS}
      />

      <InspectorTrustSection
        label="Our Team"
        title="Inspected by Certified Automotive Experts"
        inspectors={INSPECTORS}
        trustBadges={TRUST_BADGES}
      />

      <ComparisonSection />

      <UsedCarTestimonials />

      <ServiceFAQ
        title="Frequently Asked Questions"
        faqs={FAQS}
        contactHref="/contact"
      />

      <RedCTABanner
        heading="Don't Buy Blind. Book Your Used Car Inspection Today."
        subtext="Starting at just ₹1,500. Report in your hands within 2 hours."
        ctaText="Book Used Car Inspection →"
        ctaHref="/book?service=used_car"
      />

      <MobileStickyCTA
        ctaText="Book Inspection ₹1,500 →"
        ctaHref="/book?service=used_car"
      />
    </div>
  );
}
