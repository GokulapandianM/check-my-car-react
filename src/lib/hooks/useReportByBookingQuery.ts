"use client";

import { useQuery } from "@tanstack/react-query";
import { reportsApi } from "@/lib/api/reports.api";
import type { ApiError } from "@/types/api.types";

// Used by the booking detail page to decide whether/how to show a "View
// Report" link. A 404 here just means no report exists yet (inspection
// not submitted, or PDF still generating) — not a real error, so the
// caller should treat `isError` as "nothing to show" rather than retry.
export function useReportByBookingQuery(bookingId: string | null, enabled: boolean) {
  return useQuery({
    queryKey: ["reports", "by-booking", bookingId],
    queryFn: () => reportsApi.getByBooking(bookingId!),
    enabled: !!bookingId && enabled,
    retry: (failureCount, error) =>
      (error as unknown as ApiError)?.statusCode !== 404 && failureCount < 1,
  });
}
