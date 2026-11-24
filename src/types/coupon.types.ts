import type { ServiceType } from "./booking.types";

export interface ValidateCouponRequest {
  code: string;
  orderAmount: number;
  serviceType: ServiceType;
  cityId?: string;
}

// Always a real HTTP 201 on the backend — check `valid`, not the status
// code, to know whether the code actually applied.
export interface CouponValidation {
  valid: boolean;
  discountAmount: number;
  finalAmount: number;
  message: string;
}

export type DiscountType = "percentage" | "flat";

export interface Coupon {
  _id: string;
  code: string;
  description: string;
  discountType: DiscountType;
  discountValue: number;
  maxDiscountAmount?: number;
  minOrderAmount: number;
  applicableServices: ServiceType[];
  applicableCities: string[];
  usageLimit?: number;
  usagePerUser?: number;
  currentUsage: number;
  validFrom: string;
  validUntil: string;
  isActive: boolean;
  isFirstTimeOnly: boolean;
}
