"use client";

import { RotateCcw, Plus, ArrowRight } from "lucide-react";
import { PageHeader } from "@/components/shared/page-header";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { getMemberByType } from "@/lib/mock-data";

export default function RemboursementsPage() {
  const member = getMemberByType("Microfinance");
  return (
    <div className="mx-auto w-full max-w-6xl space-y-6 px-4 py-8 sm:px-6">
      <PageHeader
        title="Remboursements"
        description="Microfinance · remboursements."
        icon={RotateCcw}
        action={<Button className="bg-bena-gradient"><Plus className="mr-2 size-4" /> Nouveau</Button>}
      />

      <div className="space-y-3">
        {[1, 2, 3].map((n) => (
          <Card key={n} className="bena-card-hover">
            <CardContent className="flex items-center gap-4 p-4">
              <span className="grid size-11 shrink-0 place-items-center rounded-lg bg-primary/10 text-primary">
                <RotateCcw className="size-6" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="font-medium">Remboursements #{n}</p>
                <p className="text-xs text-muted-foreground">Détail de l'élément · Microfinance</p>
              </div>
              <Badge variant="secondary">Microfinance</Badge>
              <Button size="sm" variant="outline" asChild>
                <a href="./">Ouvrir <ArrowRight className="ml-1 size-4" /></a>
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
