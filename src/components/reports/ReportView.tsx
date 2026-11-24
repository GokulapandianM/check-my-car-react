"use client";

import { AlertTriangle, CheckCircle2, Download, Share2, XCircle } from "lucide-react";
import { ScoreRing } from "@/components/dashboard/ScoreRing";
import { StatusBadge } from "@/components/dashboard/StatusBadge";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { toDisplayRating, VERDICT_META, DEFAULT_VERDICT_META } from "@/lib/reports/display";
import { cn } from "@/lib/utils/cn";
import type { InspectionItemStatus, ReportViewData } from "@/types/report.types";
import { PhotoGallery } from "./PhotoGallery";

type DisplayItemStatus = "good" | "attention" | "issue";

const ITEM_DISPLAY_STATUS: Record<InspectionItemStatus, DisplayItemStatus> = {
  normal: "good",
  warning: "attention",
  repainted: "attention",
  replaced: "attention",
  not_checked: "attention",
  critical: "issue",
  damaged: "issue",
};

const ITEM_ICON: Record<DisplayItemStatus, typeof CheckCircle2> = {
  good: CheckCircle2,
  attention: AlertTriangle,
  issue: XCircle,
};

const ITEM_COLOR: Record<DisplayItemStatus, string> = {
  good: "#15803d",
  attention: "#b45309",
  issue: "#c9282f",
};

function scoreColor(score: number): string {
  if (score >= 85) return "#15803d";
  if (score >= 60) return "#b45309";
  return "#c9282f";
}

function formatDate(iso: string | null): string {
  if (!iso) return "—";
  return new Date(iso).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
}

export interface ReportViewProps {
  report: ReportViewData;
  onShare: () => void;
  onDownload: () => void;
  isDownloading: boolean;
}

/** Shared between the authenticated dashboard detail page and the public
 *  shared-link page — identical rendering either way, only the data
 *  source and the share/download handlers differ between the two. */
