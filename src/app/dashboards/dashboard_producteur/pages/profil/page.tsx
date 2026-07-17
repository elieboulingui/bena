"use client";

import { useState } from "react";
import Link from "next/link";
import {
  UserRound,
  MapPin,
  Sparkles,
  BadgeCheck,
  Upload,
  Ruler,
  FileText,
  CheckCircle2,
} from "lucide-react";
import { PageHeader } from "@/components/shared/page-header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Progress } from "@/components/ui/progress";
import { currentUser, DOCUMENTS } from "@/lib/mock-data";

const PRODUCTS = ["Maïs", "Soja", "Arachide", "Tomate", "Oignon"];
const SERVICES = ["Conseil cultural", "Vente groupée", "Formation"];

const ANALYSIS = {
  resume: "Producteur maraîcher structuré, bon potentiel de montée en gamme sur les cultures de contre-saison.",
  forces: ["Production régulière", "Présence active sur le réseau", "Profil vérifié"],
  besoins: ["Financement campagne", "Logistique frigorifique", "Accès à semences certifiées"],
  maturite: 72,
  recommandations: [
    "Rejoindre une coopérative pour les ventes collectives",
    "Souscrire une Assurance Récolte via AssurAgri",
    "Postuler au Crédit Agri-Saison (Banque du Faso)",
  ],
};

export default function ProfilPage() {
  const [analysed, setAnalysed] = useState(false);
  const [busy, setBusy] = useState(false);

  const analyse = () => {
    setBusy(true);
    setTimeout(() => {
      setBusy(false);
      setAnalysed(true);
    }, 1200);
  };

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <PageHeader title="Profil professionnel" description="Votre fiche de présentation sur BENA." icon={UserRound} />

      <Card className="overflow-hidden">
        <div className="h-28 bg-bena-gradient" />
        <CardContent className="p-6">
          <div className="-mt-14 flex flex-col gap-4 sm:flex-row sm:items-end">
            <Avatar className="size-24 border-4 border-background">
              <AvatarFallback className={`${currentUser.avatarColor} text-2xl`}>{currentUser.initials}</AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <div className="flex items-center gap-2">
                <h2 className="text-2xl font-bold">{currentUser.name}</h2>
                <BadgeCheck className="size-5 text-primary" />
              </div>
              <p className="text-sm text-muted-foreground">{currentUser.type} · <MapPin className="inline size-3" /> {currentUser.region}</p>
            </div>
            <Button variant="outline" asChild><Link href="/reseau">Modifier</Link></Button>
          </div>

          <div className="mt-6 grid gap-6 md:grid-cols-2">
            <div>
              <h3 className="mb-2 text-sm font-semibold">Activité</h3>
              <p className="text-sm text-muted-foreground">Maraîchage, cultures de contre-saison et vente groupée.</p>
              <h3 className="mb-2 mt-4 text-sm font-semibold">Produits</h3>
              <div className="flex flex-wrap gap-2">
                {PRODUCTS.map((p) => <Badge key={p} variant="secondary">{p}</Badge>)}
              </div>
              <h3 className="mb-2 mt-4 text-sm font-semibold">Services</h3>
              <div className="flex flex-wrap gap-2">
                {SERVICES.map((s) => <Badge key={s} variant="outline">{s}</Badge>)}
              </div>
            </div>
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-sm"><Ruler className="size-4 text-primary" /> Localisation GPS : 12.3714° N, 1.5197° W</div>
              <div className="flex items-center gap-2 text-sm"><FileText className="size-4 text-primary" /> RCCM : BFO-2024-A-12345</div>
              <div className="flex items-center gap-2 text-sm"><FileText className="size-4 text-primary" /> NIF : 00045678A</div>
              <div className="flex items-center gap-2 text-sm"><BadgeCheck className="size-4 text-primary" /> Compte vérifié par l&apos;administration</div>
              <Button onClick={analyse} disabled={busy} className="w-full bg-bena-gradient">
                <Sparkles className="mr-2 size-4" /> {busy ? "Analyse en cours…" : "Analyser ce profil"}
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {analysed && (
        <Card className="border-primary/40">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base"><Sparkles className="size-5 text-primary" /> Analyse IA du profil</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-sm">{ANALYSIS.resume}</p>
            <div>
              <div className="mb-1 flex items-center justify-between text-sm">
                <span className="font-medium">Niveau de maturité</span>
                <span className="font-bold text-primary">{ANALYSIS.maturite}%</span>
              </div>
              <Progress value={ANALYSIS.maturite} />
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <h4 className="mb-2 text-sm font-semibold text-emerald-600">Points forts</h4>
                <ul className="space-y-1 text-sm">
                  {ANALYSIS.forces.map((f) => <li key={f} className="flex items-center gap-2"><CheckCircle2 className="size-4 text-emerald-600" /> {f}</li>)}
                </ul>
              </div>
              <div>
                <h4 className="mb-2 text-sm font-semibold text-amber-600">Besoins identifiés</h4>
                <ul className="space-y-1 text-sm">
                  {ANALYSIS.besoins.map((b) => <li key={b} className="flex items-center gap-2"><Upload className="size-4 text-amber-600" /> {b}</li>)}
                </ul>
              </div>
            </div>
            <div>
              <h4 className="mb-2 text-sm font-semibold">Recommandations</h4>
              <ul className="space-y-1 text-sm">
                {ANALYSIS.recommandations.map((r) => <li key={r} className="flex items-center gap-2"><Sparkles className="size-4 text-primary" /> {r}</li>)}
              </ul>
            </div>
          </CardContent>
        </Card>
      )}

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0">
          <CardTitle className="text-base">Documents déposés</CardTitle>
          <Button variant="outline" size="sm"><Upload className="mr-2 size-4" /> Téléverser</Button>
        </CardHeader>
        <CardContent className="space-y-2">
          {DOCUMENTS.slice(0, 3).map((d) => (
            <div key={d.id} className="flex items-center gap-3 rounded-lg border p-3">
              <FileText className="size-5 text-primary" />
              <span className="flex-1 text-sm font-medium">{d.title}</span>
              <Badge variant="secondary">{d.type}</Badge>
              <span className="text-xs text-muted-foreground">{d.size}</span>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
