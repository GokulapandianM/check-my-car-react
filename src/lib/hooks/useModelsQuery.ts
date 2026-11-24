"use client";

import { useQuery } from "@tanstack/react-query";
import { vehicleMasterApi } from "@/lib/api/vehicleMaster.api";

export function useModelsQuery(brandId: string | null) {
  return useQuery({
    queryKey: ["models", brandId],
    queryFn: () => vehicleMasterApi.getModels(brandId!),
    enabled: !!brandId,
    staleTime: 24 * 60 * 60 * 1000,
  });
}
