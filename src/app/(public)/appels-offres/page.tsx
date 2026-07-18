"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  Megaphone,
  Search,
  MapPin,
  CalendarClock,
  Users,
  ArrowRight,
  LogIn,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { TENDERS } from "@/lib/mock-data";

const TYPES = ["Tous", "Appel d'offres", "Marché", "Appel à projets", "Recrutement"];

export default function TendersPage() {
  const [query, setQuery] = useState("");
  const [type, setType] = useState("Tous");
  const [openId, setOpenId] = useState<string | null>(null);

  const results = useMemo(
    () =>
      TENDERS.filter((t) => {
        const q = `${t.title} ${t.organization} ${t.region} ${t.description}`.toLowerCase();
        const matchQ = q.includes(query.toLowerCase());
        const matchT = type === "Tous" || t.type === type;
        return matchQ && matchT;
      }),
    [query, type]
  );

  const open = TENDERS.find((t) => t.id === openId) ?? null;

  return (
    <div className="mx-auto w-full max-w-6xl flex-1 space-y-8 px-4 py-10 sm:px-6">
      {/* Grand titre */}
      <section className="text-center">
        <span className="mb-3 inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary">
          <Megaphone className="size-4" /> Opportunités
        </span>
        <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">
          Appels d&apos;offres & Opportunités
        </h1>
        <p className="mx-auto mt-3 max-w-2xl text-lg text-muted-foreground">
          Marchés, appels à projets, concours et recrutements ouverts dans
          l&apos;écosystème agricole BENA.
        </p>
        <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Button asChild className="bg-bena-gradient">
            <Link href="/auth/connexion">
              <LogIn className="mr-2 size-4" /> Se connecter pour postuler
            </Link>
          </Button>
          <Button asChild variant="outline">
            <Link href="/auth/inscription">Créer un compte</Link>
          </Button>
        </div>
      </section>

      {/* Filtres compacts */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Rechercher un appel, une organisation, un secteur…"
            className="pl-9"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
        <div className="flex flex-wrap gap-2">
          {TYPES.map((t) => (
            <Button
              key={t}
              size="sm"
              variant={type === t ? "default" : "outline"}
              onClick={() => setType(t)}
              className={type === t ? "bg-bena-gradient" : ""}
            >
              {t}
            </Button>
          ))}
        </div>
      </div>

      {/* Cards d'offres */}
      <div className="grid gap-4 md:grid-cols-2">
        {results.map((t) => (
          <Card key={t.id} className="bena-card-hover">
            <CardContent className="p-5">
              <div className="flex items-center justify-between gap-2">
                <Badge>{t.type}</Badge>
                <span className="flex items-center gap-1 text-xs text-muted-foreground">
                  <CalendarClock className="size-3" /> Échéance : {t.deadline}
                </span>
              </div>
              <button
                onClick={() => setOpenId(t.id)}
                className="mt-3 block text-left font-semibold hover:text-primary"
              >
                {t.title}
              </button>
              <p className="mt-1 text-sm text-muted-foreground">{t.description}</p>
              <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted-foreground">
                <span className="flex items-center gap-1 font-medium text-foreground">
                  {t.organization}
                </span>
                <span className="flex items-center gap-1">
                  <MapPin className="size-3" /> {t.region}
                </span>
                {t.budget && <span className="font-medium text-primary">{t.budget}</span>}
              </div>
              <div className="mt-3 flex items-center justify-between">
                <span className="flex items-center gap-1 text-xs text-muted-foreground">
                  <Users className="size-3" /> {t.applicants} candidat(s)
                </span>
                <Button
                  size="sm"
                  className="bg-bena-gradient"
                  onClick={() => setOpenId(t.id)}
                >
                  Détails <ArrowRight className="ml-1 size-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
        {results.length === 0 && (
          <Card className="md:col-span-2">
            <CardContent className="p-8 text-center text-sm text-muted-foreground">
              Aucun appel ne correspond à vos critères.
            </CardContent>
          </Card>
        )}
      </div>

      <Dialog
        open={!!open}
        onOpenChange={(o) => {
          if (!o) setOpenId(null);
        }}
      >
        <DialogContent className="sm:max-w-xl">
          {open && (
            <>
              <DialogHeader>
                <DialogTitle>{open.title}</DialogTitle>
                <DialogDescription>
                  {open.organization} · {open.region}
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-3 text-sm">
                <p>{open.description}</p>
                <div className="grid grid-cols-2 gap-2 rounded-lg border bg-muted/30 p-3">
                  <div><span className="text-muted-foreground">Type :</span> {open.type}</div>
                  <div><span className="text-muted-foreground">Échéance :</span> {open.deadline}</div>
                  <div><span className="text-muted-foreground">Budget :</span> {open.budget ?? "—"}</div>
                  <div><span className="text-muted-foreground">Candidats :</span> {open.applicants}</div>
                </div>
                <div>
                  <p className="mb-1 font-semibold">Critères d&apos;éligibilité</p>
                  <ul className="list-disc space-y-1 pl-5 text-muted-foreground">
                    <li>Profil BENA vérifié</li>
                    <li>Aucune incidence administrative</li>
                    <li>Capacité financière suffisante</li>
                  </ul>
                </div>
                <div>
                  <p className="mb-1 font-semibold">Pièces à fournir</p>
                  <ul className="list-disc space-y-1 pl-5 text-muted-foreground">
                    <li>Proposition technique et financière</li>
                    <li>RCCM, NIF, attestation fiscale</li>
                    <li>Références récentes (3 dernières années)</li>
                  </ul>
                </div>
              </div>
              <DialogFooter>
                <Button asChild className="bg-bena-gradient">
                  <Link href="/auth/connexion">
                    <LogIn className="mr-2 size-4" /> Se connecter pour postuler
                  </Link>
                </Button>
              </DialogFooter>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
