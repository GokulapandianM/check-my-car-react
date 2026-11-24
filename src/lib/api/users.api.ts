import { apiClient } from "./client";
import type {
  DeleteAccountRequest,
  NotificationPreferences,
  UpdateEmailRequest,
  UpdatePhoneRequest,
  UpdateProfileRequest,
  UserProfile,
} from "@/types/auth.types";
import type { UserStats } from "@/types/stats.types";

export const usersApi = {
  getProfile: (): Promise<UserProfile> => apiClient.get("/users/profile"),

  updateProfile: (data: UpdateProfileRequest): Promise<UserProfile> =>
    apiClient.patch("/users/profile", data),

  updateEmail: (data: UpdateEmailRequest): Promise<UserProfile> =>
    apiClient.post("/users/update-email", data),

  updatePhone: (data: UpdatePhoneRequest): Promise<UserProfile> =>
    apiClient.post("/users/update-phone", data),

  deleteAccount: (data: DeleteAccountRequest): Promise<{ success: boolean; message: string }> =>
    apiClient.delete("/users/profile", { data }),

  getNotificationPreferences: (): Promise<NotificationPreferences> =>
    apiClient.get("/users/notification-preferences"),

  updateNotificationPreferences: (
    data: Partial<NotificationPreferences>
  ): Promise<NotificationPreferences> => apiClient.patch("/users/notification-preferences", data),

  getStats: (): Promise<UserStats> => apiClient.get("/users/stats"),
};
