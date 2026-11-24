import type { ServiceType } from "@/lib/store/bookingStore";

// No pricing GET endpoint exists on the backend — these mirror
// check-my-car-api's own SERVICE_BASE_PRICES exactly (src/modules/
// bookings/config/pricing.config.ts) so the estimate shown here matches
// what POST /bookings will actually charge. used_car has no entry here:
// its price comes from the Pricing step's own USED_CAR_PACKAGES tiers
// instead (the backend charges per-tier too, via packageTier). Fleet has
// no fixed price there (real quote only) and is intentionally absent
// here too. These are final, all-inclusive prices — no separate GST is
// added on top anywhere in the booking flow.
export const SERVICE_BASE_PRICES: Partial<Record<ServiceType, number>> = {
  pdi: 2500,
  obd: 999,
};
