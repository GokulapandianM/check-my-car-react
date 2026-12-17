"use client";

import { useState } from "react";
import Link from "next/link";
import toast from "react-hot-toast";
import { ChevronRight, Download, FileText, MessageCircle, Phone } from "lucide-react";
import { StatusBadge } from "@/components/dashboard/StatusBadge";
import { EmptyState } from "@/components/dashboard/EmptyState";
import { LoadingSkeleton } from "@/components/dashboard/LoadingSkeleton";
import { Button } from "@/components/ui/button";
import { useBookingQuery } from "@/lib/hooks/useBookingQuery";
import { useCancelBookingMutation } from "@/lib/hooks/useCancelBookingMutation";
import { useRescheduleBookingMutation } from "@/lib/hooks/useRescheduleBookingMutation";
import { useReportByBookingQuery } from "@/lib/hooks/useReportByBookingQuery";
import { usePayForBooking } from "@/lib/hooks/usePayForBooking";
import { downloadFile } from "@/lib/utils/downloadFile";
import { formatINR } from "@/lib/utils/currency";
import { SERVICE_LABELS } from "@/lib/booking/service";
import type { BookingStatus } from "@/types/booking.types";
import { BookingStatusTimeline } from "./BookingStatusTimeline";
import { CancelBookingDialog } from "./CancelBookingDialog";
import { RescheduleDialog } from "./RescheduleDialog";

interface BookingDetailClientProps {
  id: string;
}

const STATUS_RANK: Record<BookingStatus, number> = {
  pending: 0,
  confirmed: 1,
  assigned: 2,
  in_progress: 3,
  review: 4,
  completed: 5,
  cancelled: -1,
};

const ACTIVE_STATUSES: BookingStatus[] = ["pending", "confirmed", "assigned", "in_progress", "review"];

function getCompletedSteps(status: BookingStatus): boolean[] {
  const rank = STATUS_RANK[status];
  return Array.from({ length: 6 }, (_, i) => rank >= i);
}

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
}

