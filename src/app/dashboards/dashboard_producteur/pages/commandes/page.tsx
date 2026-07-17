"use client";

import Link from "next/link";
import {
  ArrowRight,
  Package,
  MapPin,
  Phone,
  Truck,
  CheckCircle2,
} from "lucide-react";
import { useOrders, getOrderSteps, type OrderStatus } from "@/lib/orders";
import { LISTINGS, currentUser } from "@/lib/mock-data";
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

const NEXT_STATUS: Record<OrderStatus, OrderStatus | null> = {
  confirmed: "preparing",
  preparing: "shipped",
  shipped: "delivered",
  ready: "picked",
  delivered: null,
  picked: null,
};

const NEXT_LABEL: Record<OrderStatus, string> = {
  confirmed: "Démarrer la préparation",
  preparing: "Marquer expédiée",
  shipped: "Marquer livrée",
  ready: "Marquer récupérée",
  delivered: "",
  picked: "",
};

export default function SellerOrdersPage() {
  const { orders, updateOrder } = useOrders();
  const sellerName = currentUser.name;

  const myOrders = orders.filter((o) =>
    o.items.some((i) => i.seller === sellerName)
  );

  if (myOrders.length === 0) {
    return (
      <div className="mx-auto flex max-w-2xl flex-col items-center gap-4 px-4 py-20 text-center">
        <span className="grid size-16 place-items-center rounded-full bg-muted text-muted-foreground">
          <Package className="size-8" />
        </span>
        <h1 className="text-2xl font-bold">Aucune commande</h1>
        <p className="text-muted-foreground">
          Les commandes passées par les acheteurs pour vos annonces apparaîtront ici.
        </p>
      </div>
    );
  }

  return (
    <div className="mx-auto w-full max-w-4xl space-y-6 px-4 py-8 sm:px-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Commandes reçues</h1>
        <p className="text-sm text-muted-foreground">
          {myOrders.length} commande(s) pour {sellerName}.
        </p>
      </div>

      <div className="space-y-4">
        {myOrders.map((o) => {
          const steps = getOrderSteps(o.deliver);
          const currentStep = steps.findIndex((s) => s.key === o.status);
          const next = NEXT_STATUS[o.status];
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
                      {o.paymentMethod} · {new Date(o.createdAt).toLocaleString("fr-FR", { dateStyle: "medium", timeStyle: "short" })}
                    </p>
                  </div>
                  <Badge className="bg-emerald-600">{STATUS_LABEL[o.status]}</Badge>
                </div>

                <ol className="flex items-center">
                  {steps.map((s, idx) => {
                    const done = idx <= currentStep;
                    const isLast = idx === steps.length - 1;
                    return (
                      <li key={s.key} className="flex flex-1 items-center last:flex-none">
                        <div className="flex flex-col items-center gap-1">
                          <span className={`grid size-7 place-items-center rounded-full text-xs ${done ? "bg-primary text-white" : "bg-muted text-muted-foreground"}`}>
                            {done ? <CheckCircle2 className="size-4" /> : idx + 1}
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

                <div className="space-y-2">
                  {o.items
                    .filter((i) => i.seller === sellerName)
                    .map((i) => {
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

                <div className="grid gap-2 rounded-lg bg-muted/50 p-3 text-xs sm:grid-cols-2">
                  <div className="space-y-1">
                    <p className="font-medium text-foreground">Client</p>
                    <p className="flex items-center gap-2 text-muted-foreground">
                      <Phone className="size-3.5" /> {o.clientPhone ?? "—"}
                    </p>
                    <p className="flex items-center gap-2 text-muted-foreground">
                      {o.deliver ? <MapPin className="size-3.5" /> : <Truck className="size-3.5" />}{" "}
                      {o.deliver ? o.address ?? "—" : o.pickupLocation ?? "Retrait"}
                    </p>
                  </div>
                  <div className="space-y-1">
                    <p className="font-medium text-foreground">Montant</p>
                    <p className="text-muted-foreground">{o.total.toLocaleString("fr-FR")} FCFA</p>
                  </div>
                </div>

                <Separator />
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">
                    Total : <span className="font-bold text-primary">{o.total.toLocaleString("fr-FR")} FCFA</span>
                  </span>
                  {next && (
                    <Button
                      size="sm"
                      className="bg-bena-gradient"
                      onClick={() => {
                        updateOrder(o.id, { status: next });
                        toast.success("Statut mis à jour", { description: STATUS_LABEL[next] });
                      }}
                    >
                      {NEXT_LABEL[o.status]} <ArrowRight className="ml-2 size-4" />
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
