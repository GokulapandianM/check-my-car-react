export interface GeoCoordinates {
  lat: number;
  lng: number;
}

export interface City {
  _id: string;
  name: string;
  slug: string;
  state: string;
  country: string;
  isActive: boolean;
  isComingSoon: boolean;
  serviceRadius: number;
  centerCoordinates?: GeoCoordinates;
  pincodes: string[];
  basePriceMultiplier: number;
  inspectorCount: number;
  totalBookings: number;
  maxBookingsPerSlot?: number;
  launchedAt: string | null;
  createdAt: string;
  updatedAt: string;
}

// GET /cities/check-serviceability — note the matched city uses `id`,
// not `_id` (ServiceabilityResult on the backend builds a fresh object,
// it isn't the raw City document).
export interface ServiceabilityResult {
  isServiceable: boolean;
  city: { id: string; name: string; slug: string } | null;
  nearestInspectorDistance: number | null;
}
