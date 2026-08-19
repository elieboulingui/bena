"use client";

import { useState } from "react";
import { Search, FlaskConical, FileText, GraduationCap, ExternalLink, Star, Plus } from "lucide-react";
import { PageHeader } from "@/components/shared/page-header";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { DOCUMENTS } from "@/lib/mock-data";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

const CATEGORIES = ["Tous", "Agronomie", "Élevage", "Irrigation", "Transformation", "Sol"];
const TYPES = ["Tous", "Publication", "Dataset", "Thèse", "Fiche technique"];

export default function RecherchePage() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("Tous");
  const [type, setType] = useState("Tous");
  const [favorites, setFavorites] = useState<Record<string, boolean>>({});

  const results = DOCUMENTS.filter((d) => {
    const q = d.title.toLowerCase();
    const matchQ = q.includes(query.toLowerCase());
    const matchC = category === "Tous" || d.category === category;
    const matchT = type === "Tous" || d.type === type;
    return matchQ && matchC && matchT;
  });

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <PageHeader
        title="Recherche scientifique"
        description="Publiez vos travaux, accédez aux datasets et collaborez avec la communauté."
        icon={FlaskConical}
        action={
          <Button className="bg-bena-gradient" onClick={() => toast.info("Publication", { description: "Formulaire de soumission" })}>
            <Plus className="mr-2 size-4" /> Publier
          </Button>
        }
      />

      <div className="relative">
        <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
        <Input 
          placeholder="Rechercher des publications, datasets, thèses…" 
          className="pl-9" 
          value={query} 
          onChange={(e) => setQuery(e.target.value)} 
        />
      </div>

      <Tabs defaultValue="tous">
        <TabsList>
          <TabsTrigger value="tous"><FileText className="mr-1 size-4" /> Tous</TabsTrigger>
          <TabsTrigger value="favoris"><Star className="mr-1 size-4" /> Favoris</TabsTrigger>
          <TabsTrigger value="mes-publications"><GraduationCap className="mr-1 size-4" /> Mes publications</TabsTrigger>
        </TabsList>

        <TabsContent value="tous" className="mt-4 space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            {CATEGORIES.map((c) => (
              <Button 
                key={c} 
                size="sm" 
                variant={category === c ? "default" : "outline"} 
                onClick={() => setCategory(c)} 
                className={category === c ? "bg-bena-gradient" : ""}
              >
                {c}
              </Button>
            ))}
          </div>
          <div className="flex flex-wrap items-center gap-2">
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
          <p className="text-sm text-muted-foreground">{results.length} résultat(s)</p>

          <div className="space-y-3">
            {results.map((d) => (
              <Card key={d.id} className="bena-card-hover">
                <CardContent className="p-5">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <Badge variant="outline">{d.category}</Badge>
                        <span className="text-xs text-muted-foreground">{d.type}</span>
                      </div>
                      <h3 className="font-semibold text-base mb-2">{d.title}</h3>
                      <p className="text-sm text-muted-foreground mb-3">
                        Résumé de la recherche avec la méthodologie, les résultats et les conclusions de l'étude.
                      </p>
                      <div className="flex items-center gap-4 text-xs text-muted-foreground">
                        <span className="flex items-center gap-1"><FileText className="size-3" /> {d.size}</span>
                        <span className="flex items-center gap-1"><FlaskConical className="size-3" /> INERA</span>
                        <span className="flex items-center gap-1">📅 2024</span>
                      </div>
                    </div>
                    <div className="flex flex-col gap-2">
                      <Button 
                        size="icon" 
                        variant="ghost" 
                        onClick={() => setFavorites((f) => ({ ...f, [d.id]: !f[d.id] }))}
                      >
                        <Star className={cn("size-4", favorites[d.id] ? "fill-amber-400 text-amber-400" : "text-muted-foreground")} />
                      </Button>
                      <Button size="sm" variant="outline" className="bg-bena-gradient">
                        <ExternalLink className="mr-1 size-4" /> Voir
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
            {results.length === 0 && (
              <Card><CardContent className="p-8 text-center text-sm text-muted-foreground">Aucun résultat ne correspond.</CardContent></Card>
            )}
          </div>
        </TabsContent>

        <TabsContent value="favoris" className="mt-4 space-y-3">
          {DOCUMENTS.filter((d) => favorites[d.id]).map((d) => (
            <Card key={d.id} className="bena-card-hover">
              <CardContent className="p-5">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <Badge variant="outline" className="mb-2">{d.category}</Badge>
                    <h3 className="font-semibold text-base mb-2">{d.title}</h3>
                    <p className="text-sm text-muted-foreground">{d.size}</p>
                  </div>
                  <Button size="sm" variant="outline" className="bg-bena-gradient">
                    <ExternalLink className="mr-1 size-4" /> Voir
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
          {Object.values(favorites).filter(Boolean).length === 0 && (
            <Card><CardContent className="p-8 text-center text-sm text-muted-foreground">Aucun favori.</CardContent></Card>
          )}
        </TabsContent>

        <TabsContent value="mes-publications" className="mt-4 space-y-3">
          {DOCUMENTS.slice(0, 2).map((d) => (
            <Card key={d.id} className="bena-card-hover">
              <CardContent className="p-5">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <Badge variant="outline" className="mb-2">{d.category}</Badge>
                    <h3 className="font-semibold text-base mb-2">{d.title}</h3>
                    <p className="text-sm text-muted-foreground">{d.size}</p>
                  </div>
                  <Button size="sm" variant="outline" className="bg-bena-gradient">
                    <ExternalLink className="mr-1 size-4" /> Voir
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </TabsContent>
      </Tabs>
    </div>
  );
}
