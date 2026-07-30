"use client";

import Link from "next/link";
import {
  ArrowRight,
  Package,
  MapPin,
  Check,
  Truck,
  Phone,
  Clock,
} from "lucide-react";
import { useOrders, getOrderSteps, canModifyOrder } from "@/lib/orders";
import { LISTINGS } from "@/lib/mock-data";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { toast } from "sonner";

const STATUS_LABEL: Record<string, string> = {
  confirmed: "Confirmée",
  preparing: "En préparation",
  shipped: "Expédiée",
  delivered: "Livrée",
  ready: "Prête",
  picked: "Récupérée",
};

export default function OrdersPage() {
  const { orders, cancelOrder } = useOrders();

  if (orders.length === 0) {
    return (
      <div className="mx-auto flex max-w-2xl flex-col items-center gap-4 px-4 py-20 text-center">
        <span className="grid size-16 place-items-center rounded-full bg-muted text-muted-foreground">
          <Package className="size-8" />
        </span>
        <h1 className="text-2xl font-bold">Aucune commande</h1>
        <p className="text-muted-foreground">
          Vos commandes validées apparaîtront ici pour le suivi.
        </p>
        <Button asChild className="bg-bena-gradient">
          <Link href="/marketplace">Découvrir la marketplace <ArrowRight className="ml-2 size-4" /></Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="mx-auto w-full max-w-4xl space-y-6 px-4 py-8 sm:px-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Mes commandes</h1>
        <p className="text-sm text-muted-foreground">Suivez l&apos;avancement de vos achats.</p>
      </div>

      <div className="space-y-4">
        {orders.map((o) => {
          const steps = getOrderSteps(o.deliver);
          const currentStep = steps.findIndex((s) => s.key === o.status);
          return (
            <Card key={o.id}>
              <CardContent className="space-y-4 p-5">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <div className="flex items-center gap-2">
                      <h2 className="font-semibold">{o.name}</h2>
                      <Badge variant="secondary">{o.id}</Badge>
                    </div>
                    <p className="mt-0.5 text-xs text-muted-foreground">
                      {o.paymentMethod} · {new Date(o.createdAt).toLocaleDateString("fr-FR")}
                    </p>
                  </div>
                  <div className="flex flex-col items-end gap-2">
                    <Badge className="bg-emerald-600">{STATUS_LABEL[o.status]}</Badge>
                    {canModifyOrder(o.status) && (
                      <div className="flex gap-2">
                        <Button variant="outline" size="sm" asChild>
                          <Link href={`/mes-commandes/${o.id}`}>Modifier</Link>
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="text-destructive"
                          onClick={() => {
                            cancelOrder(o.id);
                            toast.success("Commande annulée", { description: o.name });
                          }}
                        >
                          Annuler
                        </Button>
                      </div>
                    )}
                  </div>
                </div>

                <div>
                  <ol className="flex items-center">
                    {steps.map((s, idx) => {
                      const done = idx <= currentStep;
                      const isLast = idx === steps.length - 1;
                      return (
                        <li key={s.key} className="flex flex-1 items-center last:flex-none">
                          <div className="flex flex-col items-center gap-1">
                            <span className={`grid size-7 place-items-center rounded-full text-xs ${done ? "bg-primary text-white" : "bg-muted text-muted-foreground"}`}>
                              {done ? <Check className="size-4" /> : idx + 1}
                            </span>
                            <span className={`whitespace-nowrap text-[10px] ${done ? "text-foreground" : "text-muted-foreground"}`}>{s.label}</span>
                          </div>
                          {!isLast && (
                            <span className={`mx-1 h-0.5 flex-1 ${idx < currentStep ? "bg-primary" : "bg-muted"}`} />
                          )}
                        </li>
                      );
                    })}
                  </ol>
                </div>

                <div className="space-y-2">
                  {o.items.map((i) => {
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

                {o.deliver && o.address && (
                  <p className="flex items-center gap-2 text-xs text-muted-foreground">
                    <MapPin className="size-4" /> Livraison : {o.address}
                  </p>
                )}
                {!o.deliver && (
                  <p className="flex items-center gap-2 text-xs text-muted-foreground">
                    <Truck className="size-4" /> Retrait sur place : {o.pickupLocation ?? "chez le vendeur"}
                  </p>
                )}

                <div className="grid gap-2 rounded-lg bg-muted/50 p-3 text-xs sm:grid-cols-2">
                  <div className="space-y-1">
                    <p className="font-medium text-foreground">Vendeur</p>
                    <p className="flex items-center gap-2 text-muted-foreground">
                      <Phone className="size-3.5" /> {o.sellerPhone ?? "—"}
                    </p>
                    <p className="flex items-center gap-2 text-muted-foreground">
                      <MapPin className="size-3.5" /> {o.pickupLocation ?? "—"}
                    </p>
                  </div>
                  <div className="space-y-1">
                    <p className="font-medium text-foreground">Client</p>
                    <p className="flex items-center gap-2 text-muted-foreground">
                      <Phone className="size-3.5" /> {o.clientPhone ?? "—"}
                    </p>
                    <p className="flex items-center gap-2 text-muted-foreground">
                      <Clock className="size-3.5" /> {new Date(o.createdAt).toLocaleString("fr-FR", { dateStyle: "medium", timeStyle: "short" })}
                    </p>
                  </div>
                </div>

                <Separator />
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Total payé</span>
                  <span className="font-bold text-primary">{o.total.toLocaleString("fr-FR")} FCFA</span>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
