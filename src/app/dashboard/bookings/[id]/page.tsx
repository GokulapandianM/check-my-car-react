import type { Metadata } from "next";
import { BookingDetailClient } from "./_components/BookingDetailClient";

interface BookingDetailPageProps {
  params: { id: string };
}

export function generateMetadata({ params }: BookingDetailPageProps): Metadata {
  return {
    title: `Booking ${params.id} | Check My Car`,
    description: "View your inspection booking details.",
    robots: "noindex, nofollow",
  };
}

export default function BookingDetailPage({ params }: BookingDetailPageProps) {
  return <BookingDetailClient id={params.id} />;
}
