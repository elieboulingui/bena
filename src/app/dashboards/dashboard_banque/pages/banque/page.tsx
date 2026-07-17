"use client";

import { useMemo, useState } from "react";
import {
  Landmark,
  Percent,
  Coins,
  CalendarDays,
  Send,
  Sparkles,
  CheckCircle2,
  Clock,
  FileText,
  XCircle,
  Plus,
  TrendingUp,
  Wallet,
  ArrowRight,
} from "lucide-react";
import { PageHeader } from "@/components/shared/page-header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogTrigger,
  DialogFooter,
} from "@/components/ui/dialog";
import { BANK_OFFERS } from "@/lib/mock-data";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

type Application = {
  id: string;
  bank: string;
  product: string;
  amount: string;
  duration: string;
  status: "Brouillon" | "Soumise" | "En examen" | "Pré-approuvée" | "Refusée";
  date: string;
  step: number;
};

const SEED_APPLICATIONS: Application[] = [
  {
    id: "d1",
    bank: "Banque du Faso",
    product: "Crédit Agri-Saison",
    amount: "8 M FCFA",
    duration: "12 mois",
    status: "En examen",
    date: "il y a 2 j",
    step: 2,
  },
  {
    id: "d2",
    bank: "MicroCredi",
    product: "Microcrédit Équipement",
    amount: "1,5 M FCFA",
    duration: "24 mois",
    status: "Pré-approuvée",
    date: "il y a 1 sem.",
    step: 3,
  },
  {
    id: "d3",
    bank: "Banque du Faso",
    product: "Garantie Récolte",
    amount: "20 M FCFA",
    duration: "18 mois",
    status: "Soumise",
    date: "il y a 3 j",
    step: 1,
  },
];

const STATUS_META: Record<
  Application["status"],
  { icon: React.ComponentType<{ className?: string }>; color: string; ring: string }
> = {
  Brouillon: { icon: FileText, color: "bg-muted text-muted-foreground", ring: "ring-muted" },
  Soumise: { icon: Send, color: "bg-sky-500/15 text-sky-700", ring: "ring-sky-500/30" },
  "En examen": { icon: Clock, color: "bg-amber-500/15 text-amber-700", ring: "ring-amber-500/30" },
  "Pré-approuvée": { icon: CheckCircle2, color: "bg-emerald-500/15 text-emerald-700", ring: "ring-emerald-500/30" },
  Refusée: { icon: XCircle, color: "bg-destructive/10 text-destructive", ring: "ring-destructive/30" },
};

