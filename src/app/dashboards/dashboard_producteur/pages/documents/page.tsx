"use client";

import { useMemo, useState } from "react";
import {
  FolderOpen,
  FileText,
  Video,
  Upload,
  BookOpen,
  GraduationCap,
  Scale,
  Search,
  Download,
  Eye,
  Star,
  Clock,
  Plus,
} from "lucide-react";
import { PageHeader } from "@/components/shared/page-header";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { DOCUMENTS } from "@/lib/mock-data";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

const TYPES = ["Tous", "PDF", "Vidéo"];
const CATEGORIES = ["Tous", "Guide", "Fiche technique", "Formation", "Réglementation"];

const STATS = [
  { icon: BookOpen, label: "Guides pratiques", n: 24 },
  { icon: GraduationCap, label: "Formations", n: 12 },
  { icon: Scale, label: "Réglementations", n: 8 },
  { icon: FileText, label: "Fiches techniques", n: 32 },
];

export default function DocumentsPage() {
  const [query, setQuery] = useState("");
  const [type, setType] = useState("Tous");
  const [category, setCategory] = useState("Tous");
  const [favorites, setFavorites] = useState<Record<string, boolean>>({ d2: true, d5: true });

  const results = useMemo(
    () =>
      DOCUMENTS.filter((d) => {
        const q = d.title.toLowerCase();
        const matchQ = q.includes(query.toLowerCase());
        const matchT = type === "Tous" || d.type === type;
        const matchC = category === "Tous" || d.category === category;
        return matchQ && matchT && matchC;
      }),
    [query, type, category]
  );

  const recent = DOCUMENTS.slice(0, 3);

  return (
    <div className="mx-auto w-full max-w-6xl flex-1 space-y-6 px-4 py-6 sm:px-6">
      <PageHeader
        title="Centre documentaire"
        description="Guides, fiches techniques, formations et réglementations."
        icon={FolderOpen}
        action={
          <Button
            className="bg-bena-gradient"
            onClick={() => toast.info("Téléversement — démo", { description: "Sélectionnez un fichier PDF ou vidéo." })}
          >
            <Plus className="mr-2 size-4" /> Téléverser
          </Button>
        }
      />

      {/* Stats */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {STATS.map((c) => (
          <Card key={c.label}>
            <CardContent className="flex items-center gap-3 p-4">
              <span className="grid size-11 place-items-center rounded-lg bg-primary/10 text-primary">
                <c.icon className="size-6" />
              </span>
              <div>
                <p className="text-2xl font-bold">{c.n}</p>
                <p className="text-xs text-muted-foreground">{c.label}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Tabs defaultValue="tous">
        <TabsList>
          <TabsTrigger value="tous">
            <FileText className="mr-1 size-4" /> Tous
          </TabsTrigger>
          <TabsTrigger value="favoris">
            <Star className="mr-1 size-4" /> Favoris ({Object.values(favorites).filter(Boolean).length})
          </TabsTrigger>
          <TabsTrigger value="recents">
            <Clock className="mr-1 size-4" /> Récents
          </TabsTrigger>
        </TabsList>

        <TabsContent value="tous" className="mt-4 space-y-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Rechercher un document, une fiche technique, un guide…"
              className="pl-9"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
          <div className="flex flex-wrap items-center gap-2">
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
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-medium text-muted-foreground">Catégorie :</span>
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
          <p className="text-sm text-muted-foreground">{results.length} document(s)</p>

          <div className="space-y-2">
            {results.map((d) => (
              <Card key={d.id} className="bena-card-hover">
                <CardContent className="flex items-center gap-4 p-4">
                  {d.type === "Vidéo" ? (
                    <Video className="size-7 text-primary" />
                  ) : (
                    <FileText className="size-7 text-primary" />
                  )}
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-medium">{d.title}</p>
                    <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                      <Badge variant="outline">{d.category}</Badge>
                      <span>{d.type}</span>
                      <span>· {d.size}</span>
                    </div>
                  </div>
                  <Button
                    size="icon"
                    variant="ghost"
                    onClick={() =>
                      setFavorites((f) => ({ ...f, [d.id]: !f[d.id] }))
                    }
                  >
                    <Star
                      className={cn(
                        "size-4",
                        favorites[d.id] ? "fill-amber-400 text-amber-400" : "text-muted-foreground"
                      )}
                    />
                  </Button>
                  <Button size="sm" variant="outline">
                    <Eye className="size-4" />
                  </Button>
                  <Button
                    size="sm"
                    className="bg-bena-gradient"
                    onClick={() => toast.success("Téléchargement lancé", { description: d.title })}
                  >
                    <Download className="mr-1 size-4" /> Télécharger
                  </Button>
                </CardContent>
              </Card>
            ))}
            {results.length === 0 && (
              <Card>
                <CardContent className="p-8 text-center text-sm text-muted-foreground">
                  Aucun document ne correspond à vos critères.
                </CardContent>
              </Card>
            )}
          </div>
        </TabsContent>

        <TabsContent value="favoris" className="mt-4 space-y-2">
          {DOCUMENTS.filter((d) => favorites[d.id]).map((d) => (
            <Card key={d.id} className="bena-card-hover">
              <CardContent className="flex items-center gap-4 p-4">
                <FileText className="size-7 text-primary" />
                <div className="min-w-0 flex-1">
                  <p className="truncate font-medium">{d.title}</p>
                  <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                    <Badge variant="outline">{d.category}</Badge>
                    <span>{d.type}</span>
                    <span>· {d.size}</span>
                  </div>
                </div>
                <Button
                  size="icon"
                  variant="ghost"
                  onClick={() => setFavorites((f) => ({ ...f, [d.id]: false }))}
                >
                  <Star className="size-4 fill-amber-400 text-amber-400" />
                </Button>
                <Button size="sm" className="bg-bena-gradient">
                  <Download className="mr-1 size-4" /> Télécharger
                </Button>
              </CardContent>
            </Card>
          ))}
          {Object.values(favorites).filter(Boolean).length === 0 && (
            <Card>
              <CardContent className="p-8 text-center text-sm text-muted-foreground">
                Aucun favori. Cliquez sur l&apos;étoile d&apos;un document pour l&apos;ajouter.
              </CardContent>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="recents" className="mt-4 space-y-2">
          {recent.map((d) => (
            <Card key={d.id} className="bena-card-hover">
              <CardContent className="flex items-center gap-4 p-4">
                {d.type === "Vidéo" ? <Video className="size-7 text-primary" /> : <FileText className="size-7 text-primary" />}
                <div className="min-w-0 flex-1">
                  <p className="truncate font-medium">{d.title}</p>
                  <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                    <Badge variant="outline">{d.category}</Badge>
                    <span>{d.type}</span>
                    <span>· {d.size}</span>
                  </div>
                </div>
                <Button size="sm" className="bg-bena-gradient">
                  <Download className="mr-1 size-4" /> Télécharger
                </Button>
              </CardContent>
            </Card>
          ))}
        </TabsContent>
      </Tabs>
      </div>
  );
}
