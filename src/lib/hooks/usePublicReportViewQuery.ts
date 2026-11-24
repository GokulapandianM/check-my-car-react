"use client";

import { useQuery } from "@tanstack/react-query";
import { reportsApi } from "@/lib/api/reports.api";

export function usePublicReportViewQuery(shareToken: string) {
  return useQuery({
    queryKey: ["reports", "public", shareToken],
    queryFn: () => reportsApi.getPublicView(shareToken),
    retry: 1,
  });
}