export function BookingDetailClient({ id }: BookingDetailClientProps) {
  const { data: booking, isLoading, isError } = useBookingQuery(id);
  const cancelBooking = useCancelBookingMutation(id);
  const rescheduleBooking = useRescheduleBookingMutation(id);
  const { pay, isProcessing: isPaying } = usePayForBooking(id);
  const [isDownloadingReceipt, setIsDownloadingReceipt] = useState(false);

  async function downloadReceipt() {
    if (!booking) return;
    setIsDownloadingReceipt(true);
    try {
      await downloadFile(`/payments/bookings/${booking._id}/receipt`, `Receipt-${booking.bookingId}.pdf`);
    } catch {
      toast.error("Couldn't download your receipt. Please try again.");
    } finally {
      setIsDownloadingReceipt(false);
    }
  }
  const canHaveReport = booking?.status === "review" || booking?.status === "completed";
  const { data: report, isLoading: isReportLoading } = useReportByBookingQuery(id, canHaveReport);

  const [cancelOpen, setCancelOpen] = useState(false);
  const [rescheduleOpen, setRescheduleOpen] = useState(false);

  const handleCancelConfirm = (reason: string) => {
    cancelBooking.mutate(
      { reason: reason || undefined },
      { onSuccess: () => setCancelOpen(false) }
    );
  };

  const handleRescheduleConfirm = (date: string, timeSlot: string) => {
    rescheduleBooking.mutate({ date, timeSlot }, { onSuccess: () => setRescheduleOpen(false) });
  };

  if (isLoading) {
    return (
      <div className="max-w-[1000px] space-y-4">
        <LoadingSkeleton type="card" count={1} />
        <LoadingSkeleton type="table" count={3} />
      </div>
    );
  }

  if (isError || !booking) {
    return (
      <EmptyState
        icon={Download}
        title="Booking not found"
        description="This booking doesn't exist or you don't have access to it."
        actionLabel="Back to My Bookings"
        actionHref="/dashboard/bookings"
      />
    );
  }

  const isActive = ACTIVE_STATUSES.includes(booking.status);
  const completedSteps = getCompletedSteps(booking.status);

  return (
    <div className="max-w-[1000px] animate-fadeUp">
      <div className="mb-4 flex items-center gap-1.5 text-[13px] text-muted-foreground">
        <Link href="/dashboard" className="hover:text-foreground">
          Dashboard
        </Link>
        <ChevronRight className="h-3.5 w-3.5" />
        <Link href="/dashboard/bookings" className="hover:text-foreground">
          Bookings
        </Link>
        <ChevronRight className="h-3.5 w-3.5" />
        <span className="text-foreground">{booking.bookingId}</span>
      </div>

      <div className="mb-6 flex flex-wrap items-center gap-3">
        <h1 className="font-heading text-2xl font-bold text-foreground">{booking.bookingId}</h1>
        <StatusBadge status={booking.status} />
        <span className="text-sm text-muted-foreground">
          {formatDate(booking.scheduledDate)}, {booking.scheduledTimeSlot}
        </span>
      </div>

      {booking.status === "cancelled" ? (
        <div className="mb-6 rounded-2xl border border-[#fecaca] bg-white p-6 shadow-sm">
          <h3 className="mb-1.5 text-base font-semibold text-primary">This booking was cancelled</h3>
          <p className="text-sm text-muted-foreground">
            {booking.cancellationReason && <>Reason: {booking.cancellationReason}. </>}
            {booking.refundEligible === true
              ? `A full refund of ${formatINR(booking.refundAmount ?? booking.amount)} is being processed.`
              : booking.refundEligible === false
                ? `A partial refund of ${formatINR(booking.refundAmount ?? 0)} is being processed (cancelled inside the 24-hour free window).`
                : "No payment was charged for this booking."}
          </p>
        </div>
      ) : (
        <div className="mb-6">
          <BookingStatusTimeline completedSteps={completedSteps} />
        </div>
      )}

      <div className="mb-6 grid grid-cols-1 gap-4 lg:grid-cols-2">
        <div className="rounded-2xl border border-border bg-white p-5 shadow-sm">
          <h3 className="mb-3.5 text-[15px] font-semibold text-foreground">Vehicle Details</h3>
          <dl className="space-y-2.5 text-[13.5px]">
            <Row label="Make & Model" value={`${booking.vehicle.brandId.name} ${booking.vehicle.modelId.name}`} />
            <Row label="Year" value={String(booking.vehicle.year)} />
            <Row label="Fuel Type" value={booking.vehicle.fuelType} />
            <Row label="Transmission" value={booking.vehicle.transmissionType} />
            <Row label="Registration" value={booking.vehicle.registrationNumber ?? "—"} />
          </dl>
        </div>

        <div className="rounded-2xl border border-border bg-white p-5 shadow-sm">
          <h3 className="mb-3.5 text-[15px] font-semibold text-foreground">Service Details</h3>
          <dl className="space-y-2.5 text-[13.5px]">
            <Row label="Service Type" value={SERVICE_LABELS[booking.serviceType]} />
            <Row label="Date" value={formatDate(booking.scheduledDate)} />
            <Row label="Time" value={booking.scheduledTimeSlot} />
            <Row label="Coupon" value={booking.couponCode ?? "None"} />
          </dl>
        </div>
      </div>

      {booking.inspector && (
        <div className="mb-6 rounded-2xl border border-border bg-white p-5 shadow-sm">
          <h3 className="mb-3.5 text-[15px] font-semibold text-foreground">Inspector Assigned</h3>
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3.5">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary font-heading text-base font-bold text-white">
                {booking.inspector.fullName
                  .split(" ")
                  .map((p) => p[0])
                  .join("")}
              </div>
              <div>
                <div className="text-[14.5px] font-semibold text-foreground">{booking.inspector.fullName}</div>
                <div className="text-[12.5px] text-muted-foreground">{booking.inspector.email}</div>
              </div>
            </div>
            <div className="flex gap-2.5">
              <Button asChild variant="outline" className="rounded-[9px]">
                <a href={`tel:${booking.inspector.phone}`}>
                  <Phone className="h-4 w-4" /> Call Inspector
                </a>
              </Button>
              <Button asChild className="rounded-[9px]">
                <a href={`https://wa.me/${booking.inspector.phone.replace(/\D/g, "")}`}>
                  <MessageCircle className="h-4 w-4" /> Message
                </a>
              </Button>
            </div>
          </div>
        </div>
      )}

      <div className="mb-6 rounded-2xl border border-border bg-white p-5 shadow-sm">
        <div className="mb-3.5 flex items-center justify-between">
          <h3 className="text-[15px] font-semibold text-foreground">Payment Details</h3>
          {(booking.paymentStatus === "paid" || booking.paymentStatus === "refunded") && (
            <Button
              variant="outline"
              size="sm"
              disabled={isDownloadingReceipt}
              onClick={() => void downloadReceipt()}
              className="rounded-[8px]"
            >
              <Download className="h-3.5 w-3.5" /> {isDownloadingReceipt ? "Preparing…" : "Download Receipt"}
            </Button>
          )}
        </div>
        <dl className="grid grid-cols-1 gap-2.5 text-[13.5px] sm:grid-cols-2">
          <Row label="Base Price" value={formatINR(booking.basePrice)} />
          <Row label="GST" value={formatINR(booking.gstAmount)} />
          {booking.discountAmount > 0 && <Row label="Discount" value={`−${formatINR(booking.discountAmount)}`} />}
          <Row label="Total Amount" value={formatINR(booking.amount)} />
          <Row label="Payment Status" value={booking.paymentStatus} />
        </dl>
        {booking.paymentStatus === "pending" && booking.status !== "cancelled" && (
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-warning/30 bg-warning-bg px-4 py-3.5">
            <p className="text-[13px] font-medium text-foreground">
              This booking isn&apos;t confirmed yet — complete payment to lock in your slot.
            </p>
            <Button
              size="sm"
              className="rounded-[9px]"
              disabled={isPaying}
              onClick={() => void pay()}
            >
              {isPaying ? "Processing…" : `Pay Now — ${formatINR(booking.amount)}`}
            </Button>
          </div>
        )}
      </div>

      {canHaveReport && (
        <div className="mb-6 rounded-2xl border border-border bg-white p-5 shadow-sm">
          <h3 className="mb-1.5 text-[15px] font-semibold text-foreground">Inspection Report</h3>
          {isReportLoading ? (
            <p className="text-[13.5px] text-muted-foreground">Checking report status…</p>
          ) : !report ? (
            <p className="text-[13.5px] text-muted-foreground">
              Your report is being generated — check back shortly.
            </p>
          ) : report.status === "generated" ? (
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="flex items-center gap-2 text-[13.5px] text-muted-foreground">
                <FileText className="h-4 w-4 text-primary" /> Your report {report.reportNumber} is ready.
              </p>
              <Button asChild size="sm" className="rounded-[9px]">
                <Link href={`/dashboard/reports/${report._id}`}>View Full Report</Link>
              </Button>
            </div>
          ) : report.status === "failed" ? (
            <p className="text-[13.5px] text-muted-foreground">
              We hit an issue generating your report. Our team has been notified — please contact support
              if it doesn&apos;t appear within a day.
            </p>
          ) : (
            <p className="text-[13.5px] text-muted-foreground">Your report is being generated — check back shortly.</p>
          )}
        </div>
      )}

      <div className="flex flex-wrap gap-3">
        {isActive && (
          <>
            <Button variant="outline" className="rounded-[10px]" onClick={() => setRescheduleOpen(true)}>
              Reschedule
            </Button>
            <Button
              variant="outline"
              className="rounded-[10px] border-primary text-primary hover:bg-primary/5"
              onClick={() => setCancelOpen(true)}
            >
              Cancel Booking
            </Button>
          </>
        )}
        <Button asChild variant="outline" className="rounded-[10px]">
          <Link href="/contact">Contact Support</Link>
        </Button>
      </div>

      <CancelBookingDialog
        open={cancelOpen}
        onOpenChange={setCancelOpen}
        amount={booking.amount}
        scheduledDate={booking.scheduledDate}
        scheduledTimeSlot={booking.scheduledTimeSlot}
        isCancelling={cancelBooking.isPending}
        onConfirm={handleCancelConfirm}
      />
      <RescheduleDialog
        open={rescheduleOpen}
        onOpenChange={setRescheduleOpen}
        cityId={booking.cityId._id}
        isSaving={rescheduleBooking.isPending}
        onConfirm={handleRescheduleConfirm}
      />
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between gap-3">
      <dt className="text-muted-foreground">{label}</dt>
      <dd className="text-right font-medium text-foreground">{value}</dd>
    </div>
  );
}
