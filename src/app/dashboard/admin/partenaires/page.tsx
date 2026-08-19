"use client";

import { useState } from "react";
import { Building2, Search, MapPin, ShieldCheck, MoreHorizontal, Plus, Check, X } from "lucide-react";
import { PageHeader } from "@/components/shared/page-header";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { PARTNERS } from "@/lib/mock-data";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

export default function PartenairesPage() {
  const [query, setQuery] = useState("");

  const partners = [
    ...PARTNERS,
    { name: "FENACOM", type: "Coopérative" },
    { name: "CEDEAO", type: "Institution" },
    { name: "FAO Burkina", type: "Institution" },
  ];

  const results = partners.filter((p) => 
    p.name.toLowerCase().includes(query.toLowerCase()) ||
    p.type.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <PageHeader
        title="Partenaires institutionnels"
        description="Gérez les partenariats officiels de la plateforme BENA."
        icon={Building2}
        action={<Button className="bg-bena-gradient"><Plus className="mr-2 size-4" /> Nouveau partenaire</Button>}
      />

      <div className="relative">
        <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
        <Input placeholder="Rechercher un partenaire…" className="pl-9" value={query} onChange={(e) => setQuery(e.target.value)} />
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {results.map((p, i) => (
          <Card key={i} className="bena-card-hover">
            <CardContent className="p-5">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-3 flex-1">
                  <Avatar className="size-12 bg-primary/10">
                    <AvatarFallback className="bg-primary/20 text-primary font-bold">
                      {p.name.substring(0, 2).toUpperCase()}
                    </AvatarFallback>
                  </Avatar>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <h3 className="truncate font-semibold">{p.name}</h3>
                      <ShieldCheck className="size-4 text-primary shrink-0" />
                    </div>
                    <p className="text-sm text-muted-foreground">{p.type}</p>
                    <div className="mt-2 flex items-center gap-2 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1"><MapPin className="size-3" /> National</span>
                    </div>
                  </div>
                </div>
                <Button size="icon" variant="ghost">
                  <MoreHorizontal className="size-4" />
                </Button>
              </div>
              <div className="mt-4 flex gap-2">
                <Button size="sm" variant="outline" className="flex-1" onClick={() => toast.info("Détails", { description: p.name })}>
                  Voir détails
                </Button>
                <Button size="sm" className="flex-1 bg-bena-gradient" onClick={() => toast.success("Contact envoyé", { description: p.name })}>
                  Contacter
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="border-dashed">
        <CardContent className="flex flex-col items-center justify-center p-8 text-center">
          <Building2 className="size-12 text-muted-foreground mb-4" />
          <h3 className="font-semibold mb-2">Ajouter un nouveau partenaire</h3>
          <p className="text-sm text-muted-foreground mb-4 max-w-sm">
            Enregistrez un nouvel organisme partenaire pour étendre le réseau BENA.
          </p>
          <Button className="bg-bena-gradient" onClick={() => toast.info("Formulaire", { description: "Ajout de partenaire" })}>
            <Plus className="mr-2 size-4" /> Ajouter un partenaire
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
