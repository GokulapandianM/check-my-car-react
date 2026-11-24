import type { Metadata } from "next";
import { BookingsListClient } from "./_components/BookingsListClient";

export const metadata: Metadata = {
  title: "My Bookings | Check My Car",
  description: "View and manage your inspection bookings.",
  robots: "noindex, nofollow",
};

export default function DashboardBookingsPage() {
  return <BookingsListClient />;
}
