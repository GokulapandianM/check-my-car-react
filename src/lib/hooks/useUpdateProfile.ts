"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { usersApi } from "@/lib/api/users.api";

/** Updates the `["users","profile"]` query cache directly on success — the sidebar/topbar read from `useUser()`, so this is enough to reflect the change immediately. */
export function useUpdateProfile() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: usersApi.updateProfile,
    onSuccess: (updatedProfile) => {
      queryClient.setQueryData(["users", "profile"], updatedProfile);
      void queryClient.invalidateQueries({ queryKey: ["users", "profile"] });
    },
  });
}
