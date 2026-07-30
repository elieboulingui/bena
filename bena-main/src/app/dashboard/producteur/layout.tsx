import { SidebarProducteur } from "./components/sidebar";
import { DashboardShell } from "@/components/layout/dashboard-shell";

export default function ProducteurLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <DashboardShell sidebar={<SidebarProducteur />}>{children}</DashboardShell>;
}
