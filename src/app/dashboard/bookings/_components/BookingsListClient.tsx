"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { AlertCircle, ClipboardList, Search } from "lucide-react";
import { BookingCard, type BookingCardAction } from "@/components/dashboard/BookingCard";
import { StatusBadge } from "@/components/dashboard/StatusBadge";
import { EmptyState } from "@/components/dashboard/EmptyState";
import { LoadingSkeleton } from "@/components/dashboard/LoadingSkeleton";
import { Reveal } from "@/components/shared/Reveal";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useBookingsQuery } from "@/lib/hooks/useBookingsQuery";
import { SERVICE_LABELS } from "@/lib/booking/service";
import { formatINR } from "@/lib/utils/currency";
import { cn } from "@/lib/utils/cn";
import type { Booking, BookingStatus } from "@/types/booking.types";

type BookingCategory = "all" | "active" | "completed" | "cancelled";

const FILTER_TABS: { value: BookingCategory; label: string }[] = [
  { value: "all", label: "All" },
  { value: "active", label: "Active" },
  { value: "completed", label: "Completed" },
  { value: "cancelled", label: "Cancelled" },
];

function categorize(status: BookingStatus): Exclude<BookingCategory, "all"> {
  if (status === "cancelled") return "cancelled";
  if (status === "completed") return "completed";
  return "active";
}

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
}

function getBookingActions(booking: Booking): BookingCardAction[] {
  if (booking.status === "completed") {
    return [
      { label: "View Details", href: `/dashboard/bookings/${booking._id}`, primary: true },
      { label: "Rebook", href: "/book" },
    ];
  }
  if (booking.status === "cancelled") {
    return [{ label: "Rebook", href: "/book", primary: true }];
  }
  return [
    { label: "View Details", href: `/dashboard/bookings/${booking._id}`, primary: true },
    { label: "Reschedule", href: `/dashboard/bookings/${booking._id}` },
  ];
}

