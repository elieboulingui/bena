"use client";

import Link from "next/link";
import { useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ShoppingBag,
  Smartphone,
  CreditCard,
  Truck,
  Check,
  ShieldCheck,
  MapPin,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { useCart } from "@/lib/cart";
import { useOrders } from "@/lib/orders";
import { LISTINGS, MEMBERS, currentUser } from "@/lib/mock-data";
import { Package } from "lucide-react";
import { toast } from "sonner";

const PAYMENT_METHODS = [
  {
    id: "orange",
    label: "Orange Money",
    description: "Paiement mobile sécurisé",
    icon: Smartphone,
  },
  {
    id: "moov",
    label: "Moov Money",
    description: "Paiement mobile sécurisé",
    icon: Smartphone,
  },
  {
    id: "card",
    label: "Carte bancaire",
    description: "Visa / Mastercard",
    icon: CreditCard,
  },
  {
    id: "delivery",
    label: "Paiement à la livraison",
    description: "Espèces ou mobile à la réception",
    icon: Truck,
  },
] as const;

type PaymentId = (typeof PAYMENT_METHODS)[number]["id"];

const DELIVERY_FEE = 2500;
const SERVICE_RATE = 0.03;

export default function PaymentPage() {
  const { items, clear } = useCart();
  const { addOrder } = useOrders();
  const [method, setMethod] = useState<PaymentId>("orange");
  const [phone, setPhone] = useState("");
  const [deliver, setDeliver] = useState(false);
  const [address, setAddress] = useState("");
  const [orderName, setOrderName] = useState("");
  const [paid, setPaid] = useState(false);

  const subtotal = items.reduce((sum, i) => {
    const price = Number(i.price.replace(/\s/g, "")) || 0;
    return sum + price * i.qty;
  }, 0);

  const deliveryFee = deliver ? DELIVERY_FEE : 0;
  const serviceFee = Math.round(subtotal * SERVICE_RATE);
  const total = subtotal + deliveryFee + serviceFee;

  if (items.length === 0 && !paid) {
    return (
      <div className="mx-auto flex max-w-2xl flex-col items-center gap-4 px-4 py-20 text-center">
        <span className="grid size-16 place-items-center rounded-full bg-muted text-muted-foreground">
          <ShoppingBag className="size-8" />
        </span>
        <h1 className="text-2xl font-bold">Aucune commande en cours</h1>
        <p className="text-muted-foreground">
          Ajoutez des produits à votre panier pour procéder au paiement.
        </p>
        <Button asChild className="bg-bena-gradient">
          <Link href="/marketplace">Découvrir la marketplace <ArrowRight className="ml-2 size-4" /></Link>
        </Button>
      </div>
    );
  }

  const pay = () => {
    if ((method === "orange" || method === "moov") && phone.trim().length < 8) {
      toast.error("Numéro introuvable", {
        description: "Saisissez un numéro de mobile money valide.",
      });
      return;
    }
    if (deliver && address.trim().length < 5) {
      toast.error("Adresse requise", {
        description: "Indiquez une adresse de livraison complète.",
      });
      return;
    }
    if (orderName.trim().length < 3) {
      toast.error("Nom de commande requis", {
        description: "Donnez un nom à votre commande (ex. Commande maïs juillet).",
      });
      return;
    }
    addOrder({
      name: orderName.trim(),
      items,
      subtotal,
      deliveryFee,
      serviceFee,
      total,
      paymentMethod: PAYMENT_METHODS.find((m) => m.id === method)?.label ?? method,
      deliver,
      address: deliver ? address.trim() : undefined,
      pickupLocation: !deliver
        ? (() => {
            const seller = items[0]?.seller;
            const member = MEMBERS.find((m) => m.name === seller);
            return member ? `${member.name} — ${member.address}` : seller;
          })()
        : undefined,
      sellerPhone: (() => {
        const member = MEMBERS.find((m) => m.name === items[0]?.seller);
        return member?.phone;
      })(),
      clientPhone: (method === "orange" || method === "moov" ? phone.trim() : currentUser.phone) || undefined,
    });
    setPaid(true);
    toast.success("Paiement initié", {
      description: deliver
        ? "Votre commande sera livrée à l'adresse indiquée."
        : "Vous serez informé du point de retrait.",
    });
    clear();
    setTimeout(() => setPaid(false), 4000);
  };

  if (paid) {
    return (
      <div className="mx-auto flex max-w-2xl flex-col items-center gap-4 px-4 py-20 text-center">
        <span className="grid size-16 place-items-center rounded-full bg-emerald-600 text-white">
          <Check className="size-8" />
        </span>
        <h1 className="text-2xl font-bold">Paiement en cours</h1>
        <p className="text-muted-foreground">
          Commande « {orderName} » initiée. Le vendeur sera notifié et vous recevrez une confirmation.
        </p>
        <Button asChild className="bg-bena-gradient">
          <Link href="/marketplace">Retour à la marketplace</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="mx-auto w-full max-w-5xl space-y-6 px-4 py-8 sm:px-6">
      <div>
        <Button variant="ghost" asChild className="mb-2 -ml-2 text-muted-foreground">
          <Link href="/panier"><ArrowLeft className="mr-2 size-4" /> Retour au panier</Link>
        </Button>
        <h1 className="text-3xl font-bold tracking-tight">Paiement</h1>
        <p className="text-sm text-muted-foreground">Finalisez votre commande en toute sécurité.</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-3 lg:col-span-2">
          <Card>
            <CardContent className="space-y-4 p-5">
              <h2 className="font-semibold">Détails de la commande</h2>
              <div>
                <label className="mb-1.5 block text-sm font-medium">Nom de la commande</label>
                <Input
                  placeholder="ex. Commande maïs juillet"
                  value={orderName}
                  onChange={(e) => setOrderName(e.target.value)}
                />
                <p className="mt-1.5 text-xs text-muted-foreground">
                  Donnez un nom à votre commande, utile pour le suivi auprès du vendeur.
                </p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="space-y-4 p-5">
              <h2 className="font-semibold">Mode de paiement</h2>
              <div className="grid gap-3 sm:grid-cols-2">
                {PAYMENT_METHODS.map((m) => {
                  const active = method === m.id;
                  return (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => setMethod(m.id)}
                      className={`flex items-center gap-3 rounded-xl border p-3 text-left transition-colors ${
                        active ? "border-primary bg-primary/5" : "hover:border-primary/40"
                      }`}
                    >
                      <span className={`grid size-10 place-items-center rounded-lg ${active ? "bg-primary text-white" : "bg-muted text-primary"}`}>
                        <m.icon className="size-5" />
                      </span>
                      <span className="min-w-0">
                        <span className="block font-medium">{m.label}</span>
                        <span className="block text-xs text-muted-foreground">{m.description}</span>
                      </span>
                    </button>
                  );
                })}
              </div>

              {(method === "orange" || method === "moov") && (
                <div className="pt-2">
                  <label className="mb-1.5 block text-sm font-medium">Numéro {method === "orange" ? "Orange Money" : "Moov Money"}</label>
                  <Input
                    inputMode="tel"
                    placeholder="ex. 70 00 00 00"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                  />
                </div>
              )}

              {method === "card" && (
                <div className="space-y-3 pt-2">
                  <div>
                    <label className="mb-1.5 block text-sm font-medium">Numéro de carte</label>
                    <Input placeholder="0000 0000 0000 0000" />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="mb-1.5 block text-sm font-medium">Expiration</label>
                      <Input placeholder="MM/AA" />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-sm font-medium">CVC</label>
                      <Input placeholder="123" />
                    </div>
                  </div>
                </div>
              )}

              <p className="flex items-center gap-2 text-xs text-muted-foreground">
                <ShieldCheck className="size-4 text-emerald-600" />
                Vos informations de paiement sont chiffrées et sécurisées.
              </p>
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
                <div className="space-y-3 pt-1">
                  <div>
                    <label className="mb-1.5 block text-sm font-medium">Adresse de livraison</label>
                    <div className="relative">
                      <MapPin className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                      <Input
                        className="pl-9"
                        placeholder="Quartier, rue, ville…"
                        value={address}
                        onChange={(e) => setAddress(e.target.value)}
                      />
                    </div>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    Frais de livraison : {DELIVERY_FEE.toLocaleString("fr-FR")} FCFA
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        <div>
          <Card className="sticky top-20">
            <CardContent className="space-y-4 p-5">
              <h2 className="font-semibold">Récapitulatif</h2>
              <div className="max-h-56 space-y-2 overflow-auto">
                {items.map((i) => {
                  const Icon = LISTINGS.find((l) => l.id === i.id)?.icon ?? Package;
                  return (
                    <div key={i.id} className="flex items-center gap-2 text-sm">
                      <span className="grid size-8 shrink-0 place-items-center rounded-md bg-primary/10 text-primary">
                        <Icon className="size-4" />
                      </span>
                      <span className="min-w-0 flex-1 truncate">{i.title}</span>
                      <span className="text-muted-foreground">×{i.qty}</span>
                    </div>
                  );
                })}
              </div>
              <Separator />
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
                <span className="font-semibold">Total à payer</span>
                <span className="font-bold text-primary">{total.toLocaleString("fr-FR")} FCFA</span>
              </div>
              <Button onClick={pay} size="lg" className="w-full bg-bena-gradient">
                Payer {total.toLocaleString("fr-FR")} FCFA
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
