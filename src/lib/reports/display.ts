import type { InspectionRating, InspectionVerdict } from "@/types/report.types";

// StatusBadge's "rating" variant only knows 4 tiers (no backend rating is
// "CRITICAL" distinct from "POOR" visually — the badge collapses them to
// the same worst-tier styling since the UI's never had a 5th tier).
export type DisplayRating = "EXCELLENT" | "GOOD" | "FAIR" | "POOR";

export function toDisplayRating(rating: InspectionRating | null): DisplayRating {
  switch (rating) {
    case "excellent":
      return "EXCELLENT";
    case "good":
      return "GOOD";
    case "fair":
      return "FAIR";
    case "poor":
    case "critical":
      return "POOR";
    default:
      return "POOR";
  }
}

export interface VerdictMeta {
  label: string;
  color: string;
  bg: string;
  note: string;
}

export const VERDICT_META: Record<InspectionVerdict, VerdictMeta> = {
  recommended: {
    label: "RECOMMENDED ✓",
    color: "#15803d",
    bg: "#dcfce7",
    note: "No critical issues found — this vehicle checked out well across the inspection.",
  },
  recommended_with_conditions: {
    label: "RECOMMENDED WITH CONDITIONS ⚠",
    color: "#b45309",
    bg: "#fef3c7",
    note: "Some items need attention — review the key findings below before proceeding.",
  },
  not_recommended: {
    label: "NOT RECOMMENDED ✕",
    color: "#c9282f",
    bg: "#fee2e2",
    note: "Critical issues were found during inspection — proceed with caution.",
  },
};

export const DEFAULT_VERDICT_META: VerdictMeta = {
  label: "PENDING REVIEW",
  color: "#6B7280",
  bg: "#f1f3f5",
  note: "This report hasn't been scored yet.",
};
