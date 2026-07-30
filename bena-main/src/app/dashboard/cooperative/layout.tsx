import { SidebarCooperative } from "./components/sidebar";
import { DashboardShell } from "@/components/layout/dashboard-shell";

export default function CooprativeLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <DashboardShell sidebar={<SidebarCooperative />}>{children}</DashboardShell>;
}
