"use client";

import { HeartHandshake, Plus, ArrowRight, Users, MapPin, Calendar } from "lucide-react";
import { PageHeader } from "@/components/shared/page-header";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { toast } from "sonner";

export default function AccompagnementPage() {
  const projects = [
    { id: 1, name: "Projet Maraîchage", region: "Centre", beneficiaries: 120, progress: 75, status: "En cours" },
    { id: 2, name: "Appui Coton", region: "Ouest", beneficiaries: 85, progress: 45, status: "En cours" },
    { id: 3, name: "Formation Irrigation", region: "Nord", beneficiaries: 200, progress: 90, status: "Finalisation" },
    { id: 4, name: "Élevage Caprin", region: "Est", beneficiaries: 60, progress: 30, status: "Démarrage" },
  ];

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <PageHeader
        title="Accompagnement"
        description="Suivez vos projets d'accompagnement des producteurs et bénéficiaires."
        icon={HeartHandshake}
        action={<Button className="bg-bena-gradient"><Plus className="mr-2 size-4" /> Nouveau projet</Button>}
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardContent className="flex items-center gap-3 p-4">
            <span className="grid size-11 place-items-center rounded-lg bg-primary/10 text-primary">
              <HeartHandshake className="size-6" />
            </span>
            <div>
              <p className="text-2xl font-bold">11</p>
              <p className="text-xs text-muted-foreground">Projets actifs</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center gap-3 p-4">
            <span className="grid size-11 place-items-center rounded-lg bg-primary/10 text-primary">
              <Users className="size-6" />
            </span>
            <div>
              <p className="text-2xl font-bold">480</p>
              <p className="text-xs text-muted-foreground">Bénéficiaires</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center gap-3 p-4">
            <span className="grid size-11 place-items-center rounded-lg bg-primary/10 text-primary">
              <MapPin className="size-6" />
            </span>
            <div>
              <p className="text-2xl font-bold">8</p>
              <p className="text-xs text-muted-foreground">Régions</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center gap-3 p-4">
            <span className="grid size-11 place-items-center rounded-lg bg-primary/10 text-primary">
              <Calendar className="size-6" />
            </span>
            <div>
              <p className="text-2xl font-bold">3</p>
              <p className="text-xs text-muted-foreground">À finaliser</p>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="space-y-3">
        {projects.map((p) => (
          <Card key={p.id} className="bena-card-hover">
            <CardContent className="p-5">
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <h3 className="font-semibold">{p.name}</h3>
                    <Badge variant={p.status === "Finalisation" ? "default" : "outline"} className={p.status === "Finalisation" ? "bg-bena-gradient" : ""}>
                      {p.status}
                    </Badge>
                  </div>
                  <div className="flex items-center gap-4 text-sm text-muted-foreground mb-3">
                    <span className="flex items-center gap-1"><MapPin className="size-3" /> {p.region}</span>
                    <span className="flex items-center gap-1"><Users className="size-3" /> {p.beneficiaries} bénéficiaires</span>
                  </div>
                  <div>
                    <div className="mb-1 flex items-center justify-between text-sm">
                      <span className="font-medium">Progression</span>
                      <span className="font-bold text-primary">{p.progress}%</span>
                    </div>
                    <Progress value={p.progress} />
                  </div>
                </div>
                <Button size="sm" variant="outline" onClick={() => toast.info("Détails", { description: p.name })}>
                  Voir détails <ArrowRight className="ml-1 size-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
