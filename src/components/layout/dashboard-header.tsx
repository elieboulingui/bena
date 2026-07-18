"use client";

import { useRouter } from "next/navigation";
import Link from "next/link";
import { LogOut, UserRound, ChevronDown, Bell, Sparkles, Menu, LayoutDashboard, Search, PanelLeft } from "lucide-react";
import { BenaLogo } from "@/components/brand/logo";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLinkItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuGroup,
} from "@/components/ui/dropdown-menu";
import { useAuth } from "@/lib/auth";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { useState } from "react";

export function DashboardHeader({ onMenuClick }: { onMenuClick?: () => void }) {
  const router = useRouter();
  const { user, logout } = useAuth();
  const [query, setQuery] = useState("");

  const onSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    const q = query.trim();
    router.push(
      q
        ? `/dashboard/${user.slug}/recherche?q=${encodeURIComponent(q)}`
        : `/dashboard/${user.slug}/recherche`
    );
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/90 backdrop-blur supports-[backdrop-filter]:bg-background/70">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onMenuClick}
            aria-label="Ouvrir le menu"
            className="flex size-10 items-center justify-center rounded-full border bg-card text-muted-foreground transition-colors hover:bg-muted lg:hidden"
          >
            <Menu className="size-5" />
          </button>
          <button
            type="button"
            onClick={onMenuClick}
            aria-label="Basculer la sidebar"
            className="hidden size-10 items-center justify-center rounded-full border bg-card text-muted-foreground transition-colors hover:bg-muted lg:flex"
          >
            <PanelLeft className="size-5" />
          </button>
          <Link href="/" className="flex items-center">
            <BenaLogo />
          </Link>
        </div>

        <form
          onSubmit={onSearch}
          role="search"
          className="hidden flex-1 px-4 md:block"
        >
          <div className="relative mx-auto max-w-md">
            <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Rechercher un produit, un partenaire…"
              aria-label="Rechercher"
              className="h-10 pl-9"
            />
          </div>
        </form>

        {user ? (
          <div className="flex items-center gap-2">
            <ThemeToggle />

            <Link
              href={`/dashboard/${user.slug}/assistant`}
              aria-label="Assistant IA"
              className="flex size-10 items-center justify-center rounded-full border bg-card text-primary transition-colors hover:bg-muted"
            >
              <Sparkles className="size-5" />
            </Link>

            <Link
              href={`/dashboard/${user.slug}/notifications`}
              aria-label="Notifications"
              className="relative flex size-10 items-center justify-center rounded-full border bg-card text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            >
              <Bell className="size-5" />
              <span className="absolute right-1.5 top-1.5 size-2 rounded-full bg-destructive ring-2 ring-background" />
            </Link>

            <DropdownMenu>
              <DropdownMenuTrigger
                nativeButton={false}
                render={
                  <div className="flex cursor-pointer items-center gap-2 rounded-full border bg-card p-1 pr-3 transition-colors hover:bg-muted">
                    <Avatar size="sm" className={user.avatarColor}>
                      <AvatarFallback className="text-xs font-bold text-white">
                        {user.initials}
                      </AvatarFallback>
                    </Avatar>
                    <span className="hidden text-sm font-medium sm:inline">{user.name}</span>
                    <ChevronDown className="size-4 text-muted-foreground" />
                  </div>
                }
              />
              <DropdownMenuContent align="end" className="z-50 w-56">
                <DropdownMenuGroup>
                  <DropdownMenuLabel>
                    <span className="block text-sm font-semibold">{user.name}</span>
                    <span className="block text-xs font-normal text-muted-foreground">{user.type}</span>
                  </DropdownMenuLabel>
                </DropdownMenuGroup>
                <DropdownMenuSeparator />
                <DropdownMenuLinkItem
                  closeOnClick
                  render={
                    <Link href={`/dashboard/${user.slug}/profil`}>
                      <UserRound className="mr-2 size-4" /> Mon profil
                    </Link>
                  }
                />
                <DropdownMenuLinkItem
                  closeOnClick
                  render={
                    <Link href={`/dashboard/${user.slug}`}>
                      <LayoutDashboard className="mr-2 size-4" /> Mon tableau de bord
                    </Link>
                  }
                />
                <DropdownMenuSeparator />
                <DropdownMenuItem onSelect={() => logout()}>
                  <LogOut className="mr-2 size-4" /> Déconnexion
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        ) : (
          <Button asChild variant="outline">
            <Link href="/auth/connexion">Connexion</Link>
          </Button>
        )}
      </div>
    </header>
  );
}
