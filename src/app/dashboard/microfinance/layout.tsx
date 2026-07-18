import { SidebarMicrofinance } from "./components/sidebar";
import { DashboardShell } from "@/components/layout/dashboard-shell";

export default function MicrofinanceLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <DashboardShell sidebar={<SidebarMicrofinance />}>{children}</DashboardShell>;
}
