"use client";

import { useQuery } from "@tanstack/react-query";
import { useAuthStore } from "@/lib/store/authStore";
import { usersApi } from "@/lib/api/users.api";

export function useNotificationPreferencesQuery() {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);

  return useQuery({
    queryKey: ["users", "notification-preferences"],
    queryFn: () => usersApi.getNotificationPreferences(),
    enabled: isAuthenticated,
  });
}
