import type { Metadata } from "next";
import { CheckCircle2, Clock, XCircle } from "lucide-react";
import { Container } from "@/components/shared/Container";
import { Reveal } from "@/components/shared/Reveal";

const TITLE = "Refund Policy | Check My Car";
const DESCRIPTION =
  "Check My Car's cancellation and refund policy — full refund up to 24 hours before your inspection slot, 20% fee inside that window.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/refund-policy" },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "/refund-policy",
    type: "website",
    siteName: "Check My Car",
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
  },
};

export default function RefundPolicyPage() {
  return (
    <>
      <section className="bg-charcoal py-20 text-center text-white">
        <Container>
          <Reveal>
            <div className="mb-2.5 text-sm font-semibold uppercase tracking-[0.06em] text-primary">
              Refund Policy
            </div>
            <h1 className="mx-auto max-w-[20ch] text-balance font-heading text-[clamp(28px,5vw,42px)] font-bold leading-[1.15]">
              Cancel anytime before your inspection is complete
            </h1>
            <p className="mx-auto mt-5 max-w-[52ch] text-[clamp(15px,2vw,18px)] leading-relaxed text-gray-300">
              What you get back depends only on how close you are to your
              scheduled slot when you cancel.
            </p>
          </Reveal>
        </Container>
      </section>

      <section className="py-20">
        <Container className="max-w-[760px]">
          <Reveal>
            <div className="mb-6 flex items-start gap-4 rounded-2xl border-[1.5px] border-success/30 bg-success-bg px-6 py-5">
              <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-success" />
              <div>
                <div className="mb-1 font-heading text-[17px] font-bold text-foreground">
                  24 hours or more before your slot — full refund
                </div>
                <p className="text-[14px] leading-relaxed text-muted-foreground">
                  Cancel at least 24 hours before your scheduled inspection
                  time and you get back 100% of what you paid.
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="mb-6 flex items-start gap-4 rounded-2xl border-[1.5px] border-[#fed7aa] bg-[#fff7ed] px-6 py-5">
              <Clock className="mt-0.5 h-6 w-6 shrink-0 text-[#b45309]" />
              <div>
                <div className="mb-1 font-heading text-[17px] font-bold text-foreground">
                  Less than 24 hours before your slot — 20% fee
                </div>
                <p className="text-[14px] leading-relaxed text-muted-foreground">
                  Cancelling inside the 24-hour window still gets you a
                  refund, minus a 20% cancellation fee — you get back 80% of
                  what you paid. The inspector may already be scheduled for
                  your slot by this point.
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.16}>
            <div className="mb-10 flex items-start gap-4 rounded-2xl border-[1.5px] border-border bg-card px-6 py-5">
              <XCircle className="mt-0.5 h-6 w-6 shrink-0 text-muted-foreground" />
              <div>
                <div className="mb-1 font-heading text-[17px] font-bold text-foreground">
                  Once the inspection is complete
                </div>
                <p className="text-[14px] leading-relaxed text-muted-foreground">
                  A booking can&apos;t be cancelled or refunded once it&apos;s
                  marked completed — the inspection has already been carried
                  out at that point.
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.24}>
            <h2 className="mb-3 font-heading text-[19px] font-bold text-foreground">
              How to cancel
            </h2>
            <p className="mb-8 text-[14.5px] leading-relaxed text-muted-foreground">
              Go to{" "}
              <span className="font-semibold text-foreground">
                My Bookings
              </span>{" "}
              in your dashboard, open the booking, and choose{" "}
              <span className="font-semibold text-foreground">Cancel</span>.
              The refund amount shown there — full or 80% — reflects exactly
              how much time is left before your slot, calculated at the
              moment you cancel.
            </p>

            <h2 className="mb-3 font-heading text-[19px] font-bold text-foreground">
              Rescheduling instead
            </h2>
            <p className="text-[14.5px] leading-relaxed text-muted-foreground">
              If you just need a different time, reschedule from the same
              booking instead of cancelling — it&apos;s free and doesn&apos;t
              trigger any fee.
            </p>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
