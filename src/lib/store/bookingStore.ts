import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

export interface AddOn {
  id: string;
  name: string;
  price: number;
}

export type ServiceType = "used_car" | "pdi" | "obd" | "fleet";
// Car size — used car and PDI are priced by it (see lib/booking/pricing).
export type SeatingCapacity = 5 | 7;
export type UserType = "buyer" | "seller" | null;
export type PaymentStatus = "pending" | "processing" | "success" | "failed";

interface BookingData {
  // Meta
  currentStep: number;
  bookingId: string | null;

  // Step 1: Location
  city: string; // display name — real backend calls (slots, bookings) need cityId below
  cityId: string;
  address: string;
  landmark: string;

  // Step 2: Car Details
  brand: string; // display name — real backend calls need brandId/modelId below
  brandId: string;
  model: string;
  modelId: string;
  year: number | null;
  fuelType: string;
  transmission: string;
  registrationNumber: string;
  kmDriven: number | null;
  seatingCapacity: SeatingCapacity | null;

  // Step 3: Pricing
  serviceType: ServiceType; // chosen in step 1 (pre-selected from ?service=)
  basePrice: number;
  gstAmount: number;
  addOns: AddOn[];
  couponCode: string;
  discount: number;
  totalPrice: number;

  // Step 4: Customer Info
  fullName: string;
  phone: string;
  email: string;
  userType: UserType;
  isPhoneVerified: boolean;
  agreedToTerms: boolean;
  whatsappUpdates: boolean;

  // Step 5: Schedule
  inspectionDate: string;
  timeSlot: string;
  specialInstructions: string;

  // Step 6: Payment
  paymentMethod: string;
  paymentStatus: PaymentStatus;
}

interface BookingActions {
  setStep: (step: number) => void;
  updateField: <K extends keyof BookingData>(field: K, value: BookingData[K]) => void;
  addAddon: (addon: AddOn) => void;
  removeAddon: (id: string) => void;
  applyCoupon: (code: string, discount: number) => void;
  calculateTotal: () => void;
  resetBooking: () => void;
}

export type BookingState = BookingData & BookingActions;

const initialData: BookingData = {
  currentStep: 1,
  bookingId: null,

  city: "",
  cityId: "",
  address: "",
  landmark: "",

  brand: "",
  brandId: "",
  model: "",
  modelId: "",
  year: null,
  fuelType: "",
  transmission: "",
  registrationNumber: "",
  kmDriven: 50000,
  seatingCapacity: null,

  serviceType: "used_car",
  basePrice: 0,
  gstAmount: 0,
  addOns: [],
  couponCode: "",
  discount: 0,
  totalPrice: 0,

  fullName: "",
  phone: "",
  email: "",
  userType: null,
  isPhoneVerified: false,
  agreedToTerms: false,
  whatsappUpdates: false,

  inspectionDate: "",
  timeSlot: "",
  specialInstructions: "",

  paymentMethod: "upi",
  paymentStatus: "pending",
};

const noopStorage = {
  getItem: () => null,
  setItem: () => {},
  removeItem: () => {},
};

export const useBookingStore = create<BookingState>()(
  persist(
    (set, get) => ({
      ...initialData,

      setStep: (step) => set({ currentStep: step }),

      updateField: (field, value) => set({ [field]: value } as unknown as Partial<BookingState>),

      addAddon: (addon) => {
        set((state) => ({
          addOns: state.addOns.some((a) => a.id === addon.id)
            ? state.addOns
            : [...state.addOns, addon],
        }));
        get().calculateTotal();
      },

      removeAddon: (id) => {
        set((state) => ({ addOns: state.addOns.filter((a) => a.id !== id) }));
        get().calculateTotal();
      },

      applyCoupon: (code, discount) => {
        set({ couponCode: code, discount });
        get().calculateTotal();
      },

      // Mirrors the real backend's exact formula (BookingPricingService.
      // compute): GST is 18% of the POST-discount taxable value, not the
      // full base — so gstAmount itself must be recomputed here whenever
      // discount changes, not stored independently. Add-ons are a
      // frontend-only concept layered on top for display; the real
      // booking has no add-ons field.
      calculateTotal: () => {
        const { basePrice, addOns, discount } = get();
        const addonTotal = addOns.reduce((sum, addon) => sum + addon.price, 0);
        const taxable = Math.max(0, basePrice - discount);
        const gstAmount = Math.round(taxable * 0.18 * 100) / 100;
        set({ gstAmount, totalPrice: taxable + gstAmount + addonTotal });
      },

      resetBooking: () => set({ ...initialData }),
    }),
    {
      name: "cmc-booking-storage",
      storage: createJSONStorage(() =>
        typeof window !== "undefined" ? window.sessionStorage : noopStorage
      ),
    }
  )
);
