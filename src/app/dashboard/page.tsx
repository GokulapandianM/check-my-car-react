import type { Metadata } from "next";
import { DashboardOverview } from "./_components/DashboardOverview";

export const metadata: Metadata = {
  title: "My Dashboard | Check My Car",
  description: "Manage your vehicle inspections and reports.",
  robots: "noindex, nofollow",
};

export default function DashboardOverviewPage() {
  return <DashboardOverview />;
}
