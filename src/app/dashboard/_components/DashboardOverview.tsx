"use client";

import Link from "next/link";
import {
  AlertCircle,
  CalendarPlus,
  ClipboardCheck,
  Clock,
  FileText,
  IndianRupee,
  LifeBuoy,
  PlusCircle,
  Wallet,
} from "lucide-react";
import toast from "react-hot-toast";
import { StatCard } from "@/components/dashboard/StatCard";
import { ReportCard } from "@/components/dashboard/ReportCard";
import { StatusBadge } from "@/components/dashboard/StatusBadge";
import { EmptyState } from "@/components/dashboard/EmptyState";
import { LoadingSkeleton } from "@/components/dashboard/LoadingSkeleton";
import { Reveal } from "@/components/shared/Reveal";
import { Button } from "@/components/ui/button";
import { useUser } from "@/lib/hooks/useUser";
import { useUserStats } from "@/lib/hooks/useUserStats";
import { useBookingsQuery } from "@/lib/hooks/useBookingsQuery";
import { useMyReportsQuery } from "@/lib/hooks/useMyReportsQuery";
import { useDownloadReport } from "@/lib/hooks/useDownloadReport";
import { formatINR } from "@/lib/utils/currency";
import type { ReportListEntry } from "@/types/report.types";

const ACTIVE_STATUSES = ["pending", "confirmed", "assigned", "in_progress", "review"];

const QUICK_ACTIONS = [
  { label: "Book Inspection", href: "/book", icon: CalendarPlus },
  { label: "Add Vehicle", href: "/dashboard/vehicles", icon: PlusCircle },
  { label: "View Reports", href: "/dashboard/reports", icon: FileText },
  { label: "Support", href: "/contact", icon: LifeBuoy },
];

