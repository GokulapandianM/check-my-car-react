"use client";

import { useQuery } from "@tanstack/react-query";
import { slotsApi } from "@/lib/api/slots.api";

export function useSlotsQuery(cityId: string | null, date: string | null) {
  return useQuery({
    queryKey: ["slots", cityId, date],
    queryFn: () => slotsApi.getAvailableSlots(cityId!, date!),
    enabled: !!cityId && !!date,
    staleTime: 5 * 60 * 1000, // 5 minutes — matches the backend's own slot cache TTL
  });
}
