"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { vehiclesApi } from "@/lib/api/vehicles.api";

export function useAddVehicleMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: vehiclesApi.createVehicle,
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ["vehicles"] });
    },
  });
}
