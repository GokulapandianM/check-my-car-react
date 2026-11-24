"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { usersApi } from "@/lib/api/users.api";
import type { ApiError } from "@/types/api.types";
import type { NotificationPreferences } from "@/types/auth.types";

export function useUpdateNotificationPreferencesMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: Partial<NotificationPreferences>) => usersApi.updateNotificationPreferences(data),
    onSuccess: (updated) => {
      queryClient.setQueryData(["users", "notification-preferences"], updated);
    },
    onError: (err) => toast.error((err as unknown as ApiError)?.message || "Couldn't update preferences"),
  });
}
