"use client";

import { useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { paymentsApi } from "@/lib/api/payments.api";
import { loadRazorpayScript, type RazorpaySuccessResponse } from "@/lib/payments/razorpay";
import { useAuth } from "./useAuth";
import type { ApiError } from "@/types/api.types";

// Same create-order -> checkout -> verify flow as the booking flow's
// Payment step (src/app/book/(form)/payment/page.tsx), reused here so a
// booking left unpaid (checkout dismissed, payment failed, etc.) can be
// paid for later from its detail page instead of being stuck forever.
export function usePayForBooking(bookingId: string) {
  const queryClient = useQueryClient();
  const { user } = useAuth();
  const [isProcessing, setIsProcessing] = useState(false);

  const pay = async () => {
    setIsProcessing(true);
    try {
      const order = await paymentsApi.createOrder(bookingId);
      await loadRazorpayScript();
      const RazorpayCtor = window.Razorpay;
      if (!RazorpayCtor) {
        throw new Error("Couldn't load Razorpay checkout — check your connection and try again.");
      }

      await new Promise<void>((resolve, reject) => {
        const checkout = new RazorpayCtor({
          key: order.keyId,
          amount: order.amount,
          currency: order.currency,
          order_id: order.orderId,
          name: "Check My Car",
          description: "Inspection Payment",
          prefill: {
            name: user?.fullName || undefined,
            contact: user?.phone || undefined,
          },
          theme: { color: "#E8333A" },
          handler: (response: RazorpaySuccessResponse) => {
            paymentsApi
              .verifyPayment({
                bookingId,
                razorpayOrderId: response.razorpay_order_id,
                razorpayPaymentId: response.razorpay_payment_id,
                razorpaySignature: response.razorpay_signature,
              })
              .then(() => resolve())
              .catch(reject);
          },
          modal: {
            ondismiss: () => reject(new Error("Payment was cancelled.")),
          },
        });
        checkout.open();
      });

      await queryClient.invalidateQueries({ queryKey: ["bookings", bookingId] });
      toast.success("Payment successful!");
    } catch (err) {
      const message =
        (err as ApiError)?.message || (err as Error)?.message || "Payment failed. Please try again.";
      toast.error(message);
    } finally {
      setIsProcessing(false);
    }
  };

  return { pay, isProcessing };
}
