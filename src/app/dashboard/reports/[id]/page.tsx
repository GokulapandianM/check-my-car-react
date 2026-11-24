import type { Metadata } from "next";
import { ReportDetailClient } from "./_components/ReportDetailClient";

interface ReportDetailPageProps {
  params: { id: string };
}

export function generateMetadata({ params }: ReportDetailPageProps): Metadata {
  return {
    title: `Report ${params.id} | Check My Car`,
    description: "View your vehicle inspection report.",
    robots: "noindex, nofollow",
  };
}

export default function ReportDetailPage({ params }: ReportDetailPageProps) {
  return <ReportDetailClient id={params.id} />;
}
