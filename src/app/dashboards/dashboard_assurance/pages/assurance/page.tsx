"use client";

import { useState } from "react";
import {
  ShieldCheck,
  Send,
  Sparkles,
  CheckCircle2,
  Clock,
  AlertTriangle,
  Plus,
  FileText,
  Camera,
  ArrowRight,
  ArrowLeft,
  Loader2,
  MapPin,
  Calendar,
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
  DialogFooter,
} from "@/components/ui/dialog";
import { INSURANCE_OFFERS } from "@/lib/mock-data";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

type Claim = {
  id: string;
  ref: string;
  type: string;
  product: string;
  amount: string;
  status: "Déclaré" | "En instruction" | "Expert mandaté" | "Indemnisé" | "Rejeté";
  date: string;
  step: number;
};

const SEED_CLAIMS: Claim[] = [
  {
    id: "s1",
    ref: "SIN-2026-042",
    type: "Sécheresse",
    product: "Assurance Récolte",
    amount: "1,8 M FCFA",
    status: "Expert mandaté",
    date: "il y a 5 j",
    step: 3,
  },
  {
    id: "s2",
    ref: "SIN-2026-031",
    type: "Vol matériel",
    product: "Assurance Matériel",
    amount: "350 000 FCFA",
    status: "Indemnisé",
    date: "il y a 3 sem.",
    step: 4,
  },
];

const STATUS_META: Record<
  Claim["status"],
  { color: string; ring: string; icon: React.ComponentType<{ className?: string }> }
> = {
  Déclaré: { color: "bg-sky-500/15 text-sky-700", ring: "ring-sky-500/30", icon: FileText },
  "En instruction": { color: "bg-amber-500/15 text-amber-700", ring: "ring-amber-500/30", icon: Clock },
  "Expert mandaté": { color: "bg-indigo-500/15 text-indigo-700", ring: "ring-indigo-500/30", icon: MapPin },
  Indemnisé: { color: "bg-emerald-500/15 text-emerald-700", ring: "ring-emerald-500/30", icon: CheckCircle2 },
  Rejeté: { color: "bg-destructive/10 text-destructive", ring: "ring-destructive/30", icon: AlertTriangle },
};

const STEPS = ["Sinistre", "Détails", "Pièces", "Validation"];

