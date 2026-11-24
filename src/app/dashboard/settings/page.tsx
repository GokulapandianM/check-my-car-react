import type { Metadata } from "next";
import { SettingsClient } from "./_components/SettingsClient";

export const metadata: Metadata = {
  title: "Settings | Check My Car",
  description: "Manage your account settings and preferences.",
  robots: "noindex, nofollow",
};

export default function DashboardSettingsPage() {
  return <SettingsClient />;
}
