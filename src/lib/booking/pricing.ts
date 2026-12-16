import type { SeatingCapacity, ServiceType } from "@/lib/store/bookingStore";

// No pricing GET endpoint exists on the backend — these mirror
// check-my-car-api's own SEATER_PRICES / SERVICE_BASE_PRICES exactly
// (src/modules/bookings/config/pricing.config.ts) so the price shown here
// is what POST /bookings will actually charge. These are final,
// all-inclusive prices — no separate GST is added anywhere in the flow.

export const SEATING_OPTIONS: readonly SeatingCapacity[] = [5, 7];

// Used car and PDI are priced by car size.
export const SEATER_PRICES: Partial<Record<ServiceType, Record<SeatingCapacity, number>>> = {
  used_car: { 5: 2000, 7: 2500 },
  pdi: { 5: 2500, 7: 3000 },
};

// Flat-priced services. Fleet has no fixed price (custom quote only).
export const SERVICE_BASE_PRICES: Partial<Record<ServiceType, number>> = {
  obd: 999,
};

export function isPricedBySeats(serviceType: ServiceType): boolean {
  return SEATER_PRICES[serviceType] !== undefined;
}

/** Price for a service + car size, or undefined when it can't be priced yet. */
export function priceFor(
  serviceType: ServiceType,
  seatingCapacity: SeatingCapacity | null
): number | undefined {
  const bySeats = SEATER_PRICES[serviceType];
  if (bySeats) return seatingCapacity ? bySeats[seatingCapacity] : undefined;
  return SERVICE_BASE_PRICES[serviceType];
}

/** "From ₹2,000" style starting price for a service, for marketing copy. */
export function startingPrice(serviceType: ServiceType): number | undefined {
  const bySeats = SEATER_PRICES[serviceType];
  return bySeats ? Math.min(...Object.values(bySeats)) : SERVICE_BASE_PRICES[serviceType];
}

export function seaterLabel(seats: SeatingCapacity): string {
  return `${seats} Seater`;
}
