import Link from "next/link";
import { FileText, Share2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ScoreRing } from "./ScoreRing";
import { StatusBadge } from "./StatusBadge";
import { toDisplayRating } from "@/lib/reports/display";
import type { ReportListEntry } from "@/types/report.types";

export interface ReportCardProps {
  report: ReportListEntry;
  onShare?: () => void;
  onDownload?: () => void;
}

export function ReportCard({ report, onShare, onDownload }: ReportCardProps) {
  return (
    <div className="overflow-hidden rounded-2xl border border-border bg-white shadow-sm transition-shadow hover:shadow-md">
      <div
        className="relative flex aspect-video items-center justify-center text-gray-400"
        style={{
          backgroundImage:
            "repeating-linear-gradient(45deg,#eef0f3,#eef0f3 10px,#e6e8ec 10px,#e6e8ec 20px)",
        }}
      >
        <FileText className="h-7 w-7" />
        <button
          type="button"
          aria-label="Share report"
          onClick={onShare}
          className="absolute right-2.5 top-2.5 flex h-8 w-8 items-center justify-center rounded-lg bg-white/90 text-foreground shadow-sm"
        >
          <Share2 className="h-[15px] w-[15px]" />
        </button>
      </div>

      <div className="p-[18px]">
        <div className="mb-4 flex items-center gap-3.5">
          <ScoreRing score={report.overallScore ?? 0} size="sm" />
          <div>
            <div className="text-[15px] font-semibold text-foreground">{report.vehicleTitle}</div>
            <div className="text-[12.5px] text-muted-foreground">{report.inspectionDate ?? "—"}</div>
            <StatusBadge
              status={toDisplayRating(report.rating)}
              variant="rating"
              className="mt-[5px]"
            />
          </div>
        </div>
        <div className="flex gap-2.5">
          <Button asChild size="sm" className="flex-1 rounded-[9px]">
            <Link href={`/dashboard/reports/${report.id}`}>View Report</Link>
          </Button>
          <Button size="sm" variant="outline" onClick={onDownload} className="flex-1 rounded-[9px]">
            Download PDF
          </Button>
        </div>
      </div>
    </div>
  );
}
