"use client";

import { useQuery } from "@tanstack/react-query";
import { reportsApi } from "@/lib/api/reports.api";

export function useMyReportsQuery() {
  return useQuery({
    queryKey: ["reports", "my"],
    queryFn: () => reportsApi.listMy(),
  });
}
