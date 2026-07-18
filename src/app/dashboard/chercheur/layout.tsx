import { SidebarChercheur } from "./components/sidebar";
import { DashboardShell } from "@/components/layout/dashboard-shell";

export default function ChercheurLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <DashboardShell sidebar={<SidebarChercheur />}>{children}</DashboardShell>;
}
