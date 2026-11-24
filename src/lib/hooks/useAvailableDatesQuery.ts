"use client";

import { useQuery } from "@tanstack/react-query";
import { slotsApi } from "@/lib/api/slots.api";

// Powers the date scroller's "grey out fully-booked days" — real spot
// availability instead of the old mock's two hardcoded fake-blocked offsets.
export function useAvailableDatesQuery(cityId: string | null, from: string, to: string) {
  return useQuery({
    queryKey: ["slots", "available-dates", cityId, from, to],
    queryFn: () => slotsApi.getAvailableDates(cityId!, from, to),
    enabled: !!cityId,
    staleTime: 5 * 60 * 1000,
  });
}
