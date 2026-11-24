import { LayoutDashboard, CalendarCheck, Users, BarChart3 } from "lucide-react";
import { Sidebar, type SidebarNavItem } from "@/components/shared/Sidebar";

const NAV_ITEMS: SidebarNavItem[] = [
  { href: "/admin", label: "CRM Dashboard", icon: <LayoutDashboard className="h-4 w-4" /> },
  { href: "/admin/bookings", label: "Bookings", icon: <CalendarCheck className="h-4 w-4" /> },
  { href: "/admin/inspectors", label: "Inspectors", icon: <Users className="h-4 w-4" /> },
  { href: "/admin/analytics", label: "Analytics", icon: <BarChart3 className="h-4 w-4" /> },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar title="Admin" items={NAV_ITEMS} />
      <main className="flex-1 p-8">{children}</main>
    </div>
  );
}
