"use client";

import { useEffect } from "react";
import Link from "next/link";
import { AlertTriangle, RefreshCw, Home } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export default function AppError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("[BENA] Erreur d&apos;application:", error);
  }, [error]);

  return (
    <div className="mx-auto max-w-2xl py-12">
      <Card>
        <CardContent className="flex flex-col items-center gap-4 p-10 text-center">
          <span className="grid size-14 place-items-center rounded-full bg-destructive/10 text-destructive">
            <AlertTriangle className="size-7" />
          </span>
          <div>
            <h1 className="text-2xl font-bold">Une erreur est survenue</h1>
            <p className="mt-2 text-sm text-muted-foreground">
              L&apos;application a rencontré un problème inattendu. Nos équipes ont été notifiées.
            </p>
            {error.digest && (
              <p className="mt-2 font-mono text-xs text-muted-foreground">
                Réf. {error.digest}
              </p>
            )}
          </div>
          <div className="flex gap-2">
            <Button onClick={reset} className="bg-bena-gradient">
              <RefreshCw className="mr-2 size-4" /> Réessayer
            </Button>
            <Button asChild variant="outline">
              <Link href="/dashboard">
                <Home className="mr-2 size-4" /> Tableau de bord
              </Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
