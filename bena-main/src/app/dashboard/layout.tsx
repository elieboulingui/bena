"use client";

import { RequireAuth } from "@/lib/auth";

export default function DashboardRootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <RequireAuth>
      <div className="flex min-h-screen flex-col">{children}</div>
    </RequireAuth>
  );
}
