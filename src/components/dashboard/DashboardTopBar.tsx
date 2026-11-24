"use client";

import { useState } from "react";
import Link from "next/link";
import { Bell, LogOut, Search, Settings as SettingsIcon, User as UserIcon } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import type { DashboardUser } from "@/lib/types/dashboard";

interface DashboardTopBarProps {
  title: string;
  user: DashboardUser;
  onLogout: () => void;
  hasUnreadNotifications?: boolean;
}

const MOCK_NOTIFICATIONS = [
  { id: "n1", text: "Your Hyundai Creta inspection report is ready.", time: "2h ago" },
  { id: "n2", text: "Inspector Arjun Nair is confirmed for 18 Jul, 10:00 AM.", time: "1d ago" },
];

/**
 * No mobile hamburger here — the mega-prompt's Step 10 explicitly makes
 * `DashboardBottomTabs` the mobile nav replacement (sidebar hidden
 * entirely below 768px), so a hamburger-triggered sidebar sheet would be
 * a second, redundant way to reach the same primary nav items. Secondary
 * items (Payments/Settings/Logout) are already reachable via the bottom
 * tabs' own "More" sheet.
 */
export function DashboardTopBar({
  title,
  user,
  onLogout,
  hasUnreadNotifications = false,
}: DashboardTopBarProps) {
  const [searchOpen, setSearchOpen] = useState(false);

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-border bg-white/95 px-5 backdrop-blur-sm md:px-8">
      <h2 className="font-heading text-lg font-bold text-foreground">{title}</h2>

      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => setSearchOpen(true)}
          aria-label="Search"
          className="flex h-9 w-9 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-gray-50 hover:text-foreground"
        >
          <Search className="h-[18px] w-[18px]" />
        </button>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button
              type="button"
              aria-label="Notifications"
              className="relative flex h-9 w-9 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-gray-50 hover:text-foreground"
            >
              <Bell className="h-[18px] w-[18px]" />
              {hasUnreadNotifications && (
                <span className="absolute right-2 top-2 h-[7px] w-[7px] rounded-full bg-primary" />
              )}
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-80">
            <DropdownMenuLabel>Notifications</DropdownMenuLabel>
            <DropdownMenuSeparator />
            {MOCK_NOTIFICATIONS.map((n) => (
              <DropdownMenuItem key={n.id} className="flex flex-col items-start gap-0.5 py-2">
                <span className="text-sm text-foreground">{n.text}</span>
                <span className="text-xs text-muted-foreground">{n.time}</span>
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button type="button" className="ml-1 flex items-center gap-2 rounded-full" aria-label="Account menu">
              <Avatar className="h-9 w-9">
                <AvatarImage src={user.avatarUrl} alt={user.name} />
                <AvatarFallback className="bg-primary text-sm font-semibold text-white">
                  {user.initials}
                </AvatarFallback>
              </Avatar>
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-52">
            <DropdownMenuLabel className="font-normal">
              <div className="truncate text-sm font-semibold text-foreground">{user.name}</div>
              <div className="truncate text-xs text-muted-foreground">{user.email}</div>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem asChild>
              <Link href="/dashboard/settings" className="cursor-pointer">
                <UserIcon className="h-4 w-4" /> Profile
              </Link>
            </DropdownMenuItem>
            <DropdownMenuItem asChild>
              <Link href="/dashboard/settings" className="cursor-pointer">
                <SettingsIcon className="h-4 w-4" /> Settings
              </Link>
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={onLogout} className="cursor-pointer text-primary">
              <LogOut className="h-4 w-4" /> Logout
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      <Dialog open={searchOpen} onOpenChange={setSearchOpen}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>Search</DialogTitle>
          </DialogHeader>
          <Input autoFocus placeholder="Search bookings, reports, vehicles…" />
          <p className="py-6 text-center text-sm text-muted-foreground">
            Start typing to search your bookings, reports, and vehicles.
          </p>
        </DialogContent>
      </Dialog>
    </header>
  );
}
