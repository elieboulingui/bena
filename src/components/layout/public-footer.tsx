import Link from "next/link";
import { BenaLogo } from "@/components/brand/logo";
import { Leaf, Mail, Phone, MapPin } from "lucide-react";

export function PublicFooter() {
  return (
    <footer className="border-t bg-muted/40">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:px-6 md:grid-cols-4">
        <div className="space-y-3">
          <BenaLogo />
          <p className="text-sm text-muted-foreground">
            La plateforme numérique qui connecte l&apos;écosystème agricole :
            producteurs, coopératives, acheteurs, fournisseurs et institutions.
          </p>
        </div>
        <div>
          <h4 className="mb-3 text-sm font-semibold">Plateforme</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><Link href="/marketplace" className="hover:text-foreground">Marketplace</Link></li>
            <li><Link href="/appels-offres" className="hover:text-foreground">Appels d&apos;offres</Link></li>
            <li><Link href="/reseau" className="hover:text-foreground">Réseau</Link></li>
            <li><Link href="/documents" className="hover:text-foreground">Centre documentaire</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="mb-3 text-sm font-semibold">Modules</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><Link href="/banque" className="hover:text-foreground">Banque</Link></li>
            <li><Link href="/assurance" className="hover:text-foreground">Assurance</Link></li>
            <li><Link href="/transport" className="hover:text-foreground">Transport</Link></li>
            <li><Link href="/emploi" className="hover:text-foreground">Emploi</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="mb-3 text-sm font-semibold">Contact</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li className="flex items-center gap-2"><MapPin className="size-4" /> Ouagadougou, Burkina Faso</li>
            <li className="flex items-center gap-2"><Phone className="size-4" /> +226 00 00 00 00</li>
            <li className="flex items-center gap-2"><Mail className="size-4" /> contact@bena.agri</li>
            <li className="flex items-center gap-2"><Leaf className="size-4" /> BENA Services</li>
          </ul>
        </div>
      </div>
      <div className="border-t py-4">
        <p className="text-center text-xs text-muted-foreground">
          © {new Date().getFullYear()} BENA — Plateforme numérique agricole. Tous droits réservés.
        </p>
      </div>
    </footer>
  );
}
