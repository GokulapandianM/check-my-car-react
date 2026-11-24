"use client";

import { useState } from "react";
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { formatINR } from "@/lib/utils/currency";

interface CancelBookingDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  amount: number;
  scheduledDate: string;
  scheduledTimeSlot: string;
  isCancelling: boolean;
  onConfirm: (reason: string) => void;
}

// Mirrors the backend's real cancellation policy exactly (BookingsService:
// CANCELLATION_FREE_WINDOW_HOURS=24, CANCELLATION_FEE_PERCENT=20) — this
// is a preview computed the same way, the actual refund is decided
// server-side at cancel time.
function estimateRefund(amount: number, scheduledDate: string, scheduledTimeSlot: string) {
  const slotDateTime = new Date(`${scheduledDate.slice(0, 10)}T${scheduledTimeSlot}:00`);
  const hoursUntil = (slotDateTime.getTime() - Date.now()) / (60 * 60 * 1000);
  const refundEligible = hoursUntil >= 24;
  return { refundEligible, refundAmount: refundEligible ? amount : Math.round(amount * 0.8 * 100) / 100 };
}

export function CancelBookingDialog({
  open,
  onOpenChange,
  amount,
  scheduledDate,
  scheduledTimeSlot,
  isCancelling,
  onConfirm,
}: CancelBookingDialogProps) {
  const [reason, setReason] = useState("");
  const { refundEligible, refundAmount } = estimateRefund(amount, scheduledDate, scheduledTimeSlot);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>Cancel this booking?</DialogTitle>
        </DialogHeader>
        <p className="text-sm text-muted-foreground">
          {refundEligible ? (
            <>
              Free cancellation up to 24 hours before your slot — you&apos;ll receive a full refund of{" "}
              <strong className="text-foreground">{formatINR(refundAmount)}</strong>.
            </>
          ) : (
            <>
              This is inside the 24-hour free cancellation window, so a 20% fee applies — you&apos;ll
              receive <strong className="text-foreground">{formatINR(refundAmount)}</strong> back.
            </>
          )}{" "}
          This cannot be undone.
        </p>
        <Textarea
          value={reason}
          onChange={(e) => setReason(e.target.value)}
          placeholder="Reason for cancelling (optional)"
          className="min-h-[70px] rounded-[10px]"
        />
        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)} disabled={isCancelling}>
            Keep Booking
          </Button>
          <Button variant="destructive" onClick={() => onConfirm(reason)} disabled={isCancelling}>
            {isCancelling ? "Cancelling…" : "Yes, Cancel Booking"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
