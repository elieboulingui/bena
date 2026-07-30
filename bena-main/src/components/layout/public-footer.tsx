import Link from "next/link";
import { BenaLogo } from "@/components/brand/logo";
import { Leaf, Mail, Phone, MapPin } from "lucide-react";

export function PublicFooter() {
  return (
    <footer className="border-t bg-muted/30">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:px-6 md:grid-cols-4">
        <div className="space-y-3">
          <BenaLogo />
          <p className="text-sm text-muted-foreground">
            La plateforme numérique qui connecte l&apos;écosystème agricole
            gabonais : producteurs, coopératives, acheteurs, fournisseurs et
            institutions.
          </p>
        </div>
        <div>
          <h4 className="mb-3 text-sm font-semibold">Plateforme</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li>
              <Link
                href="/marketplace"
                className="transition-colors hover:text-primary"
              >
                Marketplace
              </Link>
            </li>
            <li>
              <Link
                href="/appels-offres"
                className="transition-colors hover:text-primary"
              >
                Appels d&apos;offres
              </Link>
            </li>
            <li>
              <Link
                href="/reseau"
                className="transition-colors hover:text-primary"
              >
                Réseau
              </Link>
            </li>
            <li>
              <Link
                href="/documents"
                className="transition-colors hover:text-primary"
              >
                Centre documentaire
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <h4 className="mb-3 text-sm font-semibold">Modules</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li>
              <Link
                href="/banque"
                className="transition-colors hover:text-primary"
              >
                Banque
              </Link>
            </li>
            <li>
              <Link
                href="/assurance"
                className="transition-colors hover:text-primary"
              >
                Assurance
              </Link>
            </li>
            <li>
              <Link
                href="/transport"
                className="transition-colors hover:text-primary"
              >
                Transport
              </Link>
            </li>
            <li>
              <Link
                href="/emploi"
                className="transition-colors hover:text-primary"
              >
                Emploi
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <h4 className="mb-3 text-sm font-semibold">Contact</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li className="flex items-center gap-2">
              <MapPin className="size-4 text-primary" /> Libreville, Gabon
            </li>
            <li className="flex items-center gap-2">
              <Phone className="size-4 text-primary" /> +241 77 00 00 00
            </li>
            <li className="flex items-center gap-2">
              <Mail className="size-4 text-primary" /> contact@benagabon.com
            </li>
            <li className="flex items-center gap-2">
              <Leaf className="size-4 text-primary" /> BENA Services
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t py-4">
        <p className="text-center text-xs text-muted-foreground">
          © {new Date().getFullYear()} BENA — Plateforme numérique agricole
          gabonaise. Tous droits réservés.
        </p>
      </div>
    </footer>
  );
}
