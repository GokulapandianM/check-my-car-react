"use client";

import { usePathname, useRouter } from "next/navigation";
import { DashboardSidebar } from "@/components/dashboard/DashboardSidebar";
import { DashboardTopBar } from "@/components/dashboard/DashboardTopBar";
import { DashboardBottomTabs } from "@/components/dashboard/DashboardBottomTabs";
import { Skeleton } from "@/components/ui/skeleton";
import { AuthGuard } from "@/components/auth/AuthGuard";
import { useAuthStore } from "@/lib/store/authStore";
import { useUser } from "@/lib/hooks/useUser";
import { getInitials } from "@/lib/utils/user";
import type { DashboardUser } from "@/lib/types/dashboard";

const PAGE_TITLES: Record<string, string> = {
  "/dashboard": "Dashboard",
  "/dashboard/bookings": "My Bookings",
  "/dashboard/reports": "My Reports",
  "/dashboard/vehicles": "My Vehicles",
  "/dashboard/payments": "Payments & Invoices",
  "/dashboard/settings": "Settings",
};

function getPageTitle(pathname: string): string {
  if (PAGE_TITLES[pathname]) return PAGE_TITLES[pathname];
  const prefix = Object.keys(PAGE_TITLES)
    .filter((p) => p !== "/dashboard")
    .find((p) => pathname.startsWith(p));
  return prefix ? PAGE_TITLES[prefix] : "Dashboard";
}

function DashboardShellSkeleton() {
  return (
    <div className="flex min-h-screen bg-background">
      <div className="hidden h-screen w-16 shrink-0 border-r border-border bg-white lg:w-60 md:flex" />
      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex h-16 items-center border-b border-border bg-white px-5 md:px-8">
          <Skeleton className="h-6 w-32" />
        </div>
        <div className="flex-1 space-y-4 p-5 md:p-8">
          <Skeleton className="h-8 w-64" />
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <Skeleton className="h-28 rounded-2xl" />
            <Skeleton className="h-28 rounded-2xl" />
            <Skeleton className="h-28 rounded-2xl" />
          </div>
          <Skeleton className="h-40 rounded-2xl" />
        </div>
      </div>
    </div>
  );
}

/** Protected shell for every `/dashboard/*` route — auth gating itself lives in `AuthGuard`. */
export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <AuthGuard fallback={<DashboardShellSkeleton />}>
      <DashboardShell>{children}</DashboardShell>
    </AuthGuard>
  );
}

function DashboardShell({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const logout = useAuthStore((state) => state.logout);
  const { data: profile, isLoading: userLoading } = useUser();

  const handleLogout = async () => {
    await logout();
    router.push("/auth/login");
  };

  if (userLoading || !profile) {
    return <DashboardShellSkeleton />;
  }

  const user: DashboardUser = {
    name: profile.fullName,
    email: profile.email,
    initials: getInitials(profile.fullName),
    avatarUrl: profile.avatarUrl,
    verified: profile.isEmailVerified && profile.isPhoneVerified,
  };

  return (
    <div className="flex min-h-screen bg-background">
      <DashboardSidebar user={user} onLogout={handleLogout} />
      <div className="flex min-w-0 flex-1 flex-col pb-16 md:pb-0">
        <DashboardTopBar title={getPageTitle(pathname || "/dashboard")} user={user} onLogout={handleLogout} />
        <main className="flex-1 p-5 md:p-8">{children}</main>
      </div>
      <DashboardBottomTabs onLogout={handleLogout} />
    </div>
  );
}
