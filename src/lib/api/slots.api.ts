import { apiClient } from "./client";
import type { AvailableDateResult, AvailableSlotsResult } from "@/types/slot.types";

export const slotsApi = {
  getAvailableSlots: (cityId: string, date: string): Promise<AvailableSlotsResult> =>
    apiClient.get("/slots/available", { params: { cityId, date } }),

  getAvailableDates: (
    cityId: string,
    from: string,
    to: string
  ): Promise<AvailableDateResult[]> =>
    apiClient.get("/slots/available-dates", { params: { cityId, from, to } }),
};
