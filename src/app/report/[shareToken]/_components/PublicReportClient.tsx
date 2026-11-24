"use client";

import Link from "next/link";
import toast from "react-hot-toast";
import { FileX } from "lucide-react";
import { EmptyState } from "@/components/dashboard/EmptyState";
import { LoadingSkeleton } from "@/components/dashboard/LoadingSkeleton";
import { Button } from "@/components/ui/button";
import { ReportView } from "@/components/reports/ReportView";
import { usePublicReportViewQuery } from "@/lib/hooks/usePublicReportViewQuery";
import { useDownloadPublicReport } from "@/lib/hooks/useDownloadReport";

interface PublicReportClientProps {
  shareToken: string;
}

export function PublicReportClient({ shareToken }: PublicReportClientProps) {
  const { data: report, isLoading, isError } = usePublicReportViewQuery(shareToken);
  const download = useDownloadPublicReport(shareToken);

  const handleShare = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      toast.success("Link copied");
    } catch {
      toast.error("Couldn't copy link");
    }
  };

  return (
    <div className="min-h-screen bg-surface">
      <header className="border-b border-border bg-white">
        <div className="mx-auto flex max-w-[1000px] items-center justify-between px-6 py-4">
          <Link href="/" className="flex items-baseline gap-0.5 font-heading text-xl font-bold text-foreground">
            Check My Car
            <span className="ml-0.5 inline-block h-2 w-2 rounded-full bg-primary" />
          </Link>
          <Button asChild size="sm" className="rounded-[9px]">
            <Link href="/book">Book an Inspection</Link>
          </Button>
        </div>
      </header>

      <main className="mx-auto max-w-[1000px] px-6 py-8">
        {isLoading ? (
          <div className="space-y-4">
            <LoadingSkeleton type="card" count={1} />
            <LoadingSkeleton type="table" count={5} />
          </div>
        ) : isError || !report ? (
          <EmptyState
            icon={FileX}
            title="Report not found"
            description="This link is invalid, expired, or the report isn't ready yet."
          />
        ) : (
          <ReportView
            report={report}
            onShare={handleShare}
            onDownload={() => download.mutate()}
            isDownloading={download.isPending}
          />
        )}
      </main>
    </div>
  );
}
