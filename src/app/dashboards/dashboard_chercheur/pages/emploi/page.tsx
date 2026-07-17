"use client";

import { useMemo, useState } from "react";
import {
  Briefcase,
  MapPin,
  Send,
  Sparkles,
  Plus,
  Search,
  ArrowRight,
  Loader2,
  FileUp,
  CheckCircle2,
  Clock,
  XCircle,
  Wallet,
  GraduationCap,
  Building2,
} from "lucide-react";
import { PageHeader } from "@/components/shared/page-header";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { JOBS } from "@/lib/mock-data";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

type Application = {
  id: string;
  title: string;
  company: string;
  appliedAt: string;
  status: "Envoyée" | "En revue" | "Entretien" | "Acceptée" | "Refusée";
};

const SEED_APPS: Application[] = [
  {
    id: "a1",
    title: "Conseiller agricole junior",
    company: "Coopérative Espoir",
    appliedAt: "il y a 2 j",
    status: "Entretien",
  },
  {
    id: "a2",
    title: "Stagiaire agronomie",
    company: "Fédération Riz",
    appliedAt: "il y a 5 j",
    status: "En revue",
  },
];

const STATUS_META: Record<
  Application["status"],
  { color: string; icon: React.ComponentType<{ className?: string }> }
> = {
  Envoyée: { color: "bg-sky-500/15 text-sky-700", icon: Send },
  "En revue": { color: "bg-amber-500/15 text-amber-700", icon: Clock },
  Entretien: { color: "bg-indigo-500/15 text-indigo-700", icon: Briefcase },
  Acceptée: { color: "bg-emerald-500/15 text-emerald-700", icon: CheckCircle2 },
  Refusée: { color: "bg-destructive/10 text-destructive", icon: XCircle },
};

const TYPES = ["Tous", "CDI", "CDD", "Stage", "Freelance"];
const REGIONS = ["Toutes", "Ouagadougou", "Bobo-Dioulasso", "Plateau Central", "Bama", "Banfora", "Koudougou"];

