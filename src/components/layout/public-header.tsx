"use client";

import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";
import { Menu, X, LogIn, ShoppingCart, Package } from "lucide-react";
import { BenaLogo } from "@/components/brand/logo";
import { Button } from "@/components/ui/button";
import { useCart } from "@/lib/cart";
import { useOrders } from "@/lib/orders";
import { cn } from "@/lib/utils";

const LINKS = [
  { label: "Marketplace", href: "/marketplace" },
  { label: "Appels d'offres", href: "/appels-offres" },
  { label: "Actualités", href: "/actualites" },
  { label: "Partenaires", href: "/partenaires" },
  { label: "BENA Services", href: "/bena-services" },
  { label: "Fonctionnalités", href: "/fonctionnalites" },
  { label: "À propos", href: "/apropos" },
];

export function PublicHeader() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const { count } = useCart();
  const { orders } = useOrders();
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/90 backdrop-blur supports-[backdrop-filter]:bg-background/70">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
        <Link href="/" className="flex items-center">
          <BenaLogo />
        </Link>
        <nav className="hidden items-center gap-1 md:flex">
          {LINKS.map((l) => {
            const active = pathname === l.href;
            return (
              <Link
                key={l.href}
                href={l.href}
                className={cn(
                  "rounded-md px-3 py-2 text-sm font-medium transition-colors",
                  active
                    ? "bg-primary text-primary-foreground shadow-lg shadow-primary/30"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                )}
              >
                {l.label}
              </Link>
            );
          })}
        </nav>
        <div className="hidden items-center gap-2 md:flex">
          <Button variant="ghost" size="icon" asChild className="relative" title="Mes commandes">
            <Link href="/mes-commandes">
              <Package className="size-5" />
              {orders.length > 0 && (
                <span className="absolute -right-0.5 -top-0.5 grid size-4 place-items-center rounded-full bg-primary text-[10px] font-bold text-primary-foreground">
                  {orders.length}
                </span>
              )}
            </Link>
          </Button>
          <Button variant="ghost" size="icon" asChild className="relative" title="Panier">
            <Link href="/panier">
              <ShoppingCart className="size-5" />
              {count > 0 && (
                <span className="absolute -right-0.5 -top-0.5 grid size-4 place-items-center rounded-full bg-primary text-[10px] font-bold text-primary-foreground">
                  {count}
                </span>
              )}
            </Link>
          </Button>
          <Button variant="ghost" asChild>
            <Link href="/auth/connexion">
              <LogIn className="mr-2 size-4" /> Connexion
            </Link>
          </Button>
          <Button asChild className="bg-bena-gradient">
            <Link href="/auth/inscription">Créer un compte</Link>
          </Button>
        </div>
        <button
          className="inline-flex items-center justify-center rounded-md p-2 md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label="Menu"
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>
      {open && (
        <div className="border-t bg-background md:hidden">
          <nav className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-3">
            {LINKS.map((l) => {
              const active = pathname === l.href;
              return (
                <Link
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className={cn(
                    "rounded-md px-3 py-2 text-sm font-medium transition-colors",
                    active
                      ? "bg-primary text-primary-foreground shadow-lg shadow-primary/30"
                      : "text-muted-foreground hover:bg-muted hover:text-foreground"
                  )}
                >
                  {l.label}
                </Link>
              );
            })}
            <Link
              href="/mes-commandes"
              onClick={() => setOpen(false)}
              className="rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            >
              Mes commandes
            </Link>
            <div className="mt-2 flex flex-col gap-2">
              <Button variant="outline" asChild>
                <Link href="/auth/connexion">Connexion</Link>
              </Button>
              <Button asChild className="bg-bena-gradient">
                <Link href="/auth/inscription">Créer un compte</Link>
              </Button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
