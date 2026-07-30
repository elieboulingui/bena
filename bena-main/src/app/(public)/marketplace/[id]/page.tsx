"use client";

import { useState } from "react";
import Link from "next/link";
import { useParams, notFound } from "next/navigation";
import {
  ArrowLeft,
  ShoppingCart,
  MapPin,
  Package,
  CalendarCheck,
  MessageSquare,
  Check,
  Minus,
  Plus,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import { LISTINGS } from "@/lib/mock-data";
import { useCart } from "@/lib/cart";
import { toast } from "sonner";

export default function ListingDetailPage() {
  const { id } = useParams<{ id: string }>();
  const listing = LISTINGS.find((l) => l.id === id);
  const { add } = useCart();
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  if (!listing) notFound();

  const addToCart = () => {
    add(
      {
        id: listing.id,
        title: listing.title,
        price: listing.price,
        unit: listing.unit,
        quantity: listing.quantity,
        location: listing.location,
        seller: listing.seller,
        initials: listing.initials,
        avatarColor: listing.avatarColor,
      },
      qty
    );
    setAdded(true);
    toast.success("Ajouté au panier", { description: listing.title });
    setTimeout(() => setAdded(false), 1500);
  };

  const buyNow = () => {
    add(
      {
        id: listing.id,
        title: listing.title,
        price: listing.price,
        unit: listing.unit,
        quantity: listing.quantity,
        location: listing.location,
        seller: listing.seller,
        initials: listing.initials,
        avatarColor: listing.avatarColor,
      },
      qty
    );
    window.location.href = "/paiement";
  };

  return (
    <div className="mx-auto max-w-6xl space-y-6 px-4 py-8 sm:px-6">
      <Button variant="ghost" asChild className="pl-0">
        <Link href="/marketplace">
          <ArrowLeft className="mr-2 size-4" /> Retour à la marketplace
        </Link>
      </Button>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="overflow-hidden">
          <div className="relative grid h-64 place-items-center bg-gradient-to-br from-primary/15 to-accent/25 sm:h-80">
            <listing.icon className="size-24 text-primary" />
          </div>
        </Card>

        <div className="space-y-5">
          <div>
            <Badge variant="secondary">{listing.category}</Badge>
            <h1 className="mt-3 text-3xl font-bold tracking-tight">{listing.title}</h1>
            <p className="mt-2 text-3xl font-extrabold text-primary">
              {listing.price} <span className="text-base font-normal text-muted-foreground">{listing.unit}</span>
            </p>
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div className="rounded-lg border bg-muted/30 p-3 text-center">
              <Package className="mx-auto size-5 text-primary" />
              <p className="mt-1 text-xs text-muted-foreground">Quantité</p>
              <p className="font-semibold">{listing.quantity}</p>
            </div>
            <div className="rounded-lg border bg-muted/30 p-3 text-center">
              <CalendarCheck className="mx-auto size-5 text-primary" />
              <p className="mt-1 text-xs text-muted-foreground">Dispo</p>
              <p className="font-semibold">{listing.availability}</p>
            </div>
            <div className="rounded-lg border bg-muted/30 p-3 text-center">
              <MapPin className="mx-auto size-5 text-primary" />
              <p className="mt-1 text-xs text-muted-foreground">Lieu</p>
              <p className="font-semibold">{listing.location}</p>
            </div>
          </div>

          <Separator />

          <div className="flex items-center gap-3 rounded-lg border p-3">
            <Avatar className="size-10">
              <AvatarFallback className={listing.avatarColor}>{listing.initials}</AvatarFallback>
            </Avatar>
            <div>
              <p className="text-sm font-semibold">{listing.seller}</p>
              <p className="text-xs text-muted-foreground">{listing.sellerType} · vérifié</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex items-center rounded-lg border">
              <button
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                className="grid size-10 place-items-center text-muted-foreground hover:text-foreground"
                aria-label="Diminuer"
              >
                <Minus className="size-4" />
              </button>
              <span className="w-10 text-center font-semibold">{qty}</span>
              <button
                onClick={() => setQty((q) => q + 1)}
                className="grid size-10 place-items-center text-muted-foreground hover:text-foreground"
                aria-label="Augmenter"
              >
                <Plus className="size-4" />
              </button>
            </div>
            <Button onClick={buyNow} size="lg" className="flex-1 bg-bena-gradient">
              Acheter maintenant
            </Button>
          </div>
          <Button onClick={addToCart} variant="outline" size="lg" className="w-full">
            {added ? <><Check className="mr-2 size-4" /> Ajouté</> : <><ShoppingCart className="mr-2 size-4" /> Ajouter au panier</>}
          </Button>
          <Button variant="ghost" asChild className="w-full">
            <Link href="/messagerie">
              <MessageSquare className="mr-2 size-4" /> Contacter le vendeur
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
