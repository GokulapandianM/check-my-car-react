import type { Metadata } from "next";
import { PublicReportClient } from "./_components/PublicReportClient";

export const metadata: Metadata = {
  title: "Vehicle Inspection Report | Check My Car",
  description: "View a shared vehicle inspection report.",
  robots: "noindex, nofollow",
};

interface PublicReportPageProps {
  params: { shareToken: string };
}

export default function PublicReportPage({ params }: PublicReportPageProps) {
  return <PublicReportClient shareToken={params.shareToken} />;
}
