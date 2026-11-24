"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet";
import { cn } from "@/lib/utils/cn";
import { useAuth } from "@/lib/hooks/useAuth";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { getInitials } from "@/lib/utils/user";

const SERVICE_LINKS = [
  { slug: "used-car-inspection", label: "Used Car Inspection" },
  { slug: "new-car-pdi", label: "New Car PDI" },
];

const NAV_LINKS = [
  { href: "/#pricing", label: "Pricing" },
  { href: "/#cities", label: "Cities" },
  { href: "/about", label: "About" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const servicesActive = pathname?.startsWith("/services");
  const { user, isAuthenticated, hasHydrated } = useAuth();
  // Gate on hasHydrated so server render and first client render both show
  // "Login" — the persisted auth store only exists in localStorage, so
  // rendering isAuthenticated before it rehydrates would mismatch (or
  // flash logged-out then logged-in on every load).
  const showAuthed = hasHydrated && isAuthenticated;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 transition-all duration-200",
        scrolled
          ? "border-b border-border bg-white/85 shadow-[0_4px_20px_rgba(17,24,39,0.05)] backdrop-blur-md"
          : "border-b border-transparent bg-white"
      )}
    >
      <nav className="mx-auto flex h-[72px] max-w-[1200px] items-center justify-between gap-6 px-6">
        <Link
          href="/"
          className="flex items-baseline gap-0.5 font-heading text-2xl font-bold tracking-[-0.03em] text-foreground"
        >
          Check My Car
          <span className="ml-0.5 inline-block h-2 w-2 -translate-y-px rounded-full bg-primary" />
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          <DropdownMenu>
            <DropdownMenuTrigger
              className={cn(
                "flex items-center gap-1 text-[15px] font-medium opacity-85 transition-opacity hover:text-primary hover:opacity-100 focus:outline-none data-[state=open]:opacity-100 data-[state=open]:text-primary",
                servicesActive ? "text-primary opacity-100" : "text-foreground"
              )}
            >
              Services
              <ChevronDown className="h-3.5 w-3.5" />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start" className="w-56">
              {SERVICE_LINKS.map((service) => (
                <DropdownMenuItem key={service.slug} asChild>
                  <Link href={`/services/${service.slug}`}>{service.label}</Link>
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>

          {NAV_LINKS.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.label}
                href={link.href}
                className={cn(
                  "text-[15px] font-medium opacity-85 transition-opacity hover:text-primary hover:opacity-100",
                  isActive ? "text-primary opacity-100" : "text-foreground"
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </div>

        <div className="hidden items-center gap-[18px] md:flex">
          {showAuthed ? (
            <Link href="/dashboard" aria-label="Go to dashboard">
              <Avatar className="h-9 w-9">
                <AvatarImage src={user?.avatarUrl} alt={user?.fullName} />
                <AvatarFallback className="bg-primary text-sm font-semibold text-white">
                  {getInitials(user?.fullName ?? "")}
                </AvatarFallback>
              </Avatar>
            </Link>
          ) : (
            <Link
              href="/auth/login"
              className="text-[15px] font-medium text-foreground opacity-85 transition-opacity hover:opacity-100"
            >
              Login
            </Link>
          )}
          <Button
            asChild
            className="rounded-[10px] px-5 py-[11px] text-[15px] shadow-[0_4px_14px_rgba(232,51,58,0.30)] transition-all hover:-translate-y-px"
          >
            <Link href="/book">Book Inspection</Link>
          </Button>
        </div>

        <Sheet>
          <SheetTrigger asChild>
            <button
              aria-label="Menu"
              className="flex items-center p-2 text-foreground md:hidden"
            >
              <Menu className="h-[26px] w-[26px]" strokeWidth={2} />
            </button>
          </SheetTrigger>
          <SheetContent
            side="right"
            className="flex w-[min(300px,82vw)] flex-col gap-1.5 overflow-y-auto p-6"
          >
            <Link
              href="/"
              className="mb-4 font-heading text-[22px] font-bold text-foreground"
            >
              Check My Car<span className="text-primary">.</span>
            </Link>

            <div className="px-2 pb-1 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              Services
            </div>
            {SERVICE_LINKS.map((service) => (
              <SheetClose asChild key={service.slug}>
                <Link
                  href={`/services/${service.slug}`}
                  className="rounded-lg px-2 py-3 text-[17px] font-medium text-foreground hover:bg-card"
                >
                  {service.label}
                </Link>
              </SheetClose>
            ))}

            {NAV_LINKS.map((link) => (
              <SheetClose asChild key={link.label}>
                <Link
                  href={link.href}
                  className="rounded-lg px-2 py-3 text-[17px] font-medium text-foreground hover:bg-card"
                >
                  {link.label}
                </Link>
              </SheetClose>
            ))}
            <SheetClose asChild>
              <Link
                href={showAuthed ? "/dashboard" : "/auth/login"}
                className="flex items-center gap-2.5 rounded-lg px-2 py-3 text-[17px] font-medium text-foreground hover:bg-card"
              >
                {showAuthed && (
                  <Avatar className="h-7 w-7">
                    <AvatarImage src={user?.avatarUrl} alt={user?.fullName} />
                    <AvatarFallback className="bg-primary text-xs font-semibold text-white">
                      {getInitials(user?.fullName ?? "")}
                    </AvatarFallback>
                  </Avatar>
                )}
                {showAuthed ? user?.fullName : "Login"}
              </Link>
            </SheetClose>
            <SheetClose asChild>
              <Link
                href="/book"
                className="mt-3 rounded-[10px] bg-primary px-4 py-3.5 text-center text-base font-semibold text-primary-foreground"
              >
                Book Inspection
              </Link>
            </SheetClose>
          </SheetContent>
        </Sheet>
      </nav>
    </header>
  );
}
