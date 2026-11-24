import { apiClient } from "./client";
import type {
  AuthResponse,
  AuthUser,
  ChangePasswordRequest,
  LoginRequest,
  RefreshResponse,
  RegisterRequest,
  SendOtpRequest,
} from "@/types/auth.types";

export const authApi = {
  register: (data: RegisterRequest): Promise<AuthResponse> =>
    apiClient.post("/auth/register", data),

  login: (data: LoginRequest): Promise<AuthResponse> => apiClient.post("/auth/login", data),

  logout: (): Promise<void> => apiClient.post("/auth/logout"),

  refresh: (refreshToken: string): Promise<RefreshResponse> =>
    apiClient.post("/auth/refresh", { refreshToken }),

  me: (): Promise<{ user: AuthUser }> => apiClient.get("/auth/me"),

  // Revokes all sessions server-side — the caller is expected to clear
  // local auth state and redirect to login afterward.
  changePassword: (data: ChangePasswordRequest): Promise<void> =>
    apiClient.post("/auth/change-password", data),

  sendOtp: (data: SendOtpRequest): Promise<{ message: string; expiresIn: number }> =>
    apiClient.post("/auth/send-otp", data),
};
