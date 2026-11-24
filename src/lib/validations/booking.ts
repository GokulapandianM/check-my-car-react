import { z } from "zod";

const currentYear = new Date().getFullYear();

export const locationSchema = z.object({
  city: z.string().min(1, "Please select a city"),
  address: z.string().min(10, "Please enter your full address (at least 10 characters)"),
  pincode: z.string().regex(/^\d{6}$/, "Pincode must be exactly 6 digits"),
});
export type LocationFormValues = z.infer<typeof locationSchema>;

export const vehicleSchema = z.object({
  brand: z.string().min(1, "Please select a brand"),
  model: z.string().min(1, "Please select a model"),
  year: z
    .number({ error: "Please select the year" })
    .int()
    .min(2000, "Year must be 2000 or later")
    .max(currentYear, `Year cannot be later than ${currentYear}`),
  // Lowercase, no "AMT" — matches the backend's real FuelType/
  // TransmissionType enums (check-my-car-api/src/common/enums/vehicle.enum.ts).
  fuelType: z.enum(["petrol", "diesel", "cng", "electric", "hybrid"], {
    error: "Please select a fuel type",
  }),
  transmission: z.enum(["manual", "automatic"], {
    error: "Please select a transmission type",
  }),
});
export type VehicleFormValues = z.infer<typeof vehicleSchema>;

export const pricingSchema = z.object({
  serviceType: z.enum(["used_car", "pdi", "obd", "fleet"], {
    error: "Please select a service type",
  }),
});
export type PricingFormValues = z.infer<typeof pricingSchema>;

export const indianPhoneRegex = /^[6-9]\d{9}$/;

// fullName/phone/email are no longer free-text here — booking requires a
// real logged-in account (no guest/anonymous booking or OTP-verify-then-
// book path exists on the backend), so this step just displays the
// authenticated profile read-only and only the terms checkbox needs
// validating.
export const infoSchema = z.object({
  agreedToTerms: z.literal(true, {
    error: "You must agree to the Terms of Service & Privacy Policy",
  }),
});
export type InfoFormValues = z.infer<typeof infoSchema>;

export const scheduleSchema = z.object({
  inspectionDate: z
    .string()
    .min(1, "Please select an inspection date")
    .refine((value) => {
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      return new Date(value) >= today;
    }, "Inspection date cannot be in the past"),
  timeSlot: z.string().min(1, "Please select a time slot"),
});
export type ScheduleFormValues = z.infer<typeof scheduleSchema>;

export const paymentSchema = z.object({
  paymentMethod: z.string().min(1, "Please select a payment method"),
});
export type PaymentFormValues = z.infer<typeof paymentSchema>;
