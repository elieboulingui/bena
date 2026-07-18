import { SidebarFournisseur } from "./components/sidebar";
import { DashboardShell } from "@/components/layout/dashboard-shell";

export default function FournisseurLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <DashboardShell sidebar={<SidebarFournisseur />}>{children}</DashboardShell>;
}
