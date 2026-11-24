import { apiClient } from "./client";
import type { CreateVehicleRequest, UpdateVehicleRequest, Vehicle } from "@/types/vehicle.types";

export const vehiclesApi = {
  getVehicles: (): Promise<Vehicle[]> => apiClient.get("/vehicles"),

  createVehicle: (data: CreateVehicleRequest): Promise<Vehicle> =>
    apiClient.post("/vehicles", data),

  updateVehicle: (id: string, data: UpdateVehicleRequest): Promise<Vehicle> =>
    apiClient.patch(`/vehicles/${id}`, data),

  deleteVehicle: (id: string): Promise<{ success: boolean; message: string }> =>
    apiClient.delete(`/vehicles/${id}`),
};
