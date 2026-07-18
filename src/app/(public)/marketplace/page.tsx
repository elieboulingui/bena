"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  Store,
  Search,
  MapPin,
  Wheat,
  Filter,
  Package,
  TrendingUp,
  Eye,
  ShoppingCart,
  LogIn,
  ArrowRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { LISTINGS } from "@/lib/mock-data";
import { ListingCard } from "@/components/shared/listing-card";
import { cn } from "@/lib/utils";

const CATEGORIES = ["Tous", "Produit agricole", "Intrant", "Semence", "Équipement", "Service"];
const REGIONS = ["Toutes", "Plateau Central", "Bobo-Dioulasso", "Bama", "Ouagadougou", "Koudougou"];

export default function MarketplacePage() {
  const [query, setQuery] = useState("");
  const [cat, setCat] = useState("Tous");
  const [region, setRegion] = useState("Toutes");

  const results = useMemo(
    () =>
      LISTINGS.filter((l) => {
        const q = `${l.title} ${l.seller} ${l.location} ${l.category}`.toLowerCase();
        const matchQ = q.includes(query.toLowerCase());
        const matchC = cat === "Tous" || l.category === cat;
        const matchR = region === "Toutes" || l.location === region;
        return matchQ && matchC && matchR;
      }),
    [query, cat, region]
  );

  return (
    <div className="mx-auto w-full max-w-6xl flex-1 space-y-8 px-4 py-10 sm:px-6">
      {/* Grand titre */}
      <section className="text-center">
        <span className="mb-3 inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary">
          <Store className="size-4" /> Marketplace
        </span>
        <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">
          La marketplace agricole BENA
        </h1>
        <p className="mx-auto mt-3 max-w-2xl text-lg text-muted-foreground">
          Produits, intrants, semences et équipements publiés par les acteurs
          vérifiés de l&apos;écosystème. Achetez directement en ligne.
        </p>
        <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Button asChild className="bg-bena-gradient">
            <Link href="/auth/connexion">
              <LogIn className="mr-2 size-4" /> Acheter en tant que membre
            </Link>
          </Button>
          <Button asChild variant="outline">
            <Link href="/auth/inscription">Vendre sur BENA</Link>
          </Button>
        </div>
      </section>

      <section className="space-y-4">
          <div className="flex flex-col gap-3 sm:flex-row">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Rechercher une annonce, un produit, un vendeur…"
                className="pl-9"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </div>
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((c) => (
                <Button
                  key={c}
                  size="sm"
                  variant={cat === c ? "default" : "outline"}
                  onClick={() => setCat(c)}
                  className={cat === c ? "bg-bena-gradient" : ""}
                >
                  {c}
                </Button>
              ))}
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            {REGIONS.map((r) => (
              <Button
                key={r}
                size="sm"
                variant={region === r ? "default" : "outline"}
                onClick={() => setRegion(r)}
                className={region === r ? "bg-bena-gradient" : ""}
              >
                {r}
              </Button>
            ))}
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {results.map((l) => (
              <ListingCard key={l.id} listing={l} />
            ))}
            {results.length === 0 && (
              <Card className="col-span-full">
                <CardContent className="p-8 text-center text-sm text-muted-foreground">
                  Aucune annonce ne correspond à vos critères.
                </CardContent>
              </Card>
            )}
          </div>
      </section>
    </div>
  );
}
