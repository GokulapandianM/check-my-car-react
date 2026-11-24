import { apiClient } from "./client";
import type { PaginatedResponse } from "@/types/api.types";
import type {
  Booking,
  CancelBookingRequest,
  CreateBookingRequest,
  ListBookingsParams,
  RescheduleBookingRequest,
} from "@/types/booking.types";

export const bookingsApi = {
  createBooking: (data: CreateBookingRequest): Promise<Booking> =>
    apiClient.post("/bookings", data),

  getBookings: (params?: ListBookingsParams): Promise<PaginatedResponse<Booking>> =>
    apiClient.get("/bookings", { params }),

  getBooking: (id: string): Promise<Booking> => apiClient.get(`/bookings/${id}`),

  cancelBooking: (id: string, data: CancelBookingRequest): Promise<Booking> =>
    apiClient.patch(`/bookings/${id}/cancel`, data),

  rescheduleBooking: (id: string, data: RescheduleBookingRequest): Promise<Booking> =>
    apiClient.patch(`/bookings/${id}/reschedule`, data),
};
