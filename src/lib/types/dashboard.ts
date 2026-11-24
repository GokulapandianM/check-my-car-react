export interface DashboardUser {
  name: string;
  email: string;
  initials: string;
  avatarUrl?: string;
  verified: boolean;
}

export type BookingStatus = "pending" | "confirmed" | "in_progress" | "completed" | "cancelled";

export interface Booking {
  id: string;
  vehicle: string;
  service: string;
  date: string;
  time: string;
  status: BookingStatus;
  inspector: string;
  price: number;
}

export interface BookingDetailVehicle {
  make: string;
  model: string;
  year: number;
  fuelType: string;
  transmission: string;
  registration: string;
}

export interface BookingDetailLocation {
  address: string;
  city: string;
  lat: number;
  lng: number;
}

export interface BookingDetailInspector {
  name: string;
  experienceYears: number;
  rating: number;
  phone: string;
}

export interface BookingDetailPayment {
  amount: number;
  method: string;
  transactionId: string;
  date: string;
  refunded?: boolean;
}

export interface BookingDetail extends Booking {
  vehicleDetails: BookingDetailVehicle;
  location: BookingDetailLocation;
  addOns: string[];
  inspectorDetails: BookingDetailInspector | null;
  payment: BookingDetailPayment;
  reportId: string | null;
}

export interface Vehicle {
  id: string;
  make: string;
  model: string;
  year: number;
  registration: string;
  fuelType: string;
  transmission: string;
  odometer?: number;
  color?: string;
  vin?: string;
}

export type VehicleInput = Omit<Vehicle, "id">;

export type PaymentStatus = "successful" | "failed" | "refunded";

export interface Payment {
  id: string;
  date: string;
  bookingId: string;
  description: string;
  amount: number;
  method: string;
  status: PaymentStatus;
}

export type AddressLabel = "Home" | "Work" | "Other";

export interface Address {
  id: string;
  label: AddressLabel;
  line: string;
  city: string;
  pincode: string;
  isDefault: boolean;
}

export interface NotificationPreferences {
  email: boolean;
  sms: boolean;
  whatsapp: boolean;
  push: boolean;
  marketing: boolean;
}
