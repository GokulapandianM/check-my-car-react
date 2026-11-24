"use client";

import { useEffect, type ReactNode } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useAuthStore } from "@/lib/store/authStore";

interface AuthGuardProps {
  children: ReactNode;
  /** Shown while waiting for the persisted store to rehydrate. */
  fallback?: ReactNode;
}

/**
 * Waits for the persisted auth store to rehydrate (`hasHydrated`) before
 * deciding whether to redirect — deciding earlier would flash-redirect an
 * already-logged-in user to /auth/login on every page load, since
 * localStorage rehydration is asynchronous relative to the first render.
 */
export function AuthGuard({ children, fallback = null }: AuthGuardProps) {
  const router = useRouter();
  const pathname = usePathname();
  const hasHydrated = useAuthStore((state) => state.hasHydrated);
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);

  useEffect(() => {
    if (hasHydrated && !isAuthenticated) {
      router.replace(`/auth/login?redirect=${encodeURIComponent(pathname || "/dashboard")}`);
    }
  }, [hasHydrated, isAuthenticated, pathname, router]);

  if (!hasHydrated || !isAuthenticated) {
    return <>{fallback}</>;
  }

  return <>{children}</>;
}