export function BookingsListClient() {
  const { data, isLoading, isError, refetch } = useBookingsQuery({ limit: 100 });
  const [filter, setFilter] = useState<BookingCategory>("all");
  const [search, setSearch] = useState("");
  const [service, setService] = useState<string>("all");

  const allBookings = useMemo(() => data?.data ?? [], [data]);

  const serviceOptions = useMemo(
    () => Array.from(new Set(allBookings.map((b) => b.serviceType))),
    [allBookings]
  );

  const counts = useMemo(() => {
    const result: Record<BookingCategory, number> = { all: allBookings.length, active: 0, completed: 0, cancelled: 0 };
    for (const booking of allBookings) {
      result[categorize(booking.status)] += 1;
    }
    return result;
  }, [allBookings]);

  const filteredBookings = useMemo(() => {
    return allBookings.filter((booking) => {
      if (filter !== "all" && categorize(booking.status) !== filter) return false;
      if (service !== "all" && booking.serviceType !== service) return false;
      if (search.trim()) {
        const needle = search.trim().toLowerCase();
        const vehicleLabel = `${booking.vehicle.brandId.name} ${booking.vehicle.modelId.name}`;
        const haystack = `${booking.bookingId} ${vehicleLabel} ${SERVICE_LABELS[booking.serviceType]}`.toLowerCase();
        if (!haystack.includes(needle)) return false;
      }
      return true;
    });
  }, [allBookings, filter, service, search]);

  if (isError) {
    return (
      <div className="max-w-[900px]">
        <EmptyState
          icon={AlertCircle}
          title="Couldn't load your bookings"
          description="Something went wrong. Please try again."
          actionLabel="Try Again"
          onAction={() => void refetch()}
        />
      </div>
    );
  }

  return (
    <div className="max-w-[900px] animate-fadeUp">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <h1 className="font-heading text-[clamp(24px,4vw,32px)] font-bold text-foreground">
          My Bookings{" "}
          {!isLoading && (
            <span className="text-lg font-normal text-muted-foreground">({allBookings.length})</span>
          )}
        </h1>
        <Button asChild className="rounded-[10px]">
          <Link href="/book">+ New Booking</Link>
        </Button>
      </div>

      <div className="mb-4 flex flex-wrap gap-2">
        {FILTER_TABS.map((tab) => (
          <button
            key={tab.value}
            type="button"
            onClick={() => setFilter(tab.value)}
            className={cn(
              "rounded-[9px] border px-4 py-[9px] text-[13.5px] font-semibold transition-colors",
              filter === tab.value
                ? "border-charcoal bg-charcoal text-white"
                : "border-border bg-white text-[#374151] hover:border-charcoal/30"
            )}
          >
            {tab.label} ({counts[tab.value]})
          </button>
        ))}
      </div>

      <div className="mb-6 flex flex-wrap gap-3">
        <div className="relative min-w-[220px] flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by booking no, vehicle…"
            className="h-11 rounded-[10px] pl-9"
          />
        </div>
        <Select value={service} onValueChange={setService}>
          <SelectTrigger className="h-11 w-[220px] rounded-[10px]">
            <SelectValue placeholder="Service type" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Services</SelectItem>
            {serviceOptions.map((option) => (
              <SelectItem key={option} value={option}>
                {SERVICE_LABELS[option]}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {isLoading ? (
        <LoadingSkeleton type="list" count={3} />
      ) : filteredBookings.length === 0 ? (
        allBookings.length === 0 ? (
          <EmptyState
            icon={ClipboardList}
            title="No bookings yet"
            description="When you book an inspection it'll show up in this list."
            actionLabel="Book an Inspection"
            actionHref="/book"
          />
        ) : (
          <EmptyState
            icon={Search}
            title="No matching bookings"
            description="Try a different search term or filter."
          />
        )
      ) : (
        <>
          {/* Desktop table */}
          <div className="hidden overflow-hidden rounded-2xl border border-border bg-white shadow-sm md:block">
            <Table>
              <TableHeader>
                <TableRow className="hover:bg-transparent">
                  <TableHead>Booking No</TableHead>
                  <TableHead>Vehicle</TableHead>
                  <TableHead>Service</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Inspector</TableHead>
                  <TableHead>Amount</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredBookings.map((booking) => (
                  <TableRow key={booking._id}>
                    <TableCell>
                      <Link
                        href={`/dashboard/bookings/${booking._id}`}
                        className="font-semibold text-foreground hover:text-primary"
                      >
                        {booking.bookingId}
                      </Link>
                    </TableCell>
                    <TableCell>
                      {booking.vehicle.brandId.name} {booking.vehicle.modelId.name}
                    </TableCell>
                    <TableCell className="text-muted-foreground">
                      {SERVICE_LABELS[booking.serviceType]}
                    </TableCell>
                    <TableCell className="text-muted-foreground">
                      {formatDate(booking.scheduledDate)}, {booking.scheduledTimeSlot}
                    </TableCell>
                    <TableCell>
                      <StatusBadge status={booking.status} />
                    </TableCell>
                    <TableCell className="text-muted-foreground">
                      {booking.inspector?.fullName ?? "—"}
                    </TableCell>
                    <TableCell className="font-medium text-foreground">{formatINR(booking.amount)}</TableCell>
                    <TableCell>
                      <div className="flex justify-end gap-2">
                        {getBookingActions(booking).map((action) => (
                          <Button
                            key={action.label}
                            asChild
                            size="sm"
                            variant={action.primary ? "default" : "outline"}
                            className="rounded-[8px]"
                          >
                            <Link href={action.href ?? "#"}>{action.label}</Link>
                          </Button>
                        ))}
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>

          {/* Mobile cards */}
          <div className="flex flex-col gap-3.5 md:hidden">
            {filteredBookings.map((booking, index) => (
              <Reveal key={booking._id} delay={index * 0.05}>
                <BookingCard booking={booking} actions={getBookingActions(booking)} />
              </Reveal>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
