"use client";

import { useQuery, keepPreviousData } from "@tanstack/react-query";
import { useAuthStore } from "@/lib/store/authStore";
import { bookingsApi } from "@/lib/api/bookings.api";
import type { ListBookingsParams } from "@/types/booking.types";

export function useBookingsQuery(params?: ListBookingsParams) {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);

  return useQuery({
    queryKey: ["bookings", params],
    queryFn: () => bookingsApi.getBookings(params),
    enabled: isAuthenticated,
    placeholderData: keepPreviousData,
  });
}