export function ReportView({ report, onShare, onDownload, isDownloading }: ReportViewProps) {
  const verdict = report.verdict ? VERDICT_META[report.verdict] : DEFAULT_VERDICT_META;
  const allPhotos = report.sections.flatMap((s) => s.items.flatMap((i) => i.photoUrls));
  const topFindings = report.keyFindings.slice(0, 3);

  return (
    <div className="max-w-[1000px]">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="text-xs text-muted-foreground">{report.reportNumber}</div>
          <h1 className="font-heading text-2xl font-bold text-foreground">{report.vehicle.title}</h1>
        </div>
        <div className="flex gap-2.5">
          <Button variant="outline" className="rounded-[10px]" onClick={onShare}>
            <Share2 className="h-4 w-4" /> Share
          </Button>
          <Button className="rounded-[10px]" disabled={isDownloading} onClick={onDownload}>
            <Download className="h-4 w-4" /> Download PDF
          </Button>
        </div>
      </div>

      <div
        className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl p-5"
        style={{ background: verdict.bg }}
      >
        <div>
          <div className="text-xs font-semibold uppercase tracking-wide" style={{ color: verdict.color }}>
            Verdict
          </div>
          <div className="font-heading text-xl font-bold" style={{ color: verdict.color }}>
            {verdict.label}
          </div>
        </div>
        <p className="max-w-[560px] text-[13.5px]" style={{ color: verdict.color }}>
          {verdict.note}
        </p>
      </div>

      <div className="mb-6 grid grid-cols-1 gap-4 lg:grid-cols-3">
        <div className="rounded-2xl border border-border bg-white p-5 shadow-sm lg:col-span-2">
          <h3 className="mb-3.5 text-[15px] font-semibold text-foreground">Vehicle Summary</h3>
          <dl className="grid grid-cols-2 gap-3 text-[13.5px] sm:grid-cols-3">
            <Row label="Vehicle" value={report.vehicle.title} />
            <Row label="Registration" value={report.vehicle.registrationNumber || "—"} />
            <Row
              label="Fuel / Transmission"
              value={`${report.vehicle.fuelType} / ${report.vehicle.transmissionType}`}
            />
            <Row label="City" value={report.cityName || "—"} />
            <Row label="Inspection Date" value={formatDate(report.inspectionDate)} />
            <Row label="Inspector" value={report.inspectorName} />
          </dl>
        </div>
        <div className="flex flex-col items-center justify-center gap-2 rounded-2xl border border-border bg-white p-5 shadow-sm">
          <ScoreRing score={report.overallScore ?? 0} size="lg" />
          <StatusBadge status={toDisplayRating(report.rating)} variant="rating" />
        </div>
      </div>

      <div className="mb-6 rounded-2xl border border-border bg-white p-5 shadow-sm">
        <h3 className="mb-4 text-[15px] font-semibold text-foreground">Section-wise Breakdown</h3>
        <div className="space-y-3.5">
          {report.sectionScores.map((section) => (
            <div key={section.sectionId}>
              <div className="mb-1 flex justify-between text-[13.5px]">
                <span className="font-medium text-foreground">{section.sectionName}</span>
                <span className="font-semibold text-foreground">
                  {section.score === null ? "Not scored" : `${section.score}/100`}
                </span>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-gray-100">
                <div
                  className="h-full rounded-full transition-[width]"
                  style={{
                    width: `${section.score ?? 0}%`,
                    background: section.score === null ? "#d1d5db" : scoreColor(section.score),
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {topFindings.length > 0 && (
        <div className="mb-6 rounded-2xl border border-border bg-white p-5 shadow-sm">
          <h3 className="mb-3.5 text-[15px] font-semibold text-foreground">Key Findings</h3>
          <ul className="space-y-2.5">
            {topFindings.map((finding) => (
              <li
                key={`${finding.sectionId}/${finding.itemId}`}
                className="flex items-start gap-2.5 text-[13.5px] text-[#374151]"
              >
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                <span>
                  <strong className="font-medium">{finding.label}</strong>
                  {finding.note ? ` — ${finding.note}` : ""}
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="mb-6 rounded-2xl border border-border bg-white p-5 shadow-sm">
        <h3 className="mb-1 text-[15px] font-semibold text-foreground">Detailed Inspection</h3>
        <Accordion type="multiple" defaultValue={[report.sections[0]?.id]}>
          {report.sections.map((section) => (
            <AccordionItem key={section.id} value={section.id}>
              <AccordionTrigger className="text-[14.5px] font-semibold text-foreground hover:no-underline">
                <span className="flex items-center gap-2.5">
                  {section.name}
                  <span className="text-xs font-medium text-muted-foreground">
                    {section.score === null ? "Not scored" : `${section.score}/100`}
                  </span>
                </span>
              </AccordionTrigger>
              <AccordionContent>
                <ul className="space-y-2.5">
                  {section.items.map((item) => {
                    const displayStatus = item.status ? ITEM_DISPLAY_STATUS[item.status] : null;
                    const Icon = displayStatus ? ITEM_ICON[displayStatus] : null;
                    return (
                      <li key={item.id} className="flex items-start gap-2.5 text-[13.5px]">
                        {Icon && (
                          <Icon
                            className="mt-0.5 h-4 w-4 shrink-0"
                            style={{ color: ITEM_COLOR[displayStatus!] }}
                          />
                        )}
                        <span
                          className={cn(
                            displayStatus === "good" || !displayStatus
                              ? "text-[#374151]"
                              : "font-medium text-foreground"
                          )}
                        >
                          {item.label}
                          {item.numberValue !== undefined && `: ${item.numberValue}`}
                          {item.textValue && `: ${item.textValue}`}
                          {item.note && <span className="text-muted-foreground"> — {item.note}</span>}
                        </span>
                      </li>
                    );
                  })}
                </ul>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>

      <div>
        <h3 className="mb-3.5 text-[15px] font-semibold text-foreground">Photos</h3>
        <PhotoGallery photos={allPhotos} />
      </div>
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-muted-foreground">{label}</dt>
      <dd className="font-medium text-foreground">{value}</dd>
    </div>
  );
}
