import type { Metadata } from "next";
import { PaymentsListClient } from "./_components/PaymentsListClient";

export const metadata: Metadata = {
  title: "Payments & Invoices | Check My Car",
  description: "View your payment history and download invoices.",
  robots: "noindex, nofollow",
};

export default function DashboardPaymentsPage() {
  return <PaymentsListClient />;
}
