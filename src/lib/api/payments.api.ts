import { apiClient } from "./client";

export interface CreateOrderResponse {
  orderId: string;
  amount: number;
  currency: string;
  keyId: string;
}

export interface VerifyPaymentRequest {
  bookingId: string;
  razorpayOrderId: string;
  razorpayPaymentId: string;
  razorpaySignature: string;
}

export const paymentsApi = {
  createOrder: (bookingId: string): Promise<CreateOrderResponse> =>
    apiClient.post("/payments/orders", { bookingId }),

  verifyPayment: (data: VerifyPaymentRequest): Promise<{ success: boolean }> =>
    apiClient.post("/payments/verify", data),
};
