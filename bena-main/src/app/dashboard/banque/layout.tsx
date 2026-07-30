import { SidebarBanque } from "./components/sidebar";
import { DashboardShell } from "@/components/layout/dashboard-shell";

export default function BanqueLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <DashboardShell sidebar={<SidebarBanque />}>{children}</DashboardShell>;
}