export default function AssurancePage() {
  const [claims, setClaims] = useState<Claim[]>(SEED_CLAIMS);
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState(0);
  const [busy, setBusy] = useState(false);

  // Form
  const [type, setType] = useState("Sécheresse");
  const [product, setProduct] = useState("Assurance Récolte");
  const [date, setDate] = useState("");
  const [location, setLocation] = useState("");
  const [description, setDescription] = useState("");
  const [estimate, setEstimate] = useState("");
  const [files, setFiles] = useState<string[]>([]);

  const reset = () => {
    setStep(0);
    setType("Sécheresse");
    setProduct("Assurance Récolte");
    setDate("");
    setLocation("");
    setDescription("");
    setEstimate("");
    setFiles([]);
  };

  const next = () => {
    if (step === 0 && !date) {
      toast.error("Veuillez indiquer la date du sinistre.");
      return;
    }
    if (step === 1 && (!location || !description)) {
      toast.error("Localisation et description requises.");
      return;
    }
    if (step < STEPS.length - 1) setStep((s) => s + 1);
  };
  const back = () => setStep((s) => Math.max(0, s - 1));

  const submit = () => {
    setBusy(true);
    setTimeout(() => {
      const ref = `SIN-2026-${String(Math.floor(Math.random() * 900) + 100)}`;
      setClaims((c) => [
        {
          id: `s-${Date.now()}`,
          ref,
          type,
          product,
          amount: estimate ? `${estimate} FCFA` : "À évaluer",
          status: "Déclaré",
          date: "à l&apos;instant",
          step: 1,
        },
        ...c,
      ]);
      setBusy(false);
      setOpen(false);
      reset();
      toast.success("Sinistre déclaré", {
        description: `Référence ${ref} — vous serez notifié du suivi.`,
      });
    }, 1200);
  };

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <PageHeader
        title="Module Assurance"
        description="Protégez vos récoltes et équipements, déclarez vos sinistres."
        icon={ShieldCheck}
        action={
          <Button className="bg-bena-gradient" onClick={() => setOpen(true)}>
            <Plus className="mr-2 size-4" /> Déclarer un sinistre
          </Button>
        }
      />

      <div className="grid gap-4 sm:grid-cols-3">
        <Card>
          <CardContent className="p-4">
            <p className="text-sm text-muted-foreground">Polices actives</p>
            <p className="mt-2 text-2xl font-bold">2</p>
            <p className="text-xs text-muted-foreground">Récolte + Matériel</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <p className="text-sm text-muted-foreground">Sinistres en cours</p>
            <p className="mt-2 text-2xl font-bold">
              {claims.filter((c) => !["Indemnisé", "Rejeté"].includes(c.status)).length}
            </p>
            <p className="text-xs text-muted-foreground">suivi en temps réel</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <p className="text-sm text-muted-foreground">Indemnisations perçues</p>
            <p className="mt-2 text-2xl font-bold text-primary">2,15 M</p>
            <p className="text-xs text-muted-foreground">FCFA cumulés (12 derniers mois)</p>
          </CardContent>
        </Card>
      </div>

      <Card className="bg-primary/5">
        <CardContent className="flex items-start gap-3 p-4">
          <Sparkles className="mt-0.5 size-5 shrink-0 text-primary" />
          <div>
            <p className="text-sm">
              <span className="font-semibold">IA BENA :</span> l&apos;Assurance Récolte couvre
              vos risques climatiques et améliore votre éligibilité au crédit (+15 points de score).
            </p>
            <p className="mt-1 text-xs text-muted-foreground">
              Recommandation : ajoutez une Assurance Matériel pour couvrir vos équipements.
            </p>
          </div>
        </CardContent>
      </Card>

      <Tabs defaultValue="offres">
        <TabsList>
          <TabsTrigger value="offres">
            <ShieldCheck className="mr-1 size-4" /> Produits
          </TabsTrigger>
          <TabsTrigger value="sinistres">
            <FileText className="mr-1 size-4" /> Mes sinistres ({claims.length})
          </TabsTrigger>
        </TabsList>

        <TabsContent value="offres" className="mt-4">
          <div className="grid gap-4 md:grid-cols-2">
            {INSURANCE_OFFERS.map((o) => (
              <Card key={o.id} className="bena-card-hover">
                <CardContent className="p-5">
                  <div className="flex items-center justify-between">
                    <h3 className="font-semibold">{o.product}</h3>
                    <Badge variant="secondary">{o.insurer}</Badge>
                  </div>
                  <p className="mt-1 text-sm text-muted-foreground">{o.description}</p>
                  <dl className="mt-4 space-y-2 text-sm">
                    <div className="flex justify-between">
                      <dt className="text-muted-foreground">Couverture</dt>
                      <dd className="font-medium">{o.coverage}</dd>
                    </div>
                    <div className="flex justify-between">
                      <dt className="text-muted-foreground">Prime</dt>
                      <dd className="font-medium text-primary">{o.premium}</dd>
                    </div>
                  </dl>
                  <div className="mt-4 flex gap-2">
                    <Button size="sm" className="flex-1 bg-bena-gradient">
                      Souscrire <ArrowRight className="ml-1 size-4" />
                    </Button>
                    <Button size="sm" variant="outline">
                      Comparer
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="sinistres" className="mt-4 space-y-3">
          {claims.length === 0 ? (
            <Card>
              <CardContent className="p-8 text-center text-sm text-muted-foreground">
                Aucun sinistre déclaré.
              </CardContent>
            </Card>
          ) : (
            claims.map((c) => {
              const meta = STATUS_META[c.status];
              const Icon = meta.icon;
              return (
                <Card key={c.id} className={cn("bena-card-hover ring-1", meta.ring)}>
                  <CardContent className="p-5">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <div className="flex items-center gap-2">
                          <h3 className="font-semibold">{c.type}</h3>
                          <span
                            className={cn(
                              "inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-medium",
                              meta.color
                            )}
                          >
                            <Icon className="size-3" /> {c.status}
                          </span>
                        </div>
                        <p className="mt-1 text-sm text-muted-foreground">
                          {c.product} · Montant estimé {c.amount}
                        </p>
                        <p className="mt-1 text-xs text-muted-foreground">
                          Réf. {c.ref} · {c.date}
                        </p>
                      </div>
                      <Button size="sm" variant="outline">
                        Détails
                      </Button>
                    </div>
                    <div className="mt-3 space-y-1">
                      <div className="flex justify-between text-xs">
                        <span className="text-muted-foreground">Instruction</span>
                        <span className="font-medium">{Math.round((c.step / 4) * 100)}%</span>
                      </div>
                      <Progress value={(c.step / 4) * 100} />
                    </div>
                  </CardContent>
                </Card>
              );
            })
          )}
        </TabsContent>
      </Tabs>

      {/* Dialog déclaration multi-étapes */}
      <Dialog
        open={open}
        onOpenChange={(o) => {
          setOpen(o);
          if (!o) reset();
        }}
      >
        <DialogContent className="sm:max-w-xl">
          <DialogHeader>
            <DialogTitle>Déclarer un sinistre</DialogTitle>
            <DialogDescription>
              Étape {step + 1}/{STEPS.length} — {STEPS[step]}
            </DialogDescription>
          </DialogHeader>

          <ol className="mb-2 flex items-center justify-between text-xs">
            {STEPS.map((s, i) => (
              <li key={s} className="flex flex-1 flex-col items-center">
                <span
                  className={cn(
                    "grid size-7 place-items-center rounded-full border-2 font-semibold",
                    i < step && "border-primary bg-primary text-primary-foreground",
                    i === step && "border-primary text-primary",
                    i > step && "border-muted text-muted-foreground"
                  )}
                >
                  {i < step ? <CheckCircle2 className="size-4" /> : i + 1}
                </span>
                <span
                  className={cn(
                    "mt-1",
                    i <= step ? "font-medium text-foreground" : "text-muted-foreground"
                  )}
                >
                  {s}
                </span>
              </li>
            ))}
          </ol>

          <div className="space-y-4">
            {step === 0 && (
              <div className="space-y-3">
                <div className="space-y-2">
                  <Label>Type de sinistre</Label>
                  <div className="grid grid-cols-2 gap-2">
                    {["Sécheresse", "Inondation", "Vol", "Panne", "Incendie", "Autre"].map(
                      (t) => (
                        <Button
                          key={t}
                          type="button"
                          size="sm"
                          variant={type === t ? "default" : "outline"}
                          onClick={() => setType(t)}
                          className={type === t ? "bg-bena-gradient" : ""}
                        >
                          {t}
                        </Button>
                      )
                    )}
                  </div>
                </div>
                <div className="space-y-2">
                  <Label>Police concernée</Label>
                  <div className="flex gap-2">
                    {INSURANCE_OFFERS.map((o) => (
                      <Button
                        key={o.id}
                        type="button"
                        size="sm"
                        variant={product === o.product ? "default" : "outline"}
                        onClick={() => setProduct(o.product)}
                        className={product === o.product ? "bg-bena-gradient" : "flex-1"}
                      >
                        {o.product}
                      </Button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {step === 1 && (
              <div className="space-y-3">
                <div className="space-y-2">
                  <Label htmlFor="date">Date du sinistre</Label>
                  <div className="relative">
                    <Calendar className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                    <Input
                      id="date"
                      type="date"
                      className="pl-9"
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="loc">Localisation</Label>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                    <Input
                      id="loc"
                      className="pl-9"
                      placeholder="Village, région"
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="desc">Description</Label>
                  <Textarea
                    id="desc"
                    rows={4}
                    placeholder="Décrivez les circonstances et l&apos;étendue des dégâts"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="amount">Montant estimé (FCFA)</Label>
                  <Input
                    id="amount"
                    type="number"
                    placeholder="Optionnel"
                    value={estimate}
                    onChange={(e) => setEstimate(e.target.value)}
                  />
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-3">
                <p className="text-sm text-muted-foreground">
                  Joignez photos, constats, factures. Formats acceptés : JPG, PNG, PDF (max 10 Mo).
                </p>
                <Button
                  type="button"
                  variant="outline"
                  className="w-full"
                  onClick={() =>
                    setFiles((f) => [...f, `piece-${f.length + 1}.jpg`])
                  }
                >
                  <Camera className="mr-2 size-4" /> Ajouter une photo / un document
                </Button>
                {files.length > 0 && (
                  <ul className="space-y-1 rounded-lg border bg-muted/30 p-3 text-sm">
                    {files.map((f) => (
                      <li key={f} className="flex items-center gap-2">
                        <FileText className="size-4 text-primary" /> {f}
                      </li>
                    ))}
                  </ul>
                )}
                <p className="text-xs text-muted-foreground">
                  {files.length === 0
                    ? "Aucune pièce jointe pour le moment."
                    : `${files.length} pièce(s) jointe(s).`}
                </p>
              </div>
            )}

            {step === 3 && (
              <div className="space-y-2 rounded-lg border bg-muted/30 p-4 text-sm">
                <p className="font-semibold">Récapitulatif</p>
                <div className="grid grid-cols-2 gap-2">
                  <div><span className="text-muted-foreground">Type :</span> {type}</div>
                  <div><span className="text-muted-foreground">Police :</span> {product}</div>
                  <div><span className="text-muted-foreground">Date :</span> {date || "—"}</div>
                  <div><span className="text-muted-foreground">Lieu :</span> {location || "—"}</div>
                  <div className="col-span-2"><span className="text-muted-foreground">Description :</span> {description || "—"}</div>
                  <div><span className="text-muted-foreground">Pièces :</span> {files.length}</div>
                </div>
                <p className="mt-2 text-xs text-muted-foreground">
                  Votre déclaration sera transmise à {INSURANCE_OFFERS[0].insurer} sous 24 h.
                </p>
              </div>
            )}
          </div>

          <DialogFooter className="-mx-4 -mb-4 mt-2">
            <Button
              type="button"
              variant="ghost"
              onClick={back}
              disabled={step === 0}
            >
              <ArrowLeft className="mr-2 size-4" /> Retour
            </Button>
            {step < STEPS.length - 1 ? (
              <Button type="button" className="bg-bena-gradient" onClick={next}>
                Continuer <ArrowRight className="ml-2 size-4" />
              </Button>
            ) : (
              <Button
                type="button"
                className="bg-bena-gradient"
                onClick={submit}
                disabled={busy}
              >
                {busy ? (
                  <>
                    <Loader2 className="mr-2 size-4 animate-spin" /> Envoi…
                  </>
                ) : (
                  <>
                    <Send className="mr-2 size-4" /> Envoyer la déclaration
                  </>
                )}
              </Button>
            )}
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
