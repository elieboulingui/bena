"use client";

import { useRouter } from "next/navigation";
import Link from "next/link";
import { useState } from "react";
import {
  LogOut,
  UserRound,
  ChevronDown,
  Bell,
  Sparkles,
  Menu,
  LayoutDashboard,
  Search,
  PanelLeft,
} from "lucide-react";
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
        : `/dashboard/${user.slug}/recherche`,
    );
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/60 bg-background/90 backdrop-blur supports-[backdrop-filter]:bg-background/70">
      <div className="mx-auto flex h-16 max-w-[1600px] items-center justify-between gap-4 px-4 sm:px-6">
        {/* Zone gauche : navigation + logo */}
        <div className="flex shrink-0 items-center gap-1.5">
          <button
            type="button"
            onClick={onMenuClick}
            aria-label="Ouvrir le menu"
            className="flex size-10 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-muted lg:hidden"
          >
            <Menu className="size-5" />
          </button>
          <button
            type="button"
            onClick={onMenuClick}
            aria-label="Basculer la sidebar"
            className="hidden size-10 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-muted lg:flex"
          >
            <PanelLeft className="size-5" />
          </button>
          <Link href="/" className="ml-1 flex items-center">
            <BenaLogo />
          </Link>
        </div>

        {/* Recherche centrale */}
        <form
          onSubmit={onSearch}
          role="search"
          className="hidden max-w-lg flex-1 md:block"
        >
          <div className="relative">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Rechercher un produit, un partenaire…"
              aria-label="Rechercher"
              className="h-10 rounded-full border-border/70 bg-muted/40 pl-10 focus-visible:bg-background"
            />
          </div>
        </form>

        {/* Zone droite : actions */}
        {user ? (
          <div className="flex shrink-0 items-center gap-1.5">
            <ThemeToggle />

            <Link
              href={`/dashboard/${user.slug}/assistant`}
              aria-label="Assistant IA"
              className="flex size-10 items-center justify-center rounded-full text-primary transition-colors hover:bg-primary/10"
            >
              <Sparkles className="size-5" />
            </Link>

            <Link
              href={`/dashboard/${user.slug}/notifications`}
              aria-label="Notifications"
              className="relative flex size-10 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            >
              <Bell className="size-5" />
              <span className="absolute right-2 top-2 size-2 rounded-full bg-[color:var(--color-agricole,#C89B2D)] ring-2 ring-background" />
            </Link>

            <div className="mx-1 hidden h-6 w-px bg-border sm:block" />

            <DropdownMenu>
              <DropdownMenuTrigger
                nativeButton={false}
                render={
                  <div className="flex cursor-pointer items-center gap-2 rounded-full py-1 pl-1 pr-2.5 transition-colors hover:bg-muted">
                    <Avatar size="sm" className={user.avatarColor}>
                      <AvatarFallback className="text-xs font-bold text-white">
                        {user.initials}
                      </AvatarFallback>
                    </Avatar>
                    <span className="hidden text-sm font-medium sm:inline">
                      {user.name}
                    </span>
                    <ChevronDown className="size-4 text-muted-foreground" />
                  </div>
                }
              />
              <DropdownMenuContent align="end" className="z-50 w-56">
                <DropdownMenuGroup>
                  <DropdownMenuLabel>
                    <span className="block text-sm font-semibold">
                      {user.name}
                    </span>
                    <span className="block text-xs font-normal text-muted-foreground">
                      {user.type}
                    </span>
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
                      <LayoutDashboard className="mr-2 size-4" /> Mon tableau de
                      bord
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
