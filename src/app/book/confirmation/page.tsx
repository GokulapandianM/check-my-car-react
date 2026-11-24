"use client";

import { Suspense, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import toast from "react-hot-toast";
import { useBookingStore } from "@/lib/store/bookingStore";
import { useBookingQuery } from "@/lib/hooks/useBookingQuery";
import { AuthGuard } from "@/components/auth/AuthGuard";
import { cn } from "@/lib/utils/cn";
import { ConfettiBurst } from "./_components/ConfettiBurst";

interface TimelineStep {
  icon: string;
  title: string;
  when: string;
  done?: boolean;
}

function formatDateLabel(iso: string): string {
  if (!iso) return "";
  return new Date(iso).toLocaleDateString("en-IN", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

function NotFoundState() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-3 px-6 text-center">
      <p className="text-lg font-semibold text-foreground">No booking to show</p>
      <p className="max-w-xs text-sm text-muted-foreground">
        This confirmation link is missing a booking, or the booking couldn&apos;t be found.
      </p>
      <Link href="/book" className="text-sm font-semibold text-primary underline">
        Start a new booking →
      </Link>
    </div>
  );
}

/**
 * Lives outside the `(form)` route group entirely — no rail/step-bar/action
 * bar, matching the source's own `done` state which drops all of that
 * chrome. Reads the real booking id from the URL (set by the Payment
 * step's redirect) and fetches the real booking, rather than relying on
 * a Zustand snapshot — that survives a refresh or a shared link, an
 * ephemeral store snapshot wouldn't.
 */
export default function ConfirmationPage() {
  return (
    <AuthGuard>
      <Suspense fallback={null}>
        <ConfirmationContent />
      </Suspense>
    </AuthGuard>
  );
}

function ConfirmationContent() {
  const searchParams = useSearchParams();
  const bookingIdParam = searchParams.get("bookingId");
  const { data: booking, isLoading, isError } = useBookingQuery(bookingIdParam);
  const resetBooking = useBookingStore((state) => state.resetBooking);
  const [copied, setCopied] = useState(false);
  const hasReset = useRef(false);

  useEffect(() => {
    if (booking && !hasReset.current) {
      hasReset.current = true;
      resetBooking();
    }
  }, [booking, resetBooking]);

  if (!bookingIdParam || isError) {
    return <NotFoundState />;
  }

  if (isLoading || !booking) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="text-sm text-muted-foreground">Loading your booking…</p>
      </div>
    );
  }

  const scheduleSummary = `${formatDateLabel(booking.scheduledDate)} at ${booking.scheduledTimeSlot}`;

  const timeline: TimelineStep[] = [
    { icon: "✅", title: "Booking confirmed", when: "Just now", done: true },
    { icon: "⏳", title: "Inspector assignment", when: "Within 2 hours" },
    { icon: "📞", title: "Inspector calls you", when: "Day before inspection" },
    { icon: "🚗", title: "Inspection at your location", when: formatDateLabel(booking.scheduledDate) },
    { icon: "📄", title: "Report delivered", when: "Within 2 hrs after inspection" },
  ];

  const handleCopyId = async () => {
    try {
      await navigator.clipboard.writeText(booking.bookingId);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      // Clipboard API unavailable (e.g. insecure context) — the button
      // just won't flip to "Copied!"; nothing else depends on this.
    }
  };

  const handleDownloadReceipt = () => {
    toast.success("Your receipt will be emailed to you shortly.");
  };

  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-8 py-16 text-center">
      <ConfettiBurst />

      <div className="mb-7 flex h-24 w-24 animate-ringIn items-center justify-center rounded-full bg-success-bg text-success">
        <svg width="48" height="48" viewBox="0 0 52 52">
          <path
            fill="none"
            stroke="currentColor"
            strokeWidth={5}
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeDasharray={60}
            className="animate-drawCheck"
            d="M14 27 L23 36 L40 17"
          />
        </svg>
      </div>

      <h1 className="mb-2.5 font-heading text-[32px] font-bold text-foreground">
        Booking Confirmed! 🎉
      </h1>
      <p className="mb-[22px] max-w-[420px] text-base text-muted-foreground">
        Your inspection is scheduled for{" "}
        <strong className="text-foreground">{scheduleSummary}</strong>.
      </p>

      <button
        type="button"
        onClick={handleCopyId}
        className="mb-9 inline-flex items-center gap-2.5 rounded-xl border-[1.5px] border-dashed border-border bg-gray-50 px-[18px] py-3 transition-colors hover:border-primary"
      >
        <span className="text-[13px] text-muted-foreground">Booking ID</span>
        <span className="font-heading text-base font-bold tracking-wide text-foreground">
          {booking.bookingId}
        </span>
        <span className="text-[13px] font-semibold text-primary">
          {copied ? "Copied!" : "Copy"}
        </span>
      </button>

      <div className="mb-8 w-full max-w-[440px] rounded-2xl border border-border bg-gray-50 px-[26px] py-6 text-left">
        <h3 className="mb-[18px] text-[15px] font-semibold text-foreground">What happens next</h3>
        <div className="flex flex-col">
          {timeline.map((step, index) => (
            <div key={step.title} className="flex gap-3.5">
              <div className="flex flex-col items-center">
                <span
                  className={cn(
                    "flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[13px]",
                    step.done ? "bg-success-bg text-success" : "bg-gray-50 text-muted-foreground"
                  )}
                >
                  {step.icon}
                </span>
                {index < timeline.length - 1 && (
                  <span className="min-h-3 w-0.5 flex-1 bg-border" />
                )}
              </div>
              <div className="pb-[18px]">
                <div className="text-sm font-semibold text-foreground">{step.title}</div>
                <div className="text-[12.5px] text-muted-foreground">{step.when}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="flex flex-wrap justify-center gap-3">
        <Link
          href="/dashboard/bookings"
          className="flex h-[52px] items-center rounded-xl bg-primary px-[26px] text-[15px] font-bold text-primary-foreground shadow-cta"
        >
          View Booking Details
        </Link>
        <button
          type="button"
          onClick={handleDownloadReceipt}
          className="h-[52px] rounded-xl border-[1.5px] border-border px-[26px] text-[15px] font-semibold text-foreground transition-colors hover:border-foreground"
        >
          Download Receipt
        </button>
      </div>
    </div>
  );
}
