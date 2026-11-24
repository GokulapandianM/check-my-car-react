"use client";

import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { usersApi } from "@/lib/api/users.api";
import { useAuthStore } from "@/lib/store/authStore";

export function useDeleteAccountMutation() {
  const router = useRouter();
  const clearAuth = useAuthStore((state) => state.clearAuth);

  return useMutation({
    mutationFn: usersApi.deleteAccount,
    onSuccess: () => {
      clearAuth();
      router.push("/");
    },
  });
}
