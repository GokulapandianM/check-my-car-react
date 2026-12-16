import type { Metadata } from "next";
import Link from "next/link";
import {
  AlertTriangle,
  Armchair,
  Calendar,
  CheckCircle2,
  ClipboardCheck,
  FileText,
  Package,
  Paintbrush,
  Store,
  Wrench,
  Zap,
} from "lucide-react";
import { ServiceHero } from "@/components/services/ServiceHero";
import { UrgencyStatBanner } from "@/components/services/UrgencyStatBanner";
import { ProblemSolutionSplit } from "@/components/services/ProblemSolutionSplit";
import { FeatureGrid } from "@/components/services/FeatureGrid";
import { WhenToBookSection } from "@/components/services/WhenToBookSection";
import { BeforeAfterScenarios } from "@/components/services/BeforeAfterScenarios";
import { BrandLogoGrid } from "@/components/services/BrandLogoGrid";
import { ReportPreviewSplit } from "@/components/services/ReportPreviewSplit";
import { ProcessTimeline } from "@/components/services/ProcessTimeline";
import { PricingComparison } from "@/components/services/PricingComparison";
import { ServiceFAQ } from "@/components/services/ServiceFAQ";
import { RedCTABanner } from "@/components/services/RedCTABanner";
import { MobileStickyCTA } from "@/components/services/MobileStickyCTA";
import { CarInspectionIllustration } from "./_components/CarInspectionIllustration";
import { PDIReportMockup } from "./_components/PDIReportMockup";
import { PDIComparisonSection } from "./_components/PDIComparisonSection";

const TITLE = "New Car PDI in Chennai — Pre-Delivery Inspection from ₹2,500 | Check My Car";
const DESCRIPTION =
  "Independent new car pre-delivery inspection (PDI) at the showroom in Chennai. Catch defects before you take delivery. 5 seater ₹2,500, 7 seater ₹3,000, report within the hour.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/services/new-car-pdi" },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "/services/new-car-pdi",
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
  "@type": "Service",
  serviceType: "New Car Pre-Delivery Inspection",
  name: "New Car PDI",
  description: DESCRIPTION,
  provider: {
    "@type": "Organization",
    name: "Check My Car",
  },
  areaServed: { "@type": "City", name: "Chennai" },
  url: "https://www.checkmycar.co.in/services/new-car-pdi",
  offers: {
    "@type": "AggregateOffer",
    priceCurrency: "INR",
    lowPrice: "2500",
    highPrice: "3000",
  },
};

const FAQS = [
  {
    q: "What is PDI and why do I need it?",
    a: "A Pre-Delivery Inspection is an independent check of your new car before you accept it from the showroom — catching transit damage, missing accessories, and defects that dealers often rush past during handover.",
  },
  {
    q: "When should I book PDI — before or after delivery?",
    a: "Always before. Book it for the same day you're scheduled to take delivery, ideally a few hours ahead, so any issues can be fixed before you sign the delivery note.",
  },
  {
    q: "Do I need dealer permission for third-party PDI?",
    a: "No formal permission is required — it's your car once allotted to you. Most dealerships are used to independent inspectors and simply need advance notice of the appointment time.",
  },
  {
    q: "What if the dealer refuses to fix issues found?",
    a: "You get a documented report with photos and a written acknowledgement template. If the dealer won't act, this evidence strengthens any escalation to the manufacturer or a consumer forum.",
  },
  {
    q: "How is your PDI different from dealer's own inspection?",
    a: "Our inspectors have no sales incentive and report every defect exactly as found. A dealer's own pre-delivery check is done by their own staff, who have every incentive to rush the handover.",
  },
  {
    q: "Do you inspect commercial vehicles / SUVs / EVs?",
    a: "Yes — our PDI covers hatchbacks, sedans, SUVs and electric vehicles. Commercial vehicle PDI is available on request; contact us to confirm coverage for your model.",
  },
];

const REPORT_FEATURES = [
  "Photographic evidence of every defect",
  "Dealer acknowledgement template",
  "Warranty claim ready",
  "Delivered within 1 hour",
  "Shareable PDF + WhatsApp",
];

