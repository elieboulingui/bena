import { SidebarOng } from "./components/sidebar";
import { DashboardShell } from "@/components/layout/dashboard-shell";

export default function ONGLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <DashboardShell sidebar={<SidebarOng />}>{children}</DashboardShell>;
}
