import Link from "next/link";
import { Home, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { BenaLogo } from "@/components/brand/logo";

export default function GlobalNotFound() {
  return (
    <div className="flex min-h-screen flex-col">
      <header className="border-b">
        <div className="mx-auto flex h-16 max-w-7xl items-center px-4 sm:px-6">
          <Link href="/"><BenaLogo /></Link>
        </div>
      </header>
      <div className="mx-auto flex w-full max-w-2xl flex-1 items-center px-4 py-12 sm:px-6">
        <div className="flex flex-col items-center gap-4 text-center">
          <span className="grid size-14 place-items-center rounded-full bg-muted text-muted-foreground">
            <Search className="size-7" />
          </span>
          <div>
            <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">404</p>
            <h1 className="text-3xl font-bold">Page introuvable</h1>
            <p className="mt-2 text-sm text-muted-foreground">
              La page que vous cherchez n&apos;existe pas ou a été déplacée.
            </p>
          </div>
          <Button asChild className="bg-bena-gradient">
            <Link href="/">
              <Home className="mr-2 size-4" /> Retour à l&apos;accueil
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