const TIMELINE_STEPS = [
  { Icon: Calendar, title: "Book Online", desc: "24-48 hours before delivery" },
  { Icon: Store, title: "Inspector Arrives", desc: "At the showroom, agreed time" },
  { Icon: ClipboardCheck, title: "Complete PDI", desc: "Performed before you sign" },
  { Icon: FileText, title: "Report Shared", desc: "With you and dealer instantly" },
  { Icon: CheckCircle2, title: "Take Delivery", desc: "Only after issues resolved" },
];

const PDI_FEATURES = [
  "40+ point pre-delivery check",
  "Paint-film scratch inspection",
  "Full electricals & feature test",
  "Accessories vs invoice audit",
  "WhatsApp report within the hour",
];

const PRICING_PLANS = [
  {
    name: "5 Seater Car",
    tagline: "Hatchbacks, sedans and compact SUVs",
    price: "₹2,500",
    per: "/ inspection",
    features: PDI_FEATURES,
    ctaText: "Book PDI Inspection →",
    ctaHref: "/book?service=pdi",
  },
  {
    name: "7 Seater Car",
    tagline: "MUVs and full-size SUVs",
    price: "₹3,000",
    per: "/ inspection",
    features: PDI_FEATURES,
    ctaText: "Book PDI Inspection →",
    ctaHref: "/book?service=pdi",
  },
];

const CHECKLIST = [
  {
    Icon: Paintbrush,
    points: 25,
    title: "Paint & Body",
    bullets: [
      "Scratches & dents",
      "Panel gaps & alignment",
      "Colour match",
      "Protective film removal",
    ],
  },
  {
    Icon: Armchair,
    points: 20,
    title: "Interior Fittings",
    bullets: ["Seats & seat mechanisms", "Dashboard fit", "Trim & upholstery", "Floor mats"],
  },
  {
    Icon: Zap,
    points: 30,
    title: "Electricals & Features",
    bullets: [
      "All lights & sensors",
      "Infotainment system",
      "AC performance",
      "Power windows & locks",
    ],
  },
  {
    Icon: FileText,
    points: 10,
    title: "Documentation Check",
    bullets: ["RC & invoice", "Warranty card", "Insurance papers", "Service booklet"],
  },
  {
    Icon: Package,
    points: 15,
    title: "Accessories Verification",
    bullets: ["Invoice cross-check", "Freebies & accessory kit", "Extended warranty add-ons"],
  },
  {
    Icon: Wrench,
    points: 20,
    title: "Mechanical Checks",
    bullets: ["Fluid levels", "Tyre pressure", "Spare wheel", "Tools kit"],
  },
];

const SCENARIOS = [
  {
    emoji: "✅",
    title: "Book PDI → Defects found",
    description:
      "Dealer fixes everything before you take delivery. You drive off in a flawless car.",
    tag: "Best outcome",
    tagColor: "#15803d",
    tagBg: "#dcfce7",
    bg: "#f0fdf4",
    border: "#bbf7d0",
  },
  {
    emoji: "⚠️",
    title: "Book PDI → Minor issues",
    description: "You get a written acknowledgement from the dealer, protecting you later.",
    tag: "Protected",
    tagColor: "#b45309",
    tagBg: "#fef3c7",
    bg: "#fffbeb",
    border: "#fde68a",
  },
  {
    emoji: "❌",
    title: "Skip PDI → Find defects later",
    description: "Dealer denies responsibility. You pay for repairs out of pocket.",
    tag: "Avoid this",
    tagColor: "#c9282f",
    tagBg: "#fee2e2",
    bg: "#fef2f2",
    border: "#fecaca",
  },
];

const BRANDS = [
  "Maruti Suzuki",
  "Hyundai",
  "Tata",
  "Mahindra",
  "Honda",
  "Toyota",
  "Kia",
  "MG",
  "Skoda",
  "Volkswagen",
  "Renault",
  "Nissan",
  "Ford",
  "BMW",
  "Mercedes-Benz",
  "Audi",
];

const PROBLEMS = [
  "Paint scratches hidden under protective film",
  "Interior trim not properly fitted",
  "Missing accessories from the invoice",
  "Tyre pressure not set correctly",
  "Electrical features left untested",
  "Fluid levels below spec",
  "Documentation errors on RC",
];

