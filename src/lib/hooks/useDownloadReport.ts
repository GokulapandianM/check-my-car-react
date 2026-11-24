"use client";

import { useMutation } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { reportsApi } from "@/lib/api/reports.api";
import type { ApiError } from "@/types/api.types";

function openDownload(url: string) {
  // The PDF lives on MinIO behind a presigned URL — a plain same-tab nav
  // would work too, but opening a new tab keeps the report page itself
  // intact if the browser renders the PDF inline instead of downloading it.
  window.open(url, "_blank", "noopener,noreferrer");
}

export function useDownloadReport(reportId: string | null) {
  return useMutation({
    mutationFn: () => reportsApi.getDownloadUrl(reportId!),
    onSuccess: ({ url }) => openDownload(url),
    onError: (err) => toast.error((err as unknown as ApiError)?.message ?? "Couldn't download report"),
  });
}

export function useDownloadPublicReport(shareToken: string) {
  return useMutation({
    mutationFn: () => reportsApi.getPublicDownloadUrl(shareToken),
    onSuccess: ({ url }) => openDownload(url),
    onError: (err) => toast.error((err as unknown as ApiError)?.message ?? "Couldn't download report"),
  });
}
