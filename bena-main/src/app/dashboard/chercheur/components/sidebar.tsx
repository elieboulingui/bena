"use client";

import {
  LayoutDashboard, BookOpen, Database, FileCheck, ShoppingCart,
  FileText, MessagesSquare, Bell, User, Newspaper, Sparkles
} from "lucide-react";
import { SidebarShell, type SidebarNavItem } from "@/components/layout/sidebar-shell";

const NAV: SidebarNavItem[] = [
  { label: "Accueil", href: "/dashboard/chercheur", icon: LayoutDashboard },
  { label: "Études", href: "/dashboard/chercheur/etudes", icon: BookOpen },
  { label: "Datasets", href: "/dashboard/chercheur/datasets", icon: Database },
  { label: "Publications", href: "/dashboard/chercheur/publications", icon: Newspaper },
  { label: "Candidatures", href: "/dashboard/chercheur/candidatures", icon: FileCheck },
  { label: "Commandes", href: "/dashboard/chercheur/commandes", icon: ShoppingCart },
  { label: "Documents", href: "/dashboard/chercheur/documents", icon: FileText },
  { label: "Messagerie", href: "/dashboard/chercheur/messagerie", icon: MessagesSquare },
  { label: "Notifications", href: "/dashboard/chercheur/notifications", icon: Bell },
  { label: "Assistant", href: "/dashboard/chercheur/assistant", icon: Sparkles },
  { label: "Profil", href: "/dashboard/chercheur/profil", icon: User },
];

export function SidebarChercheur() {
  return <SidebarShell title="Chercheur" base="/dashboard/chercheur" items={NAV} />;
}

export default SidebarChercheur;
