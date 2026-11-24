"use client";

import { useMutation } from "@tanstack/react-query";
import { couponsApi } from "@/lib/api/coupons.api";
import type { ValidateCouponRequest } from "@/types/coupon.types";

// Always resolves (the endpoint returns 201 whether the code is valid or
// not — check `result.valid`) unless the request itself fails (network,
// or 401 if the user isn't logged in — CouponsController is JWT-gated).
export function useValidateCouponMutation() {
  return useMutation({
    mutationFn: (data: ValidateCouponRequest) => couponsApi.validate(data),
  });
}
