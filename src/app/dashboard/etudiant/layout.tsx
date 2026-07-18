import { SidebarEtudiant } from "./components/sidebar";
import { DashboardShell } from "@/components/layout/dashboard-shell";

export default function tudiantLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <DashboardShell sidebar={<SidebarEtudiant />}>{children}</DashboardShell>;
}