export default function BanquePage() {
  const [applications, setApplications] = useState<Application[]>(SEED_APPLICATIONS);
  const [openOfferId, setOpenOfferId] = useState<string | null>(null);
  const [applyOpen, setApplyOpen] = useState(false);
  const [busy, setBusy] = useState(false);

  // Form state
  const [amount, setAmount] = useState("");
  const [duration, setDuration] = useState("12");
  const [purpose, setPurpose] = useState("");
  const [selectedOffer, setSelectedOffer] = useState<typeof BANK_OFFERS[number] | null>(null);

  const stats = useMemo(() => {
    const inProgress = applications.filter((a) =>
      ["Soumise", "En examen", "Pré-approuvée"].includes(a.status)
    ).length;
    const approved = applications.filter((a) => a.status === "Pré-approuvée").length;
    return { total: applications.length, inProgress, approved };
  }, [applications]);

  const openApply = (offer: typeof BANK_OFFERS[number]) => {
    setSelectedOffer(offer);
    setAmount("");
    setPurpose("");
    setApplyOpen(true);
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedOffer || !amount) {
      toast.error("Veuillez renseigner le montant souhaité.");
      return;
    }
    setBusy(true);
    setTimeout(() => {
      setBusy(false);
      const newApp: Application = {
        id: `d-${Date.now()}`,
        bank: selectedOffer.bank,
        product: selectedOffer.product,
        amount: `${amount} M FCFA`,
        duration: `${duration} mois`,
        status: "Soumise",
        date: "à l&apos;instant",
        step: 1,
      };
      setApplications((s) => [newApp, ...s]);
      setApplyOpen(false);
      toast.success("Demande envoyée", {
        description: `Votre demande auprès de ${selectedOffer.bank} a été transmise.`,
      });
    }, 900);
  };

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <PageHeader
        title="Module Banque"
        description="Offres de financement, demandes et échanges avec les banques partenaires."
        icon={Landmark}
        action={
          <Button className="bg-bena-gradient" onClick={() => openApply(BANK_OFFERS[0])}>
            <Plus className="mr-2 size-4" /> Nouvelle demande
          </Button>
        }
      />

      {/* Statistiques personnelles */}
      <div className="grid gap-4 sm:grid-cols-3">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <p className="text-sm text-muted-foreground">Demandes en cours</p>
              <Clock className="size-4 text-amber-600" />
            </div>
            <p className="mt-2 text-2xl font-bold">{stats.inProgress}</p>
            <p className="text-xs text-muted-foreground">suivi en temps réel</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <p className="text-sm text-muted-foreground">Pré-approuvées</p>
              <CheckCircle2 className="size-4 text-emerald-600" />
            </div>
            <p className="mt-2 text-2xl font-bold">{stats.approved}</p>
            <p className="text-xs text-muted-foreground">à signer</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <p className="text-sm text-muted-foreground">Capacité d&apos;emprunt estimée</p>
              <TrendingUp className="size-4 text-primary" />
            </div>
            <p className="mt-2 text-2xl font-bold text-primary">14 M FCFA</p>
            <p className="text-xs text-muted-foreground">selon scoring interne</p>
          </CardContent>
        </Card>
      </div>

      {/* Bandeau IA */}
      <Card className="bg-primary/5">
        <CardContent className="flex items-start gap-3 p-4">
          <Sparkles className="mt-0.5 size-5 shrink-0 text-primary" />
          <div>
            <p className="text-sm">
              <span className="font-semibold">IA BENA :</span> selon votre profil et votre
              historique, le <span className="font-semibold text-primary">Crédit Agri-Saison</span> de
              la Banque du Faso correspond le mieux à votre campagne (match 86 %).
            </p>
            <p className="mt-1 text-xs text-muted-foreground">
              Taux d&apos;intérêt, durée et garanties ajustés à votre score.
            </p>
          </div>
        </CardContent>
      </Card>

      <Tabs defaultValue="offres">
        <TabsList>
          <TabsTrigger value="offres">
            <Landmark className="mr-1 size-4" /> Offres ({BANK_OFFERS.length})
          </TabsTrigger>
          <TabsTrigger value="dossiers">
            <FileText className="mr-1 size-4" /> Mes dossiers ({applications.length})
          </TabsTrigger>
          <TabsTrigger value="comparateur">
            <Wallet className="mr-1 size-4" /> Comparateur
          </TabsTrigger>
        </TabsList>

        <TabsContent value="offres" className="mt-4">
          <div className="grid gap-4 md:grid-cols-2">
            {BANK_OFFERS.map((b) => (
              <Card key={b.id} className="bena-card-hover">
                <CardContent className="p-5">
                  <div className="flex items-center justify-between">
                    <h3 className="font-semibold">{b.product}</h3>
                    <Badge variant="secondary">{b.bank}</Badge>
                  </div>
                  <p className="mt-1 text-sm text-muted-foreground">{b.description}</p>
                  <div className="mt-4 grid grid-cols-3 gap-2 text-center">
                    <div className="rounded-lg bg-muted/50 p-2">
                      <Percent className="mx-auto size-4 text-primary" />
                      <p className="mt-1 text-xs font-semibold">{b.rate}</p>
                      <p className="text-[10px] text-muted-foreground">Taux</p>
                    </div>
                    <div className="rounded-lg bg-muted/50 p-2">
                      <Coins className="mx-auto size-4 text-primary" />
                      <p className="mt-1 text-xs font-semibold">{b.amount}</p>
                      <p className="text-[10px] text-muted-foreground">Montant</p>
                    </div>
                    <div className="rounded-lg bg-muted/50 p-2">
                      <CalendarDays className="mx-auto size-4 text-primary" />
                      <p className="mt-1 text-xs font-semibold">{b.duration}</p>
                      <p className="text-[10px] text-muted-foreground">Durée</p>
                    </div>
                  </div>
                  <div className="mt-4 flex gap-2">
                    <Button
                      size="sm"
                      className="flex-1 bg-bena-gradient"
                      onClick={() => openApply(b)}
                    >
                      Demander <ArrowRight className="ml-1 size-4" />
                    </Button>
                    <Dialog
                      open={openOfferId === b.id}
                      onOpenChange={(o) => setOpenOfferId(o ? b.id : null)}
                    >
                      <DialogTrigger render={<Button size="sm" variant="outline" />}>
                        Détails
                      </DialogTrigger>
                      <DialogContent className="sm:max-w-lg">
                        <DialogHeader>
                          <DialogTitle>{b.product}</DialogTitle>
                          <DialogDescription>
                            Proposé par <span className="font-medium">{b.bank}</span>
                          </DialogDescription>
                        </DialogHeader>
                        <div className="space-y-3 text-sm">
                          <p>{b.description}</p>
                          <div className="grid grid-cols-2 gap-2 rounded-lg border bg-muted/30 p-3">
                            <div><span className="text-muted-foreground">Taux :</span> <span className="font-semibold">{b.rate}</span></div>
                            <div><span className="text-muted-foreground">Montant :</span> <span className="font-semibold">{b.amount}</span></div>
                            <div><span className="text-muted-foreground">Durée :</span> <span className="font-semibold">{b.duration}</span></div>
                            <div><span className="text-muted-foreground">Type :</span> <span className="font-semibold">Crédit agricole</span></div>
                          </div>
                          <div>
                            <p className="mb-1 font-semibold">Conditions</p>
                            <ul className="list-disc space-y-1 pl-5 text-muted-foreground">
                              <li>Profil vérifié par BENA</li>
                              <li>3 derniers bilans ou recettes</li>
                              <li>Aucune incidence en cours</li>
                            </ul>
                          </div>
                        </div>
                        <DialogFooter>
                          <Button
                            className="bg-bena-gradient"
                            onClick={() => {
                              setOpenOfferId(null);
                              openApply(b);
                            }}
                          >
                            Postuler à cette offre
                          </Button>
                        </DialogFooter>
                      </DialogContent>
                    </Dialog>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="dossiers" className="mt-4 space-y-3">
          {applications.length === 0 ? (
            <Card>
              <CardContent className="p-8 text-center">
                <p className="text-sm text-muted-foreground">
                  Aucun dossier pour le moment. Commencez par postuler à une offre.
                </p>
              </CardContent>
            </Card>
          ) : (
            applications.map((a) => {
              const meta = STATUS_META[a.status];
              const Icon = meta.icon;
              return (
                <Card key={a.id} className={cn("bena-card-hover", "ring-1", meta.ring)}>
                  <CardContent className="p-5">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <div className="flex items-center gap-2">
                          <h3 className="font-semibold">{a.product}</h3>
                          <span
                            className={cn(
                              "inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-medium",
                              meta.color
                            )}
                          >
                            <Icon className="size-3" /> {a.status}
                          </span>
                        </div>
                        <p className="mt-1 text-sm text-muted-foreground">
                          {a.bank} · {a.amount} · {a.duration}
                        </p>
                        <p className="mt-1 text-xs text-muted-foreground">Soumis {a.date}</p>
                      </div>
                      <div className="flex gap-2">
                        <Button size="sm" variant="outline">
                          Détails
                        </Button>
                        {a.status === "Pré-approuvée" && (
                          <Button size="sm" className="bg-bena-gradient">
                            Signer
                          </Button>
                        )}
                      </div>
                    </div>
                    <div className="mt-3 space-y-1">
                      <div className="flex justify-between text-xs">
                        <span className="text-muted-foreground">Avancement</span>
                        <span className="font-medium">{Math.round((a.step / 4) * 100)}%</span>
                      </div>
                      <Progress value={(a.step / 4) * 100} />
                      <div className="mt-1 flex justify-between text-[10px] text-muted-foreground">
                        <span>Dépôt</span>
                        <span>Examen</span>
                        <span>Décision</span>
                        <span>Décaissement</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })
          )}
        </TabsContent>

        <TabsContent value="comparateur" className="mt-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Comparer les offres</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b text-left text-xs uppercase text-muted-foreground">
                      <th className="py-2">Produit</th>
                      <th className="py-2">Banque</th>
                      <th className="py-2 text-right">Taux</th>
                      <th className="py-2 text-right">Montant</th>
                      <th className="py-2 text-right">Durée</th>
                      <th className="py-2 text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {BANK_OFFERS.map((b) => (
                      <tr key={b.id} className="border-b last:border-0">
                        <td className="py-3 font-medium">{b.product}</td>
                        <td className="py-3 text-muted-foreground">{b.bank}</td>
                        <td className="py-3 text-right font-semibold">{b.rate}</td>
                        <td className="py-3 text-right">{b.amount}</td>
                        <td className="py-3 text-right">{b.duration}</td>
                        <td className="py-3 text-right">
                          <Button size="sm" variant="outline" onClick={() => openApply(b)}>
                            Choisir
                          </Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Dialog de demande */}
      <Dialog open={applyOpen} onOpenChange={setApplyOpen}>
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>Nouvelle demande de financement</DialogTitle>
            <DialogDescription>
              {selectedOffer?.product} — {selectedOffer?.bank}
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={submit} className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-2">
                <Label htmlFor="amount">Montant souhaité (M FCFA)</Label>
                <Input
                  id="amount"
                  type="number"
                  min={0.5}
                  step={0.5}
                  placeholder="Ex : 8"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="duration">Durée (mois)</Label>
                <Input
                  id="duration"
                  type="number"
                  min={3}
                  max={36}
                  value={duration}
                  onChange={(e) => setDuration(e.target.value)}
                  required
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="purpose">Objet du financement</Label>
              <Textarea
                id="purpose"
                placeholder="Décrivez l&apos;usage des fonds (campagne, équipement, stockage…)"
                value={purpose}
                onChange={(e) => setPurpose(e.target.value)}
                rows={4}
              />
            </div>
            <div className="rounded-lg bg-muted/50 p-3 text-xs text-muted-foreground">
              Documents à fournir : CNIB, RCCM/NIF, 3 derniers relevés, justificatif de récolte.
            </div>
            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setApplyOpen(false)}>
                Annuler
              </Button>
              <Button type="submit" className="bg-bena-gradient" disabled={busy}>
                {busy ? "Envoi…" : "Envoyer la demande"}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
