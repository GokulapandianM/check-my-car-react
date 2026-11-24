"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Home,
  ClipboardList,
  FileText,
  Car,
  MoreHorizontal,
  CreditCard,
  Settings,
  LogOut,
} from "lucide-react";
import { cn } from "@/lib/utils/cn";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";

interface DashboardBottomTabsProps {
  onLogout: () => void;
}

const TABS = [
  { href: "/dashboard", label: "Home", icon: Home },
  { href: "/dashboard/bookings", label: "Bookings", icon: ClipboardList },
  { href: "/dashboard/reports", label: "Reports", icon: FileText },
  { href: "/dashboard/vehicles", label: "Vehicles", icon: Car },
];

const MORE_LINKS = [
  { href: "/dashboard/payments", label: "Payments & Invoices", icon: CreditCard },
  { href: "/dashboard/settings", label: "Settings", icon: Settings },
];

/**
 * Mobile-only (<768px) bottom tab bar — 4 direct tabs + a "More" tab
 * (per the mega-prompt's explicit 5-tab spec, which names "More" rather
 * than "Settings" as the 5th slot) that opens a sheet with Payments,
 * Settings, and Logout. This is also where Payments lives on mobile,
 * since the source design's own logic excludes it from the tab row
 * entirely — 6 primary items don't fit a mobile tab bar well.
 */
export function DashboardBottomTabs({ onLogout }: DashboardBottomTabsProps) {
  const pathname = usePathname();
  const [moreOpen, setMoreOpen] = useState(false);
  const onMoreSection =
    pathname?.startsWith("/dashboard/payments") || pathname?.startsWith("/dashboard/settings");

  return (
    <>
      <nav
        className="fixed inset-x-0 bottom-0 z-40 flex border-t border-border bg-white px-1 py-1.5 shadow-[0_-2px_12px_rgba(0,0,0,0.06)] md:hidden"
        style={{ paddingBottom: "max(0.375rem, env(safe-area-inset-bottom))" }}
      >
        {TABS.map((tab) => {
          const active =
            pathname === tab.href || (tab.href !== "/dashboard" && pathname?.startsWith(`${tab.href}/`));
          const Icon = tab.icon;
          return (
            <Link
              key={tab.href}
              href={tab.href}
              className={cn(
                "flex flex-1 flex-col items-center gap-[3px] rounded-lg py-2 text-[10px] font-semibold",
                active ? "text-primary" : "text-muted-foreground"
              )}
            >
              <Icon className="h-5 w-5" />
              {tab.label}
            </Link>
          );
        })}
        <button
          type="button"
          onClick={() => setMoreOpen(true)}
          className={cn(
            "flex flex-1 flex-col items-center gap-[3px] rounded-lg py-2 text-[10px] font-semibold",
            onMoreSection ? "text-primary" : "text-muted-foreground"
          )}
        >
          <MoreHorizontal className="h-5 w-5" />
          More
        </button>
      </nav>

      <Sheet open={moreOpen} onOpenChange={setMoreOpen}>
        <SheetContent side="bottom" className="rounded-t-2xl">
          <SheetHeader>
            <SheetTitle>More</SheetTitle>
          </SheetHeader>
          <div className="mt-2 flex flex-col gap-1">
            {MORE_LINKS.map((link) => {
              const Icon = link.icon;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMoreOpen(false)}
                  className="flex items-center gap-3 rounded-lg px-3 py-3 text-[15px] font-medium text-foreground hover:bg-gray-50"
                >
                  <Icon className="h-[18px] w-[18px]" />
                  {link.label}
                </Link>
              );
            })}
            <button
              type="button"
              onClick={() => {
                setMoreOpen(false);
                onLogout();
              }}
              className="flex items-center gap-3 rounded-lg px-3 py-3 text-[15px] font-semibold text-primary hover:bg-primary/5"
            >
              <LogOut className="h-[18px] w-[18px]" />
              Logout
            </button>
          </div>
        </SheetContent>
      </Sheet>
    </>
  );
}
