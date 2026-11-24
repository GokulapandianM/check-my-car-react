"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { bookingsApi } from "@/lib/api/bookings.api";
import type { ApiError } from "@/types/api.types";
import type { RescheduleBookingRequest } from "@/types/booking.types";

export function useRescheduleBookingMutation(id: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: RescheduleBookingRequest) => bookingsApi.rescheduleBooking(id, data),
    onSuccess: (updated) => {
      queryClient.setQueryData(["bookings", id], updated);
      void queryClient.invalidateQueries({ queryKey: ["bookings"] });
      toast.success("Booking rescheduled");
    },
    onError: (err) => toast.error((err as unknown as ApiError)?.message || "Couldn't reschedule booking"),
  });
}
