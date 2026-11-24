"use client";

import { useQuery } from "@tanstack/react-query";
import { reportsApi } from "@/lib/api/reports.api";

export function useReportViewQuery(reportId: string | null) {
  return useQuery({
    queryKey: ["reports", "view", reportId],
    queryFn: () => reportsApi.getView(reportId!),
    enabled: !!reportId,
  });
}