export default function EmploiPage() {
  const [query, setQuery] = useState("");
  const [type, setType] = useState("Tous");
  const [region, setRegion] = useState("Toutes");
  const [apps, setApps] = useState<Application[]>(SEED_APPS);
  const [applyJob, setApplyJob] = useState<typeof JOBS[number] | null>(null);
  const [openJobId, setOpenJobId] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [letter, setLetter] = useState("");
  const [cv, setCv] = useState<string | null>(null);
  const [publishOpen, setPublishOpen] = useState(false);
  const [pubForm, setPubForm] = useState({
    title: "",
    company: "",
    location: "Ouagadougou",
    type: "CDI",
    description: "",
  });

  const results = useMemo(
    () =>
      JOBS.filter((j) => {
        const q = `${j.title} ${j.company} ${j.location} ${j.description}`.toLowerCase();
        const matchQ = q.includes(query.toLowerCase());
        const matchT = type === "Tous" || j.type === type;
        const matchR = region === "Toutes" || j.location === region;
        return matchQ && matchT && matchR;
      }),
    [query, type, region]
  );

  const openApply = (job: typeof JOBS[number]) => {
    setApplyJob(job);
    setLetter("");
    setCv(null);
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!applyJob) return;
    if (!cv) {
      toast.error("Veuillez joindre votre CV.");
      return;
    }
    setBusy(true);
    setTimeout(() => {
      setApps((a) => [
        {
          id: `a-${Date.now()}`,
          title: applyJob.title,
          company: applyJob.company,
          appliedAt: "à l&apos;instant",
          status: "Envoyée",
        },
        ...a,
      ]);
      setBusy(false);
      setApplyJob(null);
      toast.success("Candidature envoyée", {
        description: `Votre dossier chez ${applyJob.company} a été transmis.`,
      });
    }, 900);
  };

  const publish = (e: React.FormEvent) => {
    e.preventDefault();
    if (!pubForm.title || !pubForm.company) {
      toast.error("Titre et entreprise requis.");
      return;
    }
    setBusy(true);
    setTimeout(() => {
      setBusy(false);
      setPublishOpen(false);
      toast.success("Offre publiée", {
        description: "Votre offre est désormais visible par les candidats.",
      });
      setPubForm({ title: "", company: "", location: "Ouagadougou", type: "CDI", description: "" });
    }, 700);
  };

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <PageHeader
        title="Module Emploi"
        description="Offres, stages et missions de l&apos;écosystème agricole."
        icon={Briefcase}
        action={
          <Button className="bg-bena-gradient" onClick={() => setPublishOpen(true)}>
            <Plus className="mr-2 size-4" /> Publier une offre
          </Button>
        }
      />

      <div className="grid gap-4 sm:grid-cols-3">
        <Card>
          <CardContent className="p-4">
            <p className="text-sm text-muted-foreground">Candidatures envoyées</p>
            <p className="mt-2 text-2xl font-bold">{apps.length}</p>
            <p className="text-xs text-muted-foreground">dont {apps.filter((a) => a.status === "Entretien").length} en entretien</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <p className="text-sm text-muted-foreground">Offres correspondantes</p>
            <p className="mt-2 text-2xl font-bold text-primary">{results.length}</p>
            <p className="text-xs text-muted-foreground">selon votre profil</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <p className="text-sm text-muted-foreground">Taux de réponse moyen</p>
            <p className="mt-2 text-2xl font-bold">62 %</p>
            <p className="text-xs text-muted-foreground">vs. 31 % hors BENA</p>
          </CardContent>
        </Card>
      </div>

      <Card className="bg-primary/5">
        <CardContent className="flex items-start gap-3 p-4">
          <Sparkles className="mt-0.5 size-5 shrink-0 text-primary" />
          <div>
            <p className="text-sm">
              <span className="font-semibold">IA BENA :</span> 3 offres correspondent à votre
              profil de producteur diversifié. Nous avons mis en avant celles avec le meilleur
              match.
            </p>
          </div>
        </CardContent>
      </Card>

      <Tabs defaultValue="offres">
        <TabsList>
          <TabsTrigger value="offres">
            <Briefcase className="mr-1 size-4" /> Offres ({JOBS.length})
          </TabsTrigger>
          <TabsTrigger value="candidatures">
            <Send className="mr-1 size-4" /> Mes candidatures ({apps.length})
          </TabsTrigger>
          <TabsTrigger value="profil">
            <GraduationCap className="mr-1 size-4" /> Mon profil candidat
          </TabsTrigger>
        </TabsList>

        <TabsContent value="offres" className="mt-4 space-y-4">
          <div className="flex flex-col gap-3 sm:flex-row">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Rechercher un poste, une entreprise, une compétence…"
                className="pl-9"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            <span className="text-xs font-medium text-muted-foreground">Type :</span>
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
          <div className="flex flex-wrap gap-2">
            <span className="text-xs font-medium text-muted-foreground">Région :</span>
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

          <p className="text-sm text-muted-foreground">{results.length} offre(s) trouvée(s)</p>

          <div className="space-y-3">
            {results.map((j) => (
              <Card key={j.id} className="bena-card-hover">
                <CardContent className="p-5">
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <h3 className="font-semibold">{j.title}</h3>
                        <Badge variant="secondary">{j.type}</Badge>
                      </div>
                      <p className="mt-1 text-sm text-muted-foreground">{j.description}</p>
                      <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground">
                        <span className="flex items-center gap-1 font-medium text-foreground">
                          <Building2 className="size-3" /> {j.company}
                        </span>
                        <span className="flex items-center gap-1">
                          <MapPin className="size-3" /> {j.location}
                        </span>
                        <span className="flex items-center gap-1">
                          <Wallet className="size-3" /> Rémunération attractive
                        </span>
                        <span>{j.posted}</span>
                      </div>
                    </div>
                    <div className="flex shrink-0 gap-2">
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => setOpenJobId(j.id)}
                      >
                        Détails
                      </Button>
                      <Button
                        size="sm"
                        className="bg-bena-gradient"
                        onClick={() => openApply(j)}
                      >
                        Postuler <ArrowRight className="ml-1 size-4" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
            {results.length === 0 && (
              <Card>
                <CardContent className="p-8 text-center text-sm text-muted-foreground">
                  Aucune offre ne correspond à vos critères.
                </CardContent>
              </Card>
            )}
          </div>
        </TabsContent>

        <TabsContent value="candidatures" className="mt-4 space-y-3">
          {apps.length === 0 ? (
            <Card>
              <CardContent className="p-8 text-center text-sm text-muted-foreground">
                Aucune candidature envoyée.
              </CardContent>
            </Card>
          ) : (
            apps.map((a) => {
              const meta = STATUS_META[a.status];
              const Icon = meta.icon;
              return (
                <Card key={a.id} className="bena-card-hover">
                  <CardContent className="p-5">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <div className="flex items-center gap-2">
                          <h3 className="font-semibold">{a.title}</h3>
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
                          {a.company} · Candidature {a.appliedAt}
                        </p>
                      </div>
                      <Button size="sm" variant="outline">
                        Voir le détail
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              );
            })
          )}
        </TabsContent>

        <TabsContent value="profil" className="mt-4">
          <Card>
            <CardContent className="p-6">
              <h3 className="font-semibold">Mon profil candidat</h3>
              <p className="mt-1 text-sm text-muted-foreground">
                Complétez votre profil pour augmenter votre visibilité auprès des recruteurs agricoles.
              </p>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {[
                  { label: "CV à jour", done: true },
                  { label: "Photo professionnelle", done: true },
                  { label: "Compétences", done: false },
                  { label: "Expériences professionnelles", done: false },
                  { label: "Langues parlées", done: true },
                  { label: "Préférences régionales", done: false },
                ].map((it) => (
                  <div
                    key={it.label}
                    className="flex items-center justify-between rounded-lg border p-3 text-sm"
                  >
                    <span className="flex items-center gap-2">
                      {it.done ? (
                        <CheckCircle2 className="size-4 text-emerald-600" />
                      ) : (
                        <Clock className="size-4 text-amber-600" />
                      )}
                      {it.label}
                    </span>
                    <Button size="sm" variant="outline">
                      {it.done ? "Modifier" : "Compléter"}
                    </Button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Dialog détails offre */}
      <Dialog
        open={!!openJobId}
        onOpenChange={(o) => {
          if (!o) setOpenJobId(null);
        }}
      >
        <DialogContent className="sm:max-w-lg">
          {(() => {
            const job = JOBS.find((x) => x.id === openJobId);
            if (!job) return null;
            return (
              <>
                <DialogHeader>
                  <DialogTitle>{job.title}</DialogTitle>
                  <DialogDescription>
                    {job.company} · {job.location} · {job.type}
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-3 text-sm">
                  <p>{job.description}</p>
                  <div className="rounded-lg border bg-muted/30 p-3">
                    <p className="font-medium">Profil recherché</p>
                    <ul className="mt-1 list-disc space-y-1 pl-5 text-muted-foreground">
                      <li>Diplôme en agronomie ou équivalent</li>
                      <li>2 ans d&apos;expérience minimum</li>
                      <li>Maîtrise du français, anglais souhaité</li>
                    </ul>
                  </div>
                  <p className="text-xs text-muted-foreground">Publiée {job.posted}</p>
                </div>
                <DialogFooter>
                  <Button
                    className="bg-bena-gradient"
                    onClick={() => {
                      setOpenJobId(null);
                      openApply(job);
                    }}
                  >
                    Postuler à cette offre
                  </Button>
                </DialogFooter>
              </>
            );
          })()}
        </DialogContent>
      </Dialog>

      {/* Dialog candidature */}
      <Dialog
        open={!!applyJob}
        onOpenChange={(o) => {
          if (!o) setApplyJob(null);
        }}
      >
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>Postuler : {applyJob?.title}</DialogTitle>
            <DialogDescription>{applyJob?.company} · {applyJob?.location}</DialogDescription>
          </DialogHeader>
          <form onSubmit={submit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="cv">CV (PDF, DOC)</Label>
              <Button
                type="button"
                variant="outline"
                className="w-full justify-start"
                onClick={() => setCv("CV_Amadou_Traore.pdf")}
              >
                <FileUp className="mr-2 size-4" />
                {cv ?? "Téléverser votre CV"}
              </Button>
            </div>
            <div className="space-y-2">
              <Label htmlFor="letter">Lettre de motivation</Label>
              <Textarea
                id="letter"
                rows={5}
                placeholder="Expliquez votre motivation et vos compétences…"
                value={letter}
                onChange={(e) => setLetter(e.target.value)}
              />
            </div>
            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setApplyJob(null)}>
                Annuler
              </Button>
              <Button type="submit" className="bg-bena-gradient" disabled={busy}>
                {busy ? (
                  <>
                    <Loader2 className="mr-2 size-4 animate-spin" /> Envoi…
                  </>
                ) : (
                  "Envoyer la candidature"
                )}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* Dialog publier offre */}
      <Dialog open={publishOpen} onOpenChange={setPublishOpen}>
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>Publier une offre</DialogTitle>
            <DialogDescription>
              Touchez les profils qualifiés de l&apos;écosystème BENA.
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={publish} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="p-title">Titre du poste</Label>
              <Input
                id="p-title"
                placeholder="Ex : Technicien agricole"
                value={pubForm.title}
                onChange={(e) => setPubForm((p) => ({ ...p, title: e.target.value }))}
                required
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-2">
                <Label htmlFor="p-comp">Entreprise</Label>
                <Input
                  id="p-comp"
                  value={pubForm.company}
                  onChange={(e) => setPubForm((p) => ({ ...p, company: e.target.value }))}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="p-loc">Lieu</Label>
                <Input
                  id="p-loc"
                  value={pubForm.location}
                  onChange={(e) => setPubForm((p) => ({ ...p, location: e.target.value }))}
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="p-desc">Description</Label>
              <Textarea
                id="p-desc"
                rows={4}
                value={pubForm.description}
                onChange={(e) => setPubForm((p) => ({ ...p, description: e.target.value }))}
              />
            </div>
            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setPublishOpen(false)}>
                Annuler
              </Button>
              <Button type="submit" className="bg-bena-gradient" disabled={busy}>
                {busy ? "Publication…" : "Publier l&apos;offre"}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
