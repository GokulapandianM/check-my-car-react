"use client";

import { useMutation } from "@tanstack/react-query";
import { bookingsApi } from "@/lib/api/bookings.api";

export function useCreateBookingMutation() {
  return useMutation({
    mutationFn: bookingsApi.createBooking,
  });
}
