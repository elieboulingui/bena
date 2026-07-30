import { SidebarAdmin } from "./components/sidebar";
import { DashboardShell } from "@/components/layout/dashboard-shell";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <DashboardShell sidebar={<SidebarAdmin />}>{children}</DashboardShell>;
}
