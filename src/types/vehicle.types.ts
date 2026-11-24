export type FuelType = "petrol" | "diesel" | "cng" | "electric" | "hybrid";
export type TransmissionType = "manual" | "automatic";
export type BrandCategory = "mass_market" | "premium" | "luxury" | "commercial";
export type VehicleBodyCategory =
  | "hatchback"
  | "sedan"
  | "suv"
  | "muv"
  | "coupe"
  | "convertible";

export interface Brand {
  _id: string;
  name: string;
  slug: string;
  logoUrl?: string;
  country: string;
  isActive: boolean;
  displayOrder: number;
  category: BrandCategory;
}

export interface VehicleModel {
  _id: string;
  brandId: string;
  name: string;
  slug: string;
  category: VehicleBodyCategory;
  fuelTypes: FuelType[];
  transmissionTypes: TransmissionType[];
  yearsAvailable: { from: number; to: number };
  isActive: boolean;
}

// A saved vehicle (POST /vehicles). brandId/modelId come back populated
// with a subset of Brand/VehicleModel fields, not just raw ids.
export interface Vehicle {
  _id: string;
  owner: string;
  brandId: Pick<Brand, "_id" | "name" | "slug" | "logoUrl">;
  modelId: Pick<VehicleModel, "_id" | "name" | "slug" | "category">;
  year: number;
  variant?: string;
  fuelType: FuelType;
  transmissionType: TransmissionType;
  color?: string;
  registrationNumber?: string;
  vin?: string;
  odometer?: number;
  createdAt: string;
  updatedAt: string;
}

export interface CreateVehicleRequest {
  brandId: string;
  modelId: string;
  year: number;
  variant?: string;
  fuelType: FuelType;
  transmission: TransmissionType;
  color?: string;
  registrationNumber?: string;
  vin?: string;
  odometer?: number;
}

export type UpdateVehicleRequest = Partial<CreateVehicleRequest>;
