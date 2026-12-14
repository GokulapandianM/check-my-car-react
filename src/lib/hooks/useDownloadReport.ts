"use client";

import { useMutation } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { reportsApi } from "@/lib/api/reports.api";
import type { ApiError } from "@/types/api.types";

// Mobile browsers (iOS Safari in particular) only allow window.open() when
// it's called synchronously inside a user gesture's call stack — once we
// `await` the presigned-url fetch first, the gesture has "expired" and the
// popup is silently blocked. Desktop browsers are lenient about this, which
// is why this only broke on mobile. Opening the blank tab up front (still
// inside the click handler's call stack) and redirecting it once the real
// URL comes back keeps the popup allowed everywhere.
function useDownloadMutation(fetchDownloadUrl: () => Promise<{ url: string }>) {
  return useMutation({
    mutationFn: async () => {
      const tab = window.open("", "_blank", "noopener,noreferrer");
      try {
        const { url } = await fetchDownloadUrl();
        if (tab) {
          tab.location.href = url;
        } else {
          // Popup got blocked anyway (e.g. user disabled popups) — fall
          // back to a same-tab navigation so the download still happens.
          window.location.href = url;
        }
        return { url };
      } catch (err) {
        tab?.close();
        throw err;
      }
    },
    onError: (err) => toast.error((err as unknown as ApiError)?.message ?? "Couldn't download report"),
  });
}

export function useDownloadReport(reportId: string | null) {
  return useDownloadMutation(() => reportsApi.getDownloadUrl(reportId!));
}

export function useDownloadPublicReport(shareToken: string) {
  return useDownloadMutation(() => reportsApi.getPublicDownloadUrl(shareToken));
}
