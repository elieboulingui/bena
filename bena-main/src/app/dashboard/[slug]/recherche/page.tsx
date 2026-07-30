"use client";

import { useState } from "react";
import { Search, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { PageHeader } from "@/components/shared/page-header";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { SEARCH_RESULTS_BY_PROFILE, type SearchResult } from "@/lib/mock-data";

export default function RecherchePage({
  params,
}: {
  params: { slug: string };
}) {
  const results: SearchResult[] = SEARCH_RESULTS_BY_PROFILE[params.slug] ?? [];
  const [q, setQ] = useState("");

  const filtered = q.trim()
    ? results.filter((r) =>
        `${r.title} ${r.category} ${r.meta}`.toLowerCase().includes(q.trim().toLowerCase())
      )
    : results;

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <PageHeader
        title="Recherche"
        description="Résultats propres à votre espace BENA."
        icon={Search}
      />

      <div className="relative">
        <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          autoFocus
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Filtrer les résultats…"
          aria-label="Filtrer les résultats"
          className="h-11 pl-9"
        />
      </div>

      {filtered.length === 0 ? (
        <p className="py-12 text-center text-sm text-muted-foreground">
          Aucun résultat pour « {q} » dans votre espace.
        </p>
      ) : (
        <div className="space-y-3">
          {filtered.map((r) => (
            <Link key={r.id} href={r.href} className="block bena-card-hover">
              <Card>
                <CardContent className="flex items-center gap-4 p-4">
                  <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-primary/10 text-primary">
                    <Search className="size-5" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold">{r.title}</p>
                    <p className="truncate text-xs text-muted-foreground">{r.meta}</p>
                  </div>
                  <span className="shrink-0 rounded-full bg-muted px-2 py-0.5 text-xs text-muted-foreground">
                    {r.category}
                  </span>
                  <ArrowUpRight className="size-4 shrink-0 text-muted-foreground" />
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
