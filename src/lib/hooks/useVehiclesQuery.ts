"use client";

import { useQuery } from "@tanstack/react-query";
import { useAuthStore } from "@/lib/store/authStore";
import { vehiclesApi } from "@/lib/api/vehicles.api";

export function useVehiclesQuery() {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);

  return useQuery({
    queryKey: ["vehicles"],
    queryFn: () => vehiclesApi.getVehicles(),
    enabled: isAuthenticated,
  });
}
