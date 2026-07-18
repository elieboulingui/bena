import { SidebarTransporteur } from "./components/sidebar";
import { DashboardShell } from "@/components/layout/dashboard-shell";

export default function TransporteurLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <DashboardShell sidebar={<SidebarTransporteur />}>{children}</DashboardShell>;
}
