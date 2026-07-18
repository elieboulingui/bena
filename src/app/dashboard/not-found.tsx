import Link from "next/link";
import { Home, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export default function AppNotFound() {
  return (
    <div className="mx-auto max-w-2xl py-12">
      <Card>
        <CardContent className="flex flex-col items-center gap-4 p-10 text-center">
          <span className="grid size-14 place-items-center rounded-full bg-muted text-muted-foreground">
            <Search className="size-7" />
          </span>
          <div>
            <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">404</p>
            <h1 className="text-2xl font-bold">Page introuvable</h1>
            <p className="mt-2 text-sm text-muted-foreground">
              La ressource que vous cherchez n&apos;existe pas ou a été déplacée.
            </p>
          </div>
          <div className="flex gap-2">
            <Button asChild className="bg-bena-gradient">
              <Link href="/dashboard">
                <Home className="mr-2 size-4" /> Tableau de bord
              </Link>
            </Button>
            <Button asChild variant="outline">
              <Link href="/reseau">Réseau</Link>
            </Button>
            <Button asChild variant="outline">
              <Link href="/marketplace">Marketplace</Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
