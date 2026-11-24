import { apiClient } from "./client";
import type { ReportListEntry, ReportMeta, ReportViewData } from "@/types/report.types";

export const reportsApi = {
  listMy: (): Promise<ReportListEntry[]> => apiClient.get("/reports/my"),

  getByBooking: (bookingId: string): Promise<ReportMeta> =>
    apiClient.get(`/reports/my/by-booking/${bookingId}`),

  getView: (id: string): Promise<ReportViewData> => apiClient.get(`/reports/my/${id}/view`),

  getDownloadUrl: (id: string): Promise<{ url: string }> =>
    apiClient.get(`/reports/my/${id}/download`),

  // Public — no auth, works whether or not the caller is logged in.
  getPublicView: (shareToken: string): Promise<ReportViewData> =>
    apiClient.get(`/reports/public/${shareToken}/view`),

  getPublicDownloadUrl: (shareToken: string): Promise<{ url: string }> =>
    apiClient.get(`/reports/public/${shareToken}/download`),
};
