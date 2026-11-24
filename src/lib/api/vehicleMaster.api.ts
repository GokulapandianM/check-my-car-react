import { apiClient } from "./client";
import type { Brand, VehicleModel } from "@/types/vehicle.types";

export const vehicleMasterApi = {
  getBrands: (): Promise<Brand[]> => apiClient.get("/vehicle-master/brands"),

  getModels: (brandId: string): Promise<VehicleModel[]> =>
    apiClient.get(`/vehicle-master/brands/${brandId}/models`),

  getYears: (modelId: string): Promise<{ years: number[] }> =>
    apiClient.get(`/vehicle-master/models/${modelId}/years`),
};
