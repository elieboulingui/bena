"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ShoppingCart,
  Trash2,
  Minus,
  Plus,
  ArrowRight,
  Package,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import { useCart } from "@/lib/cart";
import { LISTINGS } from "@/lib/mock-data";

export default function CartPage() {
  const { items, setQty, remove, count } = useCart();
  const router = useRouter();

  const subtotal = items.reduce((sum, i) => {
    const price = Number(i.price.replace(/\s/g, "")) || 0;
    return sum + price * i.qty;
  }, 0);
  const serviceFee = Math.round(subtotal * 0.03);
  const total = subtotal + serviceFee;

  if (items.length === 0) {
    return (
      <div className="mx-auto flex max-w-2xl flex-col items-center gap-4 px-4 py-20 text-center">
        <span className="grid size-16 place-items-center rounded-full bg-muted text-muted-foreground">
          <ShoppingCart className="size-8" />
        </span>
        <h1 className="text-2xl font-bold">Votre panier est vide</h1>
        <p className="text-muted-foreground">
          Parcourez la marketplace et ajoutez des produits pour passer commande.
        </p>
        <Button asChild className="bg-bena-gradient">
          <Link href="/marketplace">Découvrir la marketplace <ArrowRight className="ml-2 size-4" /></Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl space-y-6 px-4 py-8 sm:px-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Panier</h1>
        <p className="text-sm text-muted-foreground">{count} article(s) · achat direct sur BENA</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-3 lg:col-span-2">
          {items.map((i) => {
            const Icon = LISTINGS.find((l) => l.id === i.id)?.icon ?? Package;
            return (
            <Card key={i.id}>
              <CardContent className="flex items-center gap-4 p-4">
                <span className="grid size-12 shrink-0 place-items-center rounded-lg bg-primary/10 text-primary">
                  <Icon className="size-6" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate font-semibold">{i.title}</p>
                  <p className="text-xs text-muted-foreground">{i.price} {i.unit} · {i.location}</p>
                  <div className="mt-1 flex items-center gap-2">
                    <Avatar className="size-5">
                      <AvatarFallback className={`${i.avatarColor} text-[10px]`}>{i.initials}</AvatarFallback>
                    </Avatar>
                    <span className="text-xs text-muted-foreground">{i.seller}</span>
                  </div>
                </div>
                <div className="flex items-center rounded-lg border">
                  <button onClick={() => setQty(i.id, i.qty - 1)} className="grid size-8 place-items-center text-muted-foreground hover:text-foreground" aria-label="Moins">
                    <Minus className="size-4" />
                  </button>
                  <span className="w-8 text-center text-sm font-semibold">{i.qty}</span>
                  <button onClick={() => setQty(i.id, i.qty + 1)} className="grid size-8 place-items-center text-muted-foreground hover:text-foreground" aria-label="Plus">
                    <Plus className="size-4" />
                  </button>
                </div>
                <Button variant="ghost" size="icon" onClick={() => remove(i.id)} className="text-destructive" aria-label="Retirer">
                  <Trash2 className="size-4" />
                </Button>
              </CardContent>
            </Card>
            );
          })}
        </div>

        <div>
          <Card className="sticky top-20">
            <CardContent className="space-y-4 p-5">
              <h2 className="font-semibold">Récapitulatif</h2>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Sous-total</span>
                <span className="font-semibold">{subtotal.toLocaleString("fr-FR")} FCFA</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Frais de service (3%)</span>
                <span className="font-medium">{serviceFee.toLocaleString("fr-FR")} FCFA</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Livraison</span>
                <span className="font-medium">À convenir</span>
              </div>
              <Separator />
              <div className="flex justify-between">
                <span className="font-semibold">Total estimé</span>
                <span className="font-bold text-primary">{total.toLocaleString("fr-FR")} FCFA</span>
              </div>
              <Button onClick={() => router.push("/paiement")} size="lg" className="w-full bg-bena-gradient">
                Passer au paiement <ArrowRight className="ml-2 size-4" />
              </Button>
              <Button variant="outline" asChild className="w-full">
                <Link href="/marketplace">Continuer mes achats</Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
