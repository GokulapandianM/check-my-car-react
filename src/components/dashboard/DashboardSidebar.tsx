"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Home,
  ClipboardList,
  FileText,
  Car,
  CreditCard,
  Settings,
  LogOut,
  Check,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils/cn";
import type { DashboardUser } from "@/lib/types/dashboard";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

interface DashboardSidebarProps {
  user: DashboardUser;
  onLogout: () => void;
}

interface NavItem {
  href: string;
  label: string;
  icon: LucideIcon;
}

const NAV_ITEMS: NavItem[] = [
  { href: "/dashboard", label: "Dashboard", icon: Home },
  { href: "/dashboard/bookings", label: "My Bookings", icon: ClipboardList },
  { href: "/dashboard/reports", label: "My Reports", icon: FileText },
  { href: "/dashboard/vehicles", label: "My Vehicles", icon: Car },
  { href: "/dashboard/payments", label: "Payments", icon: CreditCard },
  { href: "/dashboard/settings", label: "Settings", icon: Settings },
];

/**
 * Desktop (≥1024px): full 240px sidebar with profile block + labeled nav,
 * matching the source design. Tablet (768–1023px): collapses to a 64px
 * icon-only rail — a third responsive tier the source doesn't have, added
 * per the mega-prompt's explicit spec. Mobile (<768px): hidden entirely;
 * `DashboardBottomTabs` is the mobile nav.
 */
export function DashboardSidebar({ user, onLogout }: DashboardSidebarProps) {
  const pathname = usePathname();

  return (
    <aside className="sticky top-0 hidden h-screen shrink-0 flex-col border-r border-border bg-white md:flex md:w-16 lg:w-60">
      <Link
        href="/"
        className="hidden items-baseline gap-0.5 px-6 pb-5 pt-6 font-heading text-xl font-bold text-foreground lg:flex"
      >
        Check My Car
        <span className="ml-0.5 inline-block h-[7px] w-[7px] -translate-y-px rounded-full bg-primary" />
      </Link>
      <div className="flex items-center justify-center py-6 lg:hidden">
        <span className="h-2.5 w-2.5 rounded-full bg-primary" />
      </div>

      <div className="hidden items-start gap-3 border-b border-border px-4 pb-[18px] pt-1 lg:flex">
        <Avatar className="h-[46px] w-[46px] shrink-0">
          <AvatarImage src={user.avatarUrl} alt={user.name} />
          <AvatarFallback className="font-heading text-lg font-bold text-white bg-primary">
            {user.initials}
          </AvatarFallback>
        </Avatar>
        <div className="min-w-0">
          <div className="truncate text-[15px] font-semibold text-foreground">{user.name}</div>
          <div className="truncate text-[12.5px] text-muted-foreground">{user.email}</div>
          {user.verified && (
            <span className="mt-[5px] inline-flex items-center gap-1 rounded-md bg-success-bg px-2 py-[3px] text-[11px] font-semibold text-success">
              <Check className="h-[11px] w-[11px]" strokeWidth={3} />
              Verified
            </span>
          )}
        </div>
      </div>

      <nav className="flex flex-1 flex-col gap-1 px-2 py-3 lg:px-4">
        {NAV_ITEMS.map((item) => {
          const active = pathname === item.href || pathname?.startsWith(`${item.href}/`);
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              title={item.label}
              aria-label={item.label}
              aria-current={active ? "page" : undefined}
              className={cn(
                "flex items-center gap-3 rounded-lg border-l-[3px] py-[11px] text-[14.5px] font-medium transition-colors",
                "md:justify-center md:px-0 lg:justify-start lg:px-[14px]",
                active
                  ? "border-l-primary bg-primary/10 text-primary"
                  : "border-l-transparent text-[#374151] hover:bg-gray-50"
              )}
            >
              <Icon className="h-[18px] w-[18px] shrink-0" />
              <span className="hidden lg:inline">{item.label}</span>
            </Link>
          );
        })}
      </nav>

      <button
        type="button"
        onClick={onLogout}
        title="Logout"
        aria-label="Logout"
        className="mx-2 mb-4 flex items-center gap-3 rounded-lg py-[11px] text-[14.5px] font-semibold text-primary transition-colors hover:bg-primary/5 md:justify-center md:px-0 lg:mx-2 lg:justify-start lg:px-[14px]"
      >
        <LogOut className="h-[18px] w-[18px] shrink-0" />
        <span className="hidden lg:inline">Logout</span>
      </button>
    </aside>
  );
}
