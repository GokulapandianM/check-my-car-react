import type { Metadata } from "next";
import { VehiclesListClient } from "./_components/VehiclesListClient";

export const metadata: Metadata = {
  title: "My Vehicles | Check My Car",
  description: "Manage your saved vehicles.",
  robots: "noindex, nofollow",
};

export default function DashboardVehiclesPage() {
  return <VehiclesListClient />;
}
