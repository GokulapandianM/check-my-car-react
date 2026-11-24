"use client";

import { useQuery } from "@tanstack/react-query";
import { useAuthStore } from "@/lib/store/authStore";
import { usersApi } from "@/lib/api/users.api";

export function useUserStats() {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);

  return useQuery({
    queryKey: ["users", "stats"],
    queryFn: () => usersApi.getStats(),
    enabled: isAuthenticated,
  });
}
