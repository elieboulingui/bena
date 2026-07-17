import { RequireAuth } from "@/lib/auth";

export default function AppGroupLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <RequireAuth>{children}</RequireAuth>;
}
