"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import toast from "react-hot-toast";
import { paymentSchema } from "@/lib/validations/booking";
import { useBookingStore } from "@/lib/store/bookingStore";
import { AuthGuard } from "@/components/auth/AuthGuard";
import { useCreateVehicleMutation } from "@/lib/hooks/useCreateVehicleMutation";
import { useCreateBookingMutation } from "@/lib/hooks/useCreateBookingMutation";
import { useRegisterFormActions } from "@/components/booking/FormActionsContext";
import { StepContainer } from "@/components/booking/StepContainer";
import { formatINR } from "@/lib/utils/currency";
import { isPricedBySeats, seaterLabel } from "@/lib/booking/pricing";
import { SERVICE_LABELS } from "@/lib/booking/service";
import { STEP_ROUTES } from "@/lib/booking/steps";
import { paymentsApi } from "@/lib/api/payments.api";
import { loadRazorpayScript, type RazorpaySuccessResponse } from "@/lib/payments/razorpay";
import type { ApiError } from "@/types/api.types";
import type { FuelType, TransmissionType } from "@/types/vehicle.types";

function formatDateLabel(iso: string): string {
  if (!iso) return "";
  return new Date(iso).toLocaleDateString("en-IN", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export default function PaymentStepPage() {
  return (
    <AuthGuard>
      <PaymentStepContent />
    </AuthGuard>
  );
}

function PaymentStepContent() {
  const router = useRouter();
  const createVehicle = useCreateVehicleMutation();
  const createBooking = useCreateBookingMutation();
  const {
    serviceType,
    seatingCapacity,
    cityId,
    city,
    address,
    brand,
    model,
    brandId,
    modelId,
    year,
    fuelType,
    transmission,
    registrationNumber,
    kmDriven,
    fullName,
    phone,
    inspectionDate,
    timeSlot,
    specialInstructions,
    basePrice,
    gstAmount,
    discount,
    addOns,
    couponCode,
    paymentMethod,
    updateField,
  } = useBookingStore();
  const [isProcessing, setIsProcessing] = useState(false);

  const vehicleSummary = brand && model && year ? `${brand} ${model} (${year})` : "—";
  const scheduleSummary =
    inspectionDate && timeSlot ? `${formatDateLabel(inspectionDate)} at ${timeSlot}` : "—";
  const contactSummary = fullName ? (phone ? `${fullName} · ${phone}` : fullName) : "—";
  // Add-ons have no backend support (no field on Booking, nothing to
  // charge them against) — the payable total only ever reflects what
  // POST /bookings will actually create, never the addon amount.
  const payableAmount = Math.max(0, basePrice - discount) + gstAmount;

  const orderLines = [
    { label: "Service", value: SERVICE_LABELS[serviceType] },
    ...(seatingCapacity ? [{ label: "Car Size", value: seaterLabel(seatingCapacity) }] : []),
    { label: "Vehicle", value: vehicleSummary },
    { label: "Location", value: city || "—" },
    { label: "Schedule", value: scheduleSummary },
    { label: "Contact", value: contactSummary },
  ];

  const handlePay = async () => {
    if (
      !brandId || !modelId || !year || !fuelType || !transmission || !cityId || !inspectionDate || !timeSlot ||
      (isPricedBySeats(serviceType) && !seatingCapacity)
    ) {
      toast.error("Some booking details are missing — please go back and complete every step.");
      return;
    }

    setIsProcessing(true);
    updateField("paymentStatus", "processing");

    try {
      const vehicle = await createVehicle.mutateAsync({
        brandId,
        modelId,
        year,
        fuelType: fuelType as FuelType,
        transmission: transmission as TransmissionType,
        registrationNumber: registrationNumber || undefined,
        odometer: kmDriven ?? undefined,
      });

      const booking = await createBooking.mutateAsync({
        vehicleId: vehicle._id,
        serviceType,
        seatingCapacity: seatingCapacity ?? undefined,
        cityId,
        date: inspectionDate,
        timeSlot,
        address,
        couponCode: couponCode || undefined,
        notes: specialInstructions || undefined,
      });

      const order = await paymentsApi.createOrder(booking._id);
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
          description: `${SERVICE_LABELS[serviceType]} Inspection`,
          prefill: {
            name: fullName || undefined,
            contact: phone || undefined,
          },
          theme: { color: "#E8333A" },
          handler: (response: RazorpaySuccessResponse) => {
            paymentsApi
              .verifyPayment({
                bookingId: booking._id,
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

      updateField("paymentStatus", "success");
      updateField("bookingId", booking._id);
      router.push(`/book/confirmation?bookingId=${booking._id}`);
    } catch (err) {
      updateField("paymentStatus", "failed");
      const message =
        (err as ApiError)?.message || (err as Error)?.message || "Payment failed. Please try again.";
      toast.error(message);
      setIsProcessing(false);
    }
  };

  useRegisterFormActions({
    onContinue: () => void handlePay(),
    onBack: () => router.push(STEP_ROUTES[3].path),
    isLoading: isProcessing,
    canContinue: paymentSchema.safeParse({ paymentMethod }).success,
    ctaLabel: `Confirm Booking — ${formatINR(payableAmount)} →`,
  });

  return (
    <StepContainer
      title="You're one step away!"
      subtitle="Confirm your details below to book your inspection."
    >
      <div className="mb-6 rounded-2xl border-[1.5px] border-border px-[22px] py-5">
        <h3 className="mb-3.5 text-[15px] font-semibold text-foreground">Order Summary</h3>
        {orderLines.map((line) => (
          <div key={line.label} className="flex justify-between gap-4 py-[7px] text-[13.5px]">
            <span className="text-muted-foreground">{line.label}</span>
            <span className="text-right font-medium text-foreground">{line.value}</span>
          </div>
        ))}
        <div className="mt-1.5 flex items-center justify-between border-t border-border pt-[13px]">
          <span className="text-base font-bold text-foreground">Total</span>
          <span className="font-heading text-[23px] font-bold text-primary">
            {formatINR(payableAmount)}
          </span>
        </div>
        {addOns.length > 0 && (
          <p className="mt-2 text-[12px] text-muted-foreground">
            Add-ons ({addOns.map((a) => a.name).join(", ")}) aren&apos;t available for online booking
            yet and won&apos;t be charged.
          </p>
        )}
      </div>

      <label className="mb-3 block text-[13.5px] font-semibold text-foreground">
        Payment
      </label>
      <div className="mb-[22px] rounded-2xl border-[1.5px] border-primary bg-primary/[0.03] px-6 py-6 text-center">
        <div className="mb-2 flex items-center justify-center gap-2 text-[14.5px] font-semibold text-foreground">
          🔒 Secure payment via Razorpay
        </div>
        <p className="text-[12.5px] text-muted-foreground">
          Pay by UPI, card, or netbanking — Razorpay&apos;s checkout opens when you confirm below.
        </p>
      </div>

      <div className="mb-2 flex items-center gap-2 text-[13px] text-muted-foreground">
        🔒 Your booking is confirmed once payment succeeds.
      </div>
      <p className="text-xs text-muted-foreground">
        By confirming, you agree to our{" "}
        <Link href="/refund-policy" className="underline">
          refund policy
        </Link>
        .
      </p>
    </StepContainer>
  );
}
