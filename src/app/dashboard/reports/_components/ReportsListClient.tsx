"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import toast from "react-hot-toast";
import { AlertCircle, FileText, LayoutGrid, List, Search } from "lucide-react";
import { ReportCard } from "@/components/dashboard/ReportCard";
import { ScoreRing } from "@/components/dashboard/ScoreRing";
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
import { useMyReportsQuery } from "@/lib/hooks/useMyReportsQuery";
import { useDownloadReport } from "@/lib/hooks/useDownloadReport";
import { toDisplayRating, type DisplayRating } from "@/lib/reports/display";
import { cn } from "@/lib/utils/cn";
import type { ReportListEntry } from "@/types/report.types";

const RATING_OPTIONS: DisplayRating[] = ["EXCELLENT", "GOOD", "FAIR", "POOR"];

export function ReportsListClient() {
  const { data, isLoading, isError, refetch } = useMyReportsQuery();
  const [view, setView] = useState<"grid" | "list">("grid");
  const [search, setSearch] = useState("");
  const [rating, setRating] = useState<string>("all");

  const allReports = useMemo(() => data ?? [], [data]);

  const filteredReports = useMemo(() => {
    return allReports.filter((report) => {
      if (rating !== "all" && toDisplayRating(report.rating) !== rating) return false;
      if (search.trim()) {
        const needle = search.trim().toLowerCase();
        if (!`${report.vehicleTitle} ${report.inspectionDate ?? ""}`.toLowerCase().includes(needle))
          return false;
      }
      return true;
    });
  }, [allReports, search, rating]);

  if (isError) {
    return (
      <div className="max-w-[900px]">
        <EmptyState
          icon={AlertCircle}
          title="Couldn't load your reports"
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
          My Reports{" "}
          {!isLoading && (
            <span className="text-lg font-normal text-muted-foreground">({allReports.length})</span>
          )}
        </h1>
        <div className="flex gap-1 rounded-[10px] border border-border bg-white p-1">
          <button
            type="button"
            aria-label="Grid view"
            onClick={() => setView("grid")}
            className={cn(
              "flex h-8 w-8 items-center justify-center rounded-[7px]",
              view === "grid" ? "bg-charcoal text-white" : "text-muted-foreground"
            )}
          >
            <LayoutGrid className="h-4 w-4" />
          </button>
          <button
            type="button"
            aria-label="List view"
            onClick={() => setView("list")}
            className={cn(
              "flex h-8 w-8 items-center justify-center rounded-[7px]",
              view === "list" ? "bg-charcoal text-white" : "text-muted-foreground"
            )}
          >
            <List className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div className="mb-6 flex flex-wrap gap-3">
        <div className="relative min-w-[220px] flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by vehicle, date…"
            className="h-11 rounded-[10px] pl-9"
          />
        </div>
        <Select value={rating} onValueChange={setRating}>
          <SelectTrigger className="h-11 w-[200px] rounded-[10px]">
            <SelectValue placeholder="Rating" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Ratings</SelectItem>
            {RATING_OPTIONS.map((option) => (
              <SelectItem key={option} value={option}>
                {option}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {isLoading ? (
        <LoadingSkeleton type="card" count={4} />
      ) : filteredReports.length === 0 ? (
        allReports.length === 0 ? (
          <EmptyState
            icon={FileText}
            title="No reports yet"
            description="Your inspection reports will show up here once ready."
            actionLabel="Book an Inspection"
            actionHref="/book"
          />
        ) : (
          <EmptyState icon={Search} title="No matching reports" description="Try a different search term or filter." />
        )
      ) : view === "grid" ? (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {filteredReports.map((report, index) => (
            <ReportGridItem key={report.id} report={report} index={index} />
          ))}
        </div>
      ) : (
        <div className="overflow-hidden rounded-2xl border border-border bg-white shadow-sm">
          <Table>
            <TableHeader>
              <TableRow className="hover:bg-transparent">
                <TableHead>Vehicle</TableHead>
                <TableHead>Inspection Date</TableHead>
                <TableHead>Score</TableHead>
                <TableHead>Rating</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredReports.map((report) => (
                <ReportListRow key={report.id} report={report} />
              ))}
            </TableBody>
          </Table>
        </div>
      )}
    </div>
  );
}

function ReportGridItem({ report, index }: { report: ReportListEntry; index: number }) {
  const download = useDownloadReport(report.id);
  return (
    <Reveal delay={index * 0.06}>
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
    </Reveal>
  );
}

function ReportListRow({ report }: { report: ReportListEntry }) {
  const download = useDownloadReport(report.id);
  return (
    <TableRow>
      <TableCell>
        <Link
          href={`/dashboard/reports/${report.id}`}
          className="font-semibold text-foreground hover:text-primary"
        >
          {report.vehicleTitle}
        </Link>
      </TableCell>
      <TableCell className="text-muted-foreground">{report.inspectionDate ?? "—"}</TableCell>
      <TableCell>
        <ScoreRing score={report.overallScore ?? 0} size="sm" />
      </TableCell>
      <TableCell>
        <StatusBadge status={toDisplayRating(report.rating)} variant="rating" />
      </TableCell>
      <TableCell>
        <div className="flex justify-end gap-2">
          <Button asChild size="sm" className="rounded-[8px]">
            <Link href={`/dashboard/reports/${report.id}`}>View</Link>
          </Button>
          <Button
            size="sm"
            variant="outline"
            className="rounded-[8px]"
            disabled={download.isPending}
            onClick={() => download.mutate()}
          >
            Download
          </Button>
        </div>
      </TableCell>
    </TableRow>
  );
}
