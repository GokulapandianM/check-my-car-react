"use client";

import { useQuery } from "@tanstack/react-query";
import { vehicleMasterApi } from "@/lib/api/vehicleMaster.api";

export function useBrandsQuery() {
  return useQuery({
    queryKey: ["brands"],
    queryFn: () => vehicleMasterApi.getBrands(),
    staleTime: 24 * 60 * 60 * 1000, // 24 hours — reference data, barely changes
  });
}
