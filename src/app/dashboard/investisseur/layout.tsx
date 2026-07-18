import { SidebarInvestisseur } from "./components/sidebar";
import { DashboardShell } from "@/components/layout/dashboard-shell";

export default function InvestisseurLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <DashboardShell sidebar={<SidebarInvestisseur />}>{children}</DashboardShell>;
}
