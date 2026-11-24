"use client";

import { useQuery } from "@tanstack/react-query";
import { useAuthStore } from "@/lib/store/authStore";
import { usersApi } from "@/lib/api/users.api";

/** Only enabled once authenticated — the dashboard shell's own auth check owns the unauthenticated case. */
export function useUser() {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);

  return useQuery({
    queryKey: ["users", "profile"],
    queryFn: () => usersApi.getProfile(),
    enabled: isAuthenticated,
  });
}
