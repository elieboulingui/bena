import { Sidebar } from "./components/sidebar";
import { DashboardShell } from "@/components/layout/dashboard-shell";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <DashboardShell sidebar={<Sidebar />}>{children}</DashboardShell>;
}
