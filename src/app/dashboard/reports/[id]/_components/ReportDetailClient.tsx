"use client";

import Link from "next/link";
import toast from "react-hot-toast";
import { ChevronRight, Download } from "lucide-react";
import { EmptyState } from "@/components/dashboard/EmptyState";
import { LoadingSkeleton } from "@/components/dashboard/LoadingSkeleton";
import { ReportView } from "@/components/reports/ReportView";
import { useReportViewQuery } from "@/lib/hooks/useReportViewQuery";
import { useDownloadReport } from "@/lib/hooks/useDownloadReport";

interface ReportDetailClientProps {
  id: string;
}

export function ReportDetailClient({ id }: ReportDetailClientProps) {
  const { data: report, isLoading, isError } = useReportViewQuery(id);
  const download = useDownloadReport(id);

  if (isLoading) {
    return (
      <div className="max-w-[1000px] space-y-4">
        <LoadingSkeleton type="card" count={1} />
        <LoadingSkeleton type="table" count={5} />
      </div>
    );
  }

  if (isError || !report) {
    return (
      <EmptyState
        icon={Download}
        title="Report not found"
        description="This report doesn't exist or you don't have access to it."
        actionLabel="Back to My Reports"
        actionHref="/dashboard/reports"
      />
    );
  }

  const handleShare = async () => {
    const url = `${window.location.origin}/report/${report.shareToken}`;
    try {
      await navigator.clipboard.writeText(url);
      toast.success("Shareable link copied");
    } catch {
      toast.error("Couldn't copy link");
    }
  };

  return (
    <div className="animate-fadeUp">
      <div className="mb-4 flex items-center gap-1.5 text-[13px] text-muted-foreground">
        <Link href="/dashboard" className="hover:text-foreground">
          Dashboard
        </Link>
        <ChevronRight className="h-3.5 w-3.5" />
        <Link href="/dashboard/reports" className="hover:text-foreground">
          Reports
        </Link>
        <ChevronRight className="h-3.5 w-3.5" />
        <span className="text-foreground">{report.vehicle.title}</span>
      </div>

      <ReportView
        report={report}
        onShare={handleShare}
        onDownload={() => download.mutate()}
        isDownloading={download.isPending}
      />
    </div>
  );
}
