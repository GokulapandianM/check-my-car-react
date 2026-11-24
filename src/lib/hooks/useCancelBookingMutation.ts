"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { bookingsApi } from "@/lib/api/bookings.api";
import type { ApiError } from "@/types/api.types";
import type { CancelBookingRequest } from "@/types/booking.types";

export function useCancelBookingMutation(id: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: CancelBookingRequest) => bookingsApi.cancelBooking(id, data),
    onSuccess: (updated) => {
      queryClient.setQueryData(["bookings", id], updated);
      void queryClient.invalidateQueries({ queryKey: ["bookings"] });
      void queryClient.invalidateQueries({ queryKey: ["users", "stats"] });
      toast.success(
        updated.refundEligible
          ? "Booking cancelled — full refund initiated"
          : "Booking cancelled"
      );
    },
    onError: (err) => toast.error((err as unknown as ApiError)?.message || "Couldn't cancel booking"),
  });
}
