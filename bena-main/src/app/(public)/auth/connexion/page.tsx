"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  Sparkles,
  ShieldCheck,
  Loader2,
  UserRound,
} from "lucide-react";
import { useAuth, makeUser, verifyCredentials } from "@/lib/auth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";

const QUICK_PROFILES = [
  { label: "Producteur", name: "Amadou Traoré", type: "Producteur", initials: "AT", color: "bg-amber-600" },
  { label: "Coopérative", name: "Coopérative Espoir", type: "Coopérative", initials: "CE", color: "bg-emerald-600" },
  { label: "Organisation agricole", name: "Fédération des Producteurs", type: "Organisation agricole", initials: "FA", color: "bg-lime-600" },
  { label: "Agro-business", name: "AgroBurkina SARL", type: "Agro-business", initials: "AB", color: "bg-green-600" },
  { label: "Fournisseur", name: "AgriFert SA", type: "Fournisseur", initials: "AF", color: "bg-sky-600" },
  { label: "Transporteur", name: "TransLog BFA", type: "Transporteur", initials: "TL", color: "bg-cyan-600" },
  { label: "Assurance", name: "AssurAgri", type: "Assurance", initials: "AA", color: "bg-teal-600" },
  { label: "Banque", name: "Banque du Faso", type: "Banque", initials: "BF", color: "bg-indigo-600" },
  { label: "Microfinance", name: "MicroCrédiFaso", type: "Microfinance", initials: "MF", color: "bg-violet-600" },
  { label: "Investisseur", name: "Capital Sahel", type: "Investisseur", initials: "CS", color: "bg-purple-600" },
  { label: "Étudiant", name: "Fatou Ouédraogo", type: "Étudiant", initials: "FO", color: "bg-fuchsia-600" },
  { label: "Chercheur", name: "Dr. Issa Kaboré", type: "Chercheur", initials: "IK", color: "bg-pink-600" },
  { label: "Institution publique", name: "Ministère de l'Agriculture", type: "Institution publique", initials: "MA", color: "bg-rose-600" },
  { label: "ONG", name: "Terre Solidaire", type: "ONG", initials: "TS", color: "bg-red-600" },
  { label: "Administration", name: "Admin BENA", type: "Administration", initials: "AD", color: "bg-slate-600" },
];

