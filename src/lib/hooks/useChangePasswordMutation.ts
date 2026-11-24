"use client";

import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { authApi } from "@/lib/api/auth.api";
import { useAuthStore } from "@/lib/store/authStore";
import type { ApiError } from "@/types/api.types";

// POST /auth/change-password revokes ALL sessions server-side, including
// the one making this request — so a successful change always ends with
// clearing local auth and sending the user back to login, not just an
// optional nicety.
export function useChangePasswordMutation() {
  const router = useRouter();
  const clearAuth = useAuthStore((state) => state.clearAuth);

  return useMutation({
    mutationFn: authApi.changePassword,
    onSuccess: () => {
      clearAuth();
      toast.success("Password updated — please log in again");
      router.push("/auth/login");
    },
    onError: (err) => toast.error((err as unknown as ApiError)?.message || "Couldn't update password"),
  });
}
