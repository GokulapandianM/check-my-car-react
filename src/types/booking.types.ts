import type { Vehicle } from "./vehicle.types";
import type { City } from "./city.types";

export type ServiceType = "used_car" | "pdi" | "obd" | "fleet";

export type BookingStatus =
  | "pending"
  | "confirmed"
  | "assigned"
  | "in_progress"
  | "review"
  | "completed"
  | "cancelled";

export type PaymentStatus = "pending" | "paid" | "refunded" | "failed";

// POST /bookings — flat, no nested vehicle/location/schedule/addOns.
// `vehicleId` must reference an already-saved Vehicle (POST /vehicles
// first). There is no inline-vehicle-details or guest-checkout path.
// seatingCapacity is required by the backend for used_car and pdi (both
// are priced by car size) and ignored otherwise.
export interface CreateBookingRequest {
  vehicleId: string;
  serviceType: ServiceType;
  seatingCapacity?: 5 | 7;
  cityId: string;
  date: string; // YYYY-MM-DD
  timeSlot: string; // "08:00"
  address: string;
  couponCode?: string;
  notes?: string;
}

export interface RescheduleBookingRequest {
  date: string;
  timeSlot: string;
}

export interface CancelBookingRequest {
  reason?: string;
}

// Populated shape as returned by create/get/list — vehicle and cityId
// come back as populated objects, not raw ids.
export interface Booking {
  _id: string;
  bookingId: string; // human-readable ref, e.g. "CMC-A1B2C3D4"
  customer: string;
  vehicle: Vehicle;
  inspector: { _id: string; fullName: string; email: string; phone: string } | null;
  serviceType: ServiceType;
  status: BookingStatus;
  scheduledDate: string;
  scheduledTimeSlot: string;
  address: string;
  cityId: Pick<City, "_id" | "name" | "slug" | "state">;
  basePrice: number;
  discountAmount: number;
  gstAmount: number;
  amount: number;
  couponCode?: string;
  paymentStatus: PaymentStatus;
  notes?: string;
  adminNotes?: string;
  rescheduleCount: number;
  cancelledAt: string | null;
  cancellationReason?: string;
  refundEligible: boolean | null;
  refundAmount: number | null;
  createdAt: string;
  updatedAt: string;
}

export interface ListBookingsParams {
  status?: BookingStatus;
  page?: number;
  limit?: number;
}
