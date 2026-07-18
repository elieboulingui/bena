"use client";

import Link from "next/link";
import { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Minus,
  Plus,
  Truck,
  MapPin,
} from "lucide-react";
import { useOrders } from "@/lib/orders";
import { LISTINGS } from "@/lib/mock-data";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { Package } from "lucide-react";
import { toast } from "sonner";

const DELIVERY_FEE = 2500;
const SERVICE_RATE = 0.03;

export default function EditOrderPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const { orders, updateOrder } = useOrders();
  const order = orders.find((o) => o.id === id);

  const [items, setItems] = useState(order ? order.items.map((i) => ({ ...i })) : []);
  const [deliver, setDeliver] = useState(order?.deliver ?? false);
  const [address, setAddress] = useState(order?.address ?? "");
  const [name, setName] = useState(order?.name ?? "");

  if (!order) {
    return (
      <div className="mx-auto flex max-w-2xl flex-col items-center gap-4 px-4 py-20 text-center">
        <span className="grid size-16 place-items-center rounded-full bg-muted text-muted-foreground">
          <Package className="size-8" />
        </span>
        <h1 className="text-2xl font-bold">Commande introuvable</h1>
        <Button asChild className="bg-bena-gradient">
          <Link href="/mes-commandes">Retour à mes commandes</Link>
        </Button>
      </div>
    );
  }

  const subtotal = items.reduce((sum, i) => {
    const price = Number(i.price.replace(/\s/g, "")) || 0;
    return sum + price * i.qty;
  }, 0);
  const deliveryFee = deliver ? DELIVERY_FEE : 0;
  const serviceFee = Math.round(subtotal * SERVICE_RATE);
  const total = subtotal + deliveryFee + serviceFee;

  const setQty = (itemId: string, qty: number) =>
    setItems((prev) => prev.map((i) => (i.id === itemId ? { ...i, qty: Math.max(1, qty) } : i)));

  const save = () => {
    if (name.trim().length < 3) {
      toast.error("Nom de commande requis");
      return;
    }
    if (deliver && address.trim().length < 5) {
      toast.error("Adresse de livraison requise");
      return;
    }
    updateOrder(order.id, {
      name: name.trim(),
      items,
      subtotal,
      deliveryFee,
      serviceFee,
      total,
      deliver,
      address: deliver ? address.trim() : undefined,
    });
    toast.success("Commande mise à jour", { description: name.trim() });
    router.push("/mes-commandes");
  };

  return (
    <div className="mx-auto w-full max-w-3xl space-y-6 px-4 py-8 sm:px-6">
      <div>
        <Button variant="ghost" asChild className="mb-2 -ml-2 text-muted-foreground">
          <Link href="/mes-commandes"><ArrowLeft className="mr-2 size-4" /> Retour</Link>
        </Button>
        <h1 className="text-3xl font-bold tracking-tight">Modifier la commande</h1>
        <p className="text-sm text-muted-foreground">{order.id}</p>
      </div>

      <Card>
        <CardContent className="space-y-4 p-5">
          <div>
            <label className="mb-1.5 block text-sm font-medium">Nom de la commande</label>
            <Input value={name} onChange={(e) => setName(e.target.value)} />
          </div>

          <div className="space-y-3">
            {items.map((i) => {
              const Icon = LISTINGS.find((l) => l.id === i.id)?.icon ?? Package;
              return (
                <div key={i.id} className="flex items-center gap-3 rounded-lg border p-3">
                  <span className="grid size-9 shrink-0 place-items-center rounded-md bg-primary/10 text-primary">
                    <Icon className="size-4" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium">{i.title}</p>
                    <p className="text-xs text-muted-foreground">{i.price} {i.unit}</p>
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
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="space-y-4 p-5">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-semibold">Livraison</h2>
              <p className="text-xs text-muted-foreground">Souhaitez-vous être livré ?</p>
            </div>
            <button
              type="button"
              onClick={() => setDeliver((v) => !v)}
              className={`relative h-6 w-11 rounded-full transition-colors ${deliver ? "bg-primary" : "bg-muted"}`}
              role="switch"
              aria-checked={deliver}
              aria-label="Se faire livrer"
            >
              <span className={`absolute top-0.5 size-5 rounded-full bg-white shadow transition-all ${deliver ? "left-[22px]" : "left-0.5"}`} />
            </button>
          </div>
          {deliver && (
            <div>
              <label className="mb-1.5 block text-sm font-medium">Adresse de livraison</label>
              <div className="relative">
                <MapPin className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                <Input className="pl-9" placeholder="Quartier, rue, ville…" value={address} onChange={(e) => setAddress(e.target.value)} />
              </div>
            </div>
          )}
          {!deliver && (
            <p className="flex items-center gap-2 text-xs text-muted-foreground">
              <Truck className="size-4" /> Retrait sur place : {order.pickupLocation ?? "chez le vendeur"}
            </p>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardContent className="space-y-3 p-5">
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
            <span className="font-medium">{deliver ? `${deliveryFee.toLocaleString("fr-FR")} FCFA` : "Retrait"}</span>
          </div>
          <Separator />
          <div className="flex justify-between">
            <span className="font-semibold">Nouveau total</span>
            <span className="font-bold text-primary">{total.toLocaleString("fr-FR")} FCFA</span>
          </div>
          <Button onClick={save} size="lg" className="w-full bg-bena-gradient">
            Enregistrer les modifications <ArrowRight className="ml-2 size-4" />
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
