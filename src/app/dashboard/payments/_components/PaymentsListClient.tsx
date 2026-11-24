"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import toast from "react-hot-toast";
import { AlertCircle, CreditCard, Download, Hash, Wallet } from "lucide-react";
import { StatCard } from "@/components/dashboard/StatCard";
import { StatusBadge } from "@/components/dashboard/StatusBadge";
import { EmptyState } from "@/components/dashboard/EmptyState";
import { LoadingSkeleton } from "@/components/dashboard/LoadingSkeleton";
import { Reveal } from "@/components/shared/Reveal";
import { Button } from "@/components/ui/button";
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
import type { PaymentStatus } from "@/types/booking.types";

const FILTER_TABS: { value: "all" | PaymentStatus; label: string }[] = [
  { value: "all", label: "All" },
  { value: "paid", label: "Paid" },
  { value: "pending", label: "Pending" },
  { value: "refunded", label: "Refunded" },
  { value: "failed", label: "Failed" },
];

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
}

// There's no separate Payments collection on the backend — every booking
// carries its own amount/paymentStatus, so a "payment" here is just that
// booking viewed through a payments lens, not a distinct record.
export function PaymentsListClient() {
  const { data, isLoading, isError, refetch } = useBookingsQuery({ limit: 100 });
  const [filter, setFilter] = useState<"all" | PaymentStatus>("all");

  const bookings = useMemo(() => data?.data ?? [], [data]);

  const counts = useMemo(() => {
    const result: Record<"all" | PaymentStatus, number> = {
      all: bookings.length,
      pending: 0,
      paid: 0,
      refunded: 0,
      failed: 0,
    };
    for (const booking of bookings) result[booking.paymentStatus] += 1;
    return result;
  }, [bookings]);

  const filtered = filter === "all" ? bookings : bookings.filter((b) => b.paymentStatus === filter);

  const totalSpent = useMemo(
    () =>
      bookings
        .filter((b) => b.paymentStatus === "paid")
        .reduce((sum, b) => sum + b.amount, 0),
    [bookings]
  );
  const lastPaymentDate = bookings[0] ? formatDate(bookings[0].createdAt) : "—";

  if (isError) {
    return (
      <div className="max-w-[900px]">
        <EmptyState
          icon={AlertCircle}
          title="Couldn't load your payments"
          description="Something went wrong. Please try again."
          actionLabel="Try Again"
          onAction={() => void refetch()}
        />
      </div>
    );
  }

  return (
    <div className="max-w-[900px] animate-fadeUp">
      <h1 className="mb-6 font-heading text-[clamp(24px,4vw,32px)] font-bold text-foreground">
        Payments &amp; Invoices
      </h1>

      {isLoading ? (
        <div className="mb-6">
          <LoadingSkeleton type="card" count={3} />
        </div>
      ) : (
        <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <StatCard label="Total Paid" value={formatINR(totalSpent)} icon={Wallet} />
          <StatCard label="Bookings" value={String(bookings.length)} icon={Hash} />
          <StatCard label="Last Booking" value={lastPaymentDate} icon={CreditCard} />
        </div>
      )}

      <div className="mb-6 flex flex-wrap gap-2">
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

      {isLoading ? (
        <LoadingSkeleton type="table" count={4} />
      ) : filtered.length === 0 ? (
        <EmptyState
          icon={Wallet}
          title={bookings.length === 0 ? "No payments yet" : "No matching payments"}
          description={
            bookings.length === 0
              ? "Your payment history will show up here once you book an inspection."
              : "Try a different filter."
          }
        />
      ) : (
        <>
          {/* Desktop table */}
          <div className="hidden overflow-hidden rounded-2xl border border-border bg-white shadow-sm md:block">
            <Table>
              <TableHeader>
                <TableRow className="hover:bg-transparent">
                  <TableHead>Date</TableHead>
                  <TableHead>Booking No</TableHead>
                  <TableHead>Description</TableHead>
                  <TableHead>Amount</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filtered.map((booking) => (
                  <TableRow key={booking._id}>
                    <TableCell className="text-muted-foreground">{formatDate(booking.createdAt)}</TableCell>
                    <TableCell>
                      <Link
                        href={`/dashboard/bookings/${booking._id}`}
                        className="font-semibold text-foreground hover:text-primary"
                      >
                        {booking.bookingId}
                      </Link>
                    </TableCell>
                    <TableCell className="text-muted-foreground">{SERVICE_LABELS[booking.serviceType]}</TableCell>
                    <TableCell className="font-medium text-foreground">{formatINR(booking.amount)}</TableCell>
                    <TableCell>
                      <StatusBadge status={booking.paymentStatus} variant="payment" />
                    </TableCell>
                    <TableCell>
                      <div className="flex justify-end">
                        <Button
                          size="sm"
                          variant="outline"
                          className="rounded-[8px]"
                          onClick={() => toast.success("Coming soon")}
                        >
                          <Download className="h-3.5 w-3.5" /> Invoice
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>

          {/* Mobile cards */}
          <div className="flex flex-col gap-3.5 md:hidden">
            {filtered.map((booking, index) => (
              <Reveal key={booking._id} delay={index * 0.05}>
                <div className="rounded-2xl border border-border bg-white p-4 shadow-sm">
                  <div className="mb-2 flex items-start justify-between gap-3">
                    <div>
                      <Link
                        href={`/dashboard/bookings/${booking._id}`}
                        className="font-semibold text-foreground hover:text-primary"
                      >
                        {booking.bookingId}
                      </Link>
                      <div className="text-[12.5px] text-muted-foreground">{formatDate(booking.createdAt)}</div>
                    </div>
                    <StatusBadge status={booking.paymentStatus} variant="payment" />
                  </div>
                  <div className="mb-3 text-[13.5px] text-muted-foreground">
                    {SERVICE_LABELS[booking.serviceType]}
                  </div>
                  <div className="mb-3 flex items-center justify-between text-[13.5px]">
                    <span className="font-semibold text-foreground">{formatINR(booking.amount)}</span>
                  </div>
                  <Button
                    size="sm"
                    variant="outline"
                    className="w-full rounded-[8px]"
                    onClick={() => toast.success("Coming soon")}
                  >
                    <Download className="h-3.5 w-3.5" /> Download Invoice
                  </Button>
                </div>
              </Reveal>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