function formatToday(): string {
  return new Date().toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

function formatDateTime(scheduledDate: string, scheduledTimeSlot: string): string {
  const date = new Date(scheduledDate).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
  return `${date}, ${scheduledTimeSlot}`;
}

export function DashboardOverview() {
  const { data: user } = useUser();
  const { data: stats, isLoading: statsLoading, isError: statsError, refetch: refetchStats } = useUserStats();
  const {
    data: bookingsData,
    isLoading: bookingsLoading,
    isError: bookingsError,
    refetch: refetchBookings,
  } = useBookingsQuery({ limit: 20 });

  const {
    data: reportsData,
    isLoading: reportsLoading,
    isError: reportsError,
    refetch: refetchReports,
  } = useMyReportsQuery();

  const bookings = bookingsData?.data ?? [];
  const activeBookings = bookings.filter((b) => ACTIVE_STATUSES.includes(b.status));
  const upcoming = [...activeBookings].sort(
    (a, b) => new Date(a.scheduledDate).getTime() - new Date(b.scheduledDate).getTime()
  )[0];
  const recentReports = (reportsData ?? []).slice(0, 2);
  const firstName = user?.fullName.split(" ")[0] ?? "";

  const isLoading = statsLoading || bookingsLoading || reportsLoading;
  const isError = statsError || bookingsError || reportsError;

  if (isError) {
    return (
      <div className="max-w-[1000px]">
        <EmptyState
          icon={AlertCircle}
          title="Couldn't load your dashboard"
          description="Something went wrong fetching your data. Please try again."
          actionLabel="Try Again"
          onAction={() => {
            void refetchStats();
            void refetchBookings();
            void refetchReports();
          }}
        />
      </div>
    );
  }

  return (
    <div className="max-w-[1000px] animate-fadeUp">
      <div className="mb-7 flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="font-heading text-[clamp(24px,4vw,32px)] font-bold text-foreground">
            Welcome back, {firstName} 👋
          </h1>
          <p className="mt-1.5 text-[15px] text-muted-foreground">{formatToday()}</p>
        </div>
      </div>

      {isLoading || !stats ? (
        <div className="mb-6">
          <LoadingSkeleton type="card" count={4} />
        </div>
      ) : (
        <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard label="Total Bookings" value={String(stats.totalBookings)} icon={Wallet} />
          <StatCard label="Active Bookings" value={String(stats.activeBookings)} icon={Clock} />
          <StatCard label="Inspections Completed" value={String(stats.completedBookings)} icon={ClipboardCheck} />
          <StatCard
            label="Money Saved"
            value={formatINR(stats.moneySaved)}
            icon={IndianRupee}
            color="#15803d"
          />
        </div>
      )}

      {!isLoading && upcoming && (
        <div className="mb-6 rounded-2xl border border-border border-l-4 border-l-primary bg-white p-6 shadow-sm">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <div className="mb-3 flex items-center gap-2.5">
                <h3 className="text-lg font-semibold text-foreground">Upcoming Inspection</h3>
                <StatusBadge status={upcoming.status} />
              </div>
              <div className="flex flex-wrap gap-x-10 gap-y-3">
                <div>
                  <div className="mb-0.5 text-xs text-muted-foreground">Booking ID</div>
                  <div className="text-[14.5px] font-semibold text-foreground">{upcoming.bookingId}</div>
                </div>
                <div>
                  <div className="mb-0.5 text-xs text-muted-foreground">Vehicle</div>
                  <div className="text-[14.5px] font-semibold text-foreground">
                    {upcoming.vehicle.brandId.name} {upcoming.vehicle.modelId.name}
                  </div>
                </div>
                <div>
                  <div className="mb-0.5 text-xs text-muted-foreground">Date & Time</div>
                  <div className="text-[14.5px] font-semibold text-foreground">
                    {formatDateTime(upcoming.scheduledDate, upcoming.scheduledTimeSlot)}
                  </div>
                </div>
                <div>
                  <div className="mb-0.5 text-xs text-muted-foreground">Inspector</div>
                  <div className="text-[14.5px] font-semibold text-foreground">
                    {upcoming.inspector?.fullName ?? "Not yet assigned"}
                  </div>
                </div>
              </div>
            </div>
            <div className="flex flex-wrap gap-2.5">
              <Button asChild className="rounded-[10px] bg-charcoal hover:bg-charcoal/90">
                <Link href={`/dashboard/bookings/${upcoming._id}`}>View Details</Link>
              </Button>
              {upcoming.inspector && (
                <Button asChild variant="outline" className="rounded-[10px]">
                  <a href={`tel:${upcoming.inspector.phone}`}>Contact Inspector</a>
                </Button>
              )}
            </div>
          </div>
        </div>
      )}

      {!isLoading && !upcoming && bookings.length === 0 && (
        <div className="mb-6">
          <EmptyState
            icon={ClipboardCheck}
            title="No bookings yet"
            description="Book your first inspection and it'll show up here."
            actionLabel="Book an Inspection"
            actionHref="/book"
          />
        </div>
      )}

      <div className="mb-6">
        <h3 className="mb-3.5 text-lg font-semibold text-foreground">Recent Reports</h3>
        {isLoading ? (
          <LoadingSkeleton type="card" count={2} />
        ) : recentReports.length > 0 ? (
          <>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {recentReports.map((report, index) => (
                <Reveal key={report.id} delay={index * 0.06}>
                  <RecentReportCard report={report} />
                </Reveal>
              ))}
            </div>
            <Link
              href="/dashboard/reports"
              className="mt-3.5 inline-block text-sm font-semibold text-primary hover:underline"
            >
              View All Reports →
            </Link>
          </>
        ) : (
          <EmptyState
            icon={FileText}
            title="No reports yet"
            description="Your inspection reports will show up here once ready."
          />
        )}
      </div>

      <div className="mb-6">
        <h3 className="mb-3.5 text-lg font-semibold text-foreground">Quick Actions</h3>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {QUICK_ACTIONS.map((action, index) => (
            <Reveal key={action.label} delay={index * 0.05}>
              <Link
                href={action.href}
                className="flex flex-col items-center gap-2.5 rounded-2xl border border-border bg-white px-4 py-6 text-center shadow-sm transition-shadow hover:shadow"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <action.icon className="h-5 w-5" />
                </span>
                <span className="text-[13.5px] font-semibold text-foreground">{action.label}</span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-primary p-7 text-white">
        <div>
          <div className="font-heading text-[19px] font-bold">Inspect another car?</div>
          <div className="text-sm text-white/85">Book in 2 minutes and get your report same day.</div>
        </div>
        <Button asChild className="rounded-[11px] bg-white text-primary hover:bg-white/90">
          <Link href="/book">Book Now →</Link>
        </Button>
      </div>
    </div>
  );
}

function RecentReportCard({ report }: { report: ReportListEntry }) {
  const download = useDownloadReport(report.id);
  return (
    <ReportCard
      report={report}
      onShare={async () => {
        const url = `${window.location.origin}/report/${report.shareToken}`;
        try {
          await navigator.clipboard.writeText(url);
          toast.success("Shareable link copied");
        } catch {
          toast.error("Couldn't copy link");
        }
      }}
      onDownload={() => download.mutate()}
    />
  );
}
