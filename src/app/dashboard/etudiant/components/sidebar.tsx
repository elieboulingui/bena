"use client";

import {
  LayoutDashboard, Library, FileText, FileCheck, ShoppingCart,
  MessagesSquare, Bell, User, BookMarked, Sparkles
} from "lucide-react";
import { SidebarShell, type SidebarNavItem } from "@/components/layout/sidebar-shell";

const NAV: SidebarNavItem[] = [
  { label: "Accueil", href: "/dashboard/etudiant", icon: LayoutDashboard },
  { label: "Bibliothèque", href: "/dashboard/etudiant/bibliotheque", icon: Library },
  { label: "Mémoire", href: "/dashboard/etudiant/memoire", icon: FileText },
  { label: "Ressources", href: "/dashboard/etudiant/ressources", icon: BookMarked },
  { label: "Candidatures", href: "/dashboard/etudiant/candidatures", icon: FileCheck },
  { label: "Commandes", href: "/dashboard/etudiant/commandes", icon: ShoppingCart },
  { label: "Documents", href: "/dashboard/etudiant/documents", icon: FileText },
  { label: "Messagerie", href: "/dashboard/etudiant/messagerie", icon: MessagesSquare },
  { label: "Notifications", href: "/dashboard/etudiant/notifications", icon: Bell },
  { label: "Assistant", href: "/dashboard/etudiant/assistant", icon: Sparkles },
  { label: "Profil", href: "/dashboard/etudiant/profil", icon: User },
];

export function SidebarEtudiant() {
  return <SidebarShell title="Étudiant" base="/dashboard/etudiant" items={NAV} />;
}

export default SidebarEtudiant;