export default function ConnexionPage() {
  const { login } = useAuth();
  const [show, setShow] = useState(false);
  const [busy, setBusy] = useState(false);
  const [remember, setRemember] = useState(true);
  const [email, setEmail] = useState("");

  const redirectTo =
    typeof window !== "undefined"
      ? new URLSearchParams(window.location.search).get("redirect")
      : null;

  const quickLogin = (p: (typeof QUICK_PROFILES)[number]) => {
    setBusy(true);
    setTimeout(() => {
      setBusy(false);
      toast.success(`Connecté en tant que ${p.label}`);
      login(
        makeUser({ name: p.name, type: p.type, initials: p.initials, avatarColor: p.color }),
        redirectTo
      );
    }, 700);
  };

  const [pass, setPass] = useState("");
  const [error, setError] = useState<string | null>(null);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setBusy(true);
    setTimeout(() => {
      setBusy(false);
      const user = verifyCredentials(email, pass);
      if (!user) {
        setError("Identifiants incorrects. Vérifiez votre email et votre mot de passe.");
        return;
      }
      toast.success("Connexion réussie", {
        description: "Bienvenue sur BENA. Redirection vers votre tableau de bord…",
      });
      login(user, redirectTo);
    }, 1100);
  };

  return (
    <div className="flex min-h-screen flex-col bg-muted/30">

      <div className="mx-auto grid w-full max-w-6xl flex-1 gap-8 px-4 py-10 sm:px-6 lg:grid-cols-2 lg:items-center">
        {/* Pitch */}
        <div className="hidden space-y-6 lg:block">
          <Badge className="bg-bena-gradient text-white hover:bg-bena-gradient">
            <Sparkles className="mr-1 size-3" /> L&apos;écosystème agricole du Burkina
          </Badge>
          <h1 className="text-4xl font-extrabold leading-tight tracking-tight">
            Reprenez là où vous vous êtes arrêté.
          </h1>
          <p className="text-muted-foreground">
            Marketplace, appels d&apos;offres, réseau pro, financements, logistique : votre
            tableau de bord BENA centralise tout pour faire grandir votre activité.
          </p>
          <ul className="space-y-3 text-sm">
            {[
              "Annonces géolocalisées dans 12 régions",
              "Recommandations IA personnalisées",
              "Messagerie sécurisée intégrée",
            ].map((t) => (
              <li key={t} className="flex items-center gap-2">
                <ShieldCheck className="size-4 text-primary" /> {t}
              </li>
            ))}
          </ul>

              <Card className="bg-primary/5">
            <CardContent className="p-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Connexion rapide (démo)
              </p>
              <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3">
                {QUICK_PROFILES.map((p) => (
                  <Button
                    key={p.label}
                    type="button"
                    variant="outline"
                    className="h-12 justify-start gap-2 px-2"
                    onClick={() => quickLogin(p)}
                  >
                    <span className={`grid size-7 shrink-0 place-items-center rounded-full text-xs font-bold text-white ${p.color}`}>
                      {p.initials}
                    </span>
                    <span className="truncate text-[11px] font-medium leading-tight">{p.label}</span>
                  </Button>
                ))}
              </div>
              <p className="mt-2 text-[10px] text-muted-foreground">
                Démonstration : aucun mot de passe requis pour ces profils.
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Form */}
        <Card className="mx-auto w-full max-w-md">
          <CardContent className="p-6">
            <div className="mb-5 flex items-center gap-3">
              <span className="grid size-11 place-items-center rounded-xl bg-primary/10 text-primary">
                <UserRound className="size-6" />
              </span>
              <div>
                <h2 className="text-xl font-bold">Connexion</h2>
                <p className="text-xs text-muted-foreground">
                  Accédez à votre espace BENA.
                </p>
              </div>
            </div>

            <form onSubmit={submit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email">Email ou téléphone</Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    id="email"
                    type="text"
                    autoComplete="username"
                    placeholder="vous@exemple.com"
                    className="pl-9"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label htmlFor="pass">Mot de passe</Label>
                  <Link href="/auth/connexion" className="text-xs font-medium text-primary hover:underline">
                    Mot de passe oublié ?
                  </Link>
                </div>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    id="pass"
                    type={show ? "text" : "password"}
                    autoComplete="current-password"
                    placeholder="••••••••"
                    className="px-9"
                    value={pass}
                    onChange={(e) => setPass(e.target.value)}
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShow((v) => !v)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                    aria-label={show ? "Masquer" : "Afficher"}
                  >
                    {show ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
                  </button>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <Checkbox
                  id="remember"
                  checked={remember}
                  onCheckedChange={(v) => setRemember(v === true)}
                />
                <Label htmlFor="remember" className="cursor-pointer text-sm font-normal">
                  Rester connecté(e)
                </Label>
              </div>

              {error && (
                <p className="rounded-lg border border-destructive/40 bg-destructive/10 px-3 py-2 text-sm text-destructive">
                  {error}
                </p>
              )}

              <Button type="submit" className="w-full bg-bena-gradient" disabled={busy}>
                {busy ? (
                  <>
                    <Loader2 className="mr-2 size-4 animate-spin" /> Connexion…
                  </>
                ) : (
                  <>
                    Se connecter <ArrowRight className="ml-2 size-4" />
                  </>
                )}
              </Button>

              <p className="rounded-lg bg-muted/50 px-3 py-2 text-center text-[11px] text-muted-foreground">
                Compte démo : <span className="font-medium">admin@bena.bf</span> / <span className="font-medium">bena1234</span>
              </p>

              <div className="relative my-2">
                <Separator />
                <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 bg-card px-2 text-[10px] uppercase text-muted-foreground">
                  ou
                </span>
              </div>

              <Button type="button" variant="outline" className="w-full">
                Continuer avec un code OTP
              </Button>
            </form>

            <p className="mt-6 text-center text-sm text-muted-foreground">
              Pas encore de compte ?{" "}
              <Link href="/auth/inscription" className="font-semibold text-primary hover:underline">
                S&apos;inscrire gratuitement
              </Link>
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
