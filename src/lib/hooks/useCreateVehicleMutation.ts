"use client";

import { useMutation } from "@tanstack/react-query";
import { vehiclesApi } from "@/lib/api/vehicles.api";

// Every booking's vehicleId must reference an already-saved Vehicle —
// there's no way to submit inline vehicle details as part of booking
// creation, so this always runs first regardless of any "save to
// profile" preference (the backend has no ephemeral-vehicle concept).
export function useCreateVehicleMutation() {
  return useMutation({
    mutationFn: vehiclesApi.createVehicle,
  });
}
