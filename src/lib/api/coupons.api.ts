import { apiClient } from "./client";
import type { CouponValidation, ValidateCouponRequest } from "@/types/coupon.types";

// Requires auth — CouponsController is JWT-protected, so the pricing
// step needs the user logged in before a coupon can be validated.
export const couponsApi = {
  validate: (data: ValidateCouponRequest): Promise<CouponValidation> =>
    apiClient.post("/coupons/validate", data),
};