const SOLUTIONS = [
  "Full paint-film removal & scratch check",
  "Every trim panel & fitment verified",
  "Accessories cross-checked against invoice",
  "Correct tyre pressure & alignment confirmed",
  "All electricals & features function-tested",
  "All fluid levels checked and topped to spec",
  "RC, invoice and documents cross-verified for errors",
];

export default function NewCarPDIPage() {
  return (
    <div className="pb-20 md:pb-0">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ServiceHero
        theme="light"
        accentStrip
        breadcrumb={[
          { label: "Home", href: "/" },
          { label: "Services", href: "/services" },
          { label: "New Car PDI" },
        ]}
        badge="NEW CAR PDI"
        title="New Car PDI in Chennai — Make Sure Your Showroom Car is Actually Perfect"
        subtitle="Dealers rush deliveries. Small defects slip through. Our PDI catches them before you drive off the lot."
        inlineNotice={
          <div className="inline-flex items-center gap-2.5 rounded-[10px] bg-[#fef3c7] px-4 py-2.5 text-sm font-semibold text-[#92400e]">
            ⚠️ 1 in 3 new cars has a defect at delivery
          </div>
        }
        primaryCta={{ label: "Book PDI from ₹2,500 →", href: "/book?service=pdi" }}
        secondaryCta={{ label: "What is PDI? ↓", href: "#what" }}
        mockup={<CarInspectionIllustration />}
      />

      <UrgencyStatBanner
        Icon={AlertTriangle}
        stat="1 in 3"
        description="new cars has a defect at delivery that customers only discover after driving off the lot"
        sourceNote="Source: Industry survey 2024"
        theme="warning"
      />

      <ProblemSolutionSplit
        id="what"
        label="Why PDI Matters"
        title="The difference is real"
        leftTitle="What Goes Wrong at Delivery"
        leftItems={PROBLEMS}
        rightTitle="What Check My Car PDI Catches"
        rightItems={SOLUTIONS}
        theme="light"
      />

      <FeatureGrid
        label="PDI Checklist"
        title="Our Complete PDI Checklist"
        items={CHECKLIST}
      />

      <WhenToBookSection
        label="When to Book"
        title="The Best Time to Book PDI"
        mainScenario="Always book PDI before taking delivery from the showroom."
      >
        <BeforeAfterScenarios scenarios={SCENARIOS} />
      </WhenToBookSection>

      <BrandLogoGrid
        label="Coverage"
        title="We Inspect All Major Car Brands"
        brands={BRANDS}
        note={
          <>
            Don&apos;t see your brand?{" "}
            <Link
              href="/book?service=pdi"
              className="font-semibold text-primary hover:underline"
            >
              We cover all manufacturers →
            </Link>
          </>
        }
      />

      <ReportPreviewSplit
        heading="Your PDI Report — Everything Verified"
        mockup={<PDIReportMockup />}
        features={REPORT_FEATURES}
        ctaText="See Sample PDI Report →"
        ctaHref="/report/sample?type=pdi"
      />

      <ProcessTimeline
        label="The Process"
        title="How Your PDI Works"
        steps={TIMELINE_STEPS}
      />

      <PricingComparison
        label="Pricing"
        title="Simple pricing by car size"
        plans={PRICING_PLANS}
      />

      <PDIComparisonSection />

      <ServiceFAQ
        title="New Car PDI — Common Questions"
        faqs={FAQS}
        contactHref="/contact"
      />

      <p className="py-10 text-center text-[15px] text-muted-foreground">
        Buying used instead?{" "}
        <Link
          href="/services/used-car-inspection"
          className="font-semibold text-primary hover:underline"
        >
          Compare with Used Car Inspection →
        </Link>
      </p>

      <RedCTABanner
        theme="navy"
        heading="Your New Car Deserves a Perfect Start"
        subtext="Don't let dealer defects ruin your excitement. Book PDI today."
        ctaText="Book PDI Inspection →"
        ctaHref="/book?service=pdi"
      />

      <MobileStickyCTA
        ctaText="Book PDI from ₹2,500 →"
        ctaHref="/book?service=pdi"
      />
    </div>
  );
}
