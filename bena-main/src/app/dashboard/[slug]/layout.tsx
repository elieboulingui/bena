"use client";

import { ReactNode, useEffect, useState, use } from "react";
import { DashboardShell } from "@/components/layout/dashboard-shell";

const ROLE_SIDEBARS: Record<string, () => Promise<{ default: React.ComponentType<any> }>> = {
  admin: () => import("@/app/dashboard/admin/components/sidebar"),
  "agro-business": () => import("@/app/dashboard/agro-business/components/sidebar"),
  assurance: () => import("@/app/dashboard/assurance/components/sidebar"),
  banque: () => import("@/app/dashboard/banque/components/sidebar"),
  chercheur: () => import("@/app/dashboard/chercheur/components/sidebar"),
  cooperative: () => import("@/app/dashboard/cooperative/components/sidebar"),
  etudiant: () => import("@/app/dashboard/etudiant/components/sidebar"),
  fournisseur: () => import("@/app/dashboard/fournisseur/components/sidebar"),
  "institution-publique": () => import("@/app/dashboard/institution-publique/components/sidebar"),
  investisseur: () => import("@/app/dashboard/investisseur/components/sidebar"),
  microfinance: () => import("@/app/dashboard/microfinance/components/sidebar"),
  ong: () => import("@/app/dashboard/ong/components/sidebar"),
  "organisation-agricole": () => import("@/app/dashboard/organisation-agricole/components/sidebar"),
  producteur: () => import("@/app/dashboard/producteur/components/sidebar"),
  transporteur: () => import("@/app/dashboard/transporteur/components/sidebar"),
};

export default function SlugLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ slug: string }>;
}) {
  const { slug } = use(params);
  const [SidebarComponent, setSidebarComponent] = useState<React.ComponentType<any> | null>(null);

  useEffect(() => {
    const loader = ROLE_SIDEBARS[slug];
    if (!loader) {
      setSidebarComponent(null);
      return;
    }
    let cancelled = false;
    loader().then((m) => {
      if (!cancelled) setSidebarComponent(() => m.default);
    });
    return () => {
      cancelled = true;
    };
  }, [slug]);

  if (!SidebarComponent) {
    return <>{children}</>;
  }

  return (
    <DashboardShell sidebar={<SidebarComponent />}>
      {children}
    </DashboardShell>
  );
}
