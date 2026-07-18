"use client";

import { ReactNode, useState, useEffect } from "react";
import { X } from "lucide-react";
import { DashboardHeader } from "@/components/layout/dashboard-header";

type DashboardShellProps = {
  sidebar: ReactNode;
  children: ReactNode;
};

export function DashboardShell({ sidebar, children }: DashboardShellProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const check = () => setIsDesktop(window.innerWidth >= 1024);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  const toggleSidebar = () => {
    if (isDesktop) {
      setSidebarCollapsed((v) => !v);
    } else {
      setSidebarOpen((v) => !v);
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-muted/30">
      <DashboardHeader onMenuClick={toggleSidebar} />

      <div className="flex flex-1">
        <div className="contents">
          {!sidebarCollapsed && (
            <div className="hidden lg:contents">{sidebar}</div>
          )}

          {/* Mobile drawer */}
          {sidebarOpen && (
            <div className="fixed inset-0 z-40 lg:hidden">
              <div
                className="absolute inset-0 bg-black/50"
                onClick={() => setSidebarOpen(false)}
                aria-hidden
              />
              <div className="absolute left-0 top-0 flex h-full w-72 max-w-[82%] flex-col bg-sidebar shadow-2xl">
                <button
                  type="button"
                  onClick={() => setSidebarOpen(false)}
                  aria-label="Fermer le menu"
                  className="absolute -right-12 top-3 flex size-10 items-center justify-center rounded-full bg-card text-muted-foreground shadow-lg transition-colors hover:bg-muted"
                >
                  <X className="size-5" />
                </button>
                {sidebar}
              </div>
            </div>
          )}
        </div>

        <main className="min-w-0 flex-1">{children}</main>
      </div>
    </div>
  );
}
