"use client";

import { useQuery } from "@tanstack/react-query";
import { citiesApi } from "@/lib/api/cities.api";

// Chennai-only launch: the backend excludes isComingSoon cities by
// default, and every other seeded city is now flagged isComingSoon —
// so the plain, param-less call already returns just the launched
// city/cities. Re-enabling a city later is a backend flag flip
// (isActive/isComingSoon via the admin API), not a frontend change.
export function useCitiesQuery() {
  return useQuery({
    queryKey: ["cities"],
    queryFn: () => citiesApi.getCities(),
    staleTime: 60 * 60 * 1000, // 1 hour — matches the backend's own city-list cache TTL
  });
}
