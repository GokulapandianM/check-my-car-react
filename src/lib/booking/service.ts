import type { ServiceType } from "@/lib/store/bookingStore";

export const SERVICE_LABELS: Record<ServiceType, string> = {
  used_car: "Used Car Inspection (UCI)",
  pdi: "New Car PDI",
  obd: "OBD Diagnostics",
  fleet: "Fleet Inspection",
};
