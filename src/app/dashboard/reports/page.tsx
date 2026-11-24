import type { Metadata } from "next";
import { ReportsListClient } from "./_components/ReportsListClient";

export const metadata: Metadata = {
  title: "My Reports | Check My Car",
  description: "View and download your inspection reports.",
  robots: "noindex, nofollow",
};

export default function DashboardReportsPage() {
  return <ReportsListClient />;
}
