"use client";

import { useQuery } from "@tanstack/react-query";
import { bookingsApi } from "@/lib/api/bookings.api";

export function useBookingQuery(bookingId: string | null) {
  return useQuery({
    queryKey: ["bookings", bookingId],
    queryFn: () => bookingsApi.getBooking(bookingId!),
    enabled: !!bookingId,
  });
}
