import { apiClient } from "./client";
import type { City, ServiceabilityResult } from "@/types/city.types";

export interface ListCitiesParams {
  isActive?: boolean;
  includeComingSoon?: boolean;
}

export const citiesApi = {
  // Defaults on the backend exclude coming-soon cities entirely — the
  // Location step wants both (active ones selectable, coming-soon ones
  // shown disabled), so it passes includeComingSoon: true explicitly.
  getCities: (params?: ListCitiesParams): Promise<City[]> =>
    apiClient.get("/cities", { params }),

  checkServiceability: (pincode: string): Promise<ServiceabilityResult> =>
    apiClient.get("/cities/check-serviceability", { params: { pincode } }),
};
