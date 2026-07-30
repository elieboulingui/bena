"use client";

import Link from "next/link";
import { MapPin, ShoppingCart, Eye, Package } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import type { Listing } from "@/lib/mock-data";
import type { LucideIcon } from "lucide-react";
import { LISTINGS } from "@/lib/mock-data";
import { useCart } from "@/lib/cart";
import { toast } from "sonner";

type ListingCardProps = {
  listing: Omit<Listing, "icon"> & { icon?: LucideIcon };
  onAddToCart?: (l: Omit<Listing, "icon"> & { icon?: LucideIcon }) => void;
};

export function ListingCard({ listing, onAddToCart }: ListingCardProps) {
  const { add } = useCart();
  const Icon =
    listing.icon ?? LISTINGS.find((l) => l.id === listing.id)?.icon ?? Package;

  const handleAddToCart = () => {
    if (onAddToCart) {
      onAddToCart(listing);
      return;
    }
    add({
      id: listing.id,
      title: listing.title,
      price: listing.price,
      unit: listing.unit,
      quantity: listing.quantity,
      location: listing.location,
      seller: listing.seller,
      initials: listing.initials,
      avatarColor: listing.avatarColor,
    });
    toast.success("Ajouté au panier", { description: listing.title });
  };

  return (
    <Card className="bena-card-hover flex flex-col overflow-hidden">
      <Link
        href={`/marketplace/${listing.id}`}
        className="relative block h-32 w-full overflow-hidden bg-gradient-to-br from-primary/10 to-accent/20 text-left"
        aria-label={`Voir ${listing.title}`}
      >
        {/* Skeleton image (pas encore de vraies images) */}
        <div className="absolute inset-0 animate-pulse bg-gradient-to-br from-muted to-muted/50" />
        {Icon && (
          <Icon className="absolute right-3 top-3 size-6 rounded-md bg-white/85 p-1 text-primary" />
        )}
        <span className="absolute bottom-3 left-3 rounded-full bg-background/80 px-2 py-0.5 text-[10px] font-medium text-muted-foreground backdrop-blur">
          {listing.availability}
        </span>
      </Link>
      <CardContent className="flex flex-1 flex-col p-4">
        <Badge variant="secondary" className="mb-2 w-fit">
          {listing.category}
        </Badge>
        <Link
          href={`/marketplace/${listing.id}`}
          className="text-left font-semibold hover:text-primary"
        >
          {listing.title}
        </Link>
        <p className="mt-1 text-xl font-bold text-primary">
          {listing.price}{" "}
          <span className="text-sm font-normal text-muted-foreground">
            {listing.unit}
          </span>
        </p>
        <p className="mt-1 text-xs text-muted-foreground">
          Quantité : {listing.quantity} · {listing.location}
        </p>
        <div className="mt-3 flex items-center gap-2 border-t pt-3">
          <Avatar className="size-7">
            <AvatarFallback className={`${listing.avatarColor} text-xs`}>
              {listing.initials}
            </AvatarFallback>
          </Avatar>
          <span className="flex-1 truncate text-xs text-muted-foreground">
            {listing.seller}
          </span>
          <span className="flex items-center gap-1 text-xs text-muted-foreground">
            <MapPin className="size-3" /> {listing.location}
          </span>
        </div>
        <div className="mt-3 flex gap-2">
          <Button
            size="icon"
            variant="outline"
            onClick={handleAddToCart}
            title="Ajouter au panier"
          >
            <ShoppingCart className="size-4" />
          </Button>
          <Button size="sm" asChild className="flex-1 bg-bena-gradient">
            <Link href={`/marketplace/${listing.id}`}>
              <Eye className="mr-1 size-4" /> Voir
            </Link>
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
