"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Check,
  Mail,
  Phone,
  Upload,
  BadgeCheck,
  ArrowRight,
  ArrowLeft,
  UserRound,
  Loader2,
} from "lucide-react";
import { PROFILE_TYPES } from "@/components/brand/site-config";
import { useAuth, makeUser } from "@/lib/auth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

const STEPS = ["Profil", "Informations", "Vérification", "Validation"];

export default function InscriptionPage() {
  const { login } = useAuth();
  const [step, setStep] = useState(0);
  const [profile, setProfile] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [verified, setVerified] = useState({ email: false, phone: false, id: false, docs: false });

  const next = () => setStep((s) => Math.min(s + 1, STEPS.length - 1));
  const back = () => setStep((s) => Math.max(s - 1, 0));

  const submit = () => {
    setBusy(true);
    setTimeout(() => {
      setBusy(false);
      setStep(3);
    }, 1500);
  };

  return (
    <div className="flex min-h-screen flex-col bg-muted/30">

      <div className="mx-auto w-full max-w-3xl flex-1 px-4 py-8 sm:px-6">
        {/* Stepper */}
        <ol className="mb-8 flex items-center justify-between">
          {STEPS.map((s, i) => (
            <li key={s} className="flex flex-1 items-center">
              <div className="flex flex-col items-center gap-1">
                <span
                  className={cn(
                    "grid size-9 place-items-center rounded-full border-2 text-sm font-semibold transition-colors",
                    i < step && "border-primary bg-primary text-primary-foreground",
                    i === step && "border-primary text-primary",
                    i > step && "border-muted text-muted-foreground"
                  )}
                >
                  {i < step ? <Check className="size-4" /> : i + 1}
                </span>
                <span className={cn("text-xs", i <= step ? "font-medium text-foreground" : "text-muted-foreground")}>{s}</span>
              </div>
              {i < STEPS.length - 1 && (
                <div className={cn("mx-2 h-0.5 flex-1", i < step ? "bg-primary" : "bg-muted")} />
              )}
            </li>
          ))}
        </ol>

        <Card>
          <CardContent className="p-6">
            {step === 0 && (
              <div>
                <h1 className="text-xl font-bold">Choisissez votre profil</h1>
                <p className="mt-1 text-sm text-muted-foreground">Sélectionnez la catégorie qui décrit le mieux votre activité.</p>
                <div className="mt-6 grid gap-3 sm:grid-cols-2">
                  {PROFILE_TYPES.map((p) => (
                    <button
                      key={p.id}
                      onClick={() => setProfile(p.id)}
                      className={cn(
                        "flex items-start gap-3 rounded-xl border p-4 text-left transition-all hover:border-primary",
                        profile === p.id ? "border-primary bg-primary/5 ring-1 ring-primary" : ""
                      )}
                    >
                      <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-primary/10 text-primary">
                        <p.icon className="size-5" />
                      </span>
                      <span>
                        <span className="block font-semibold">{p.label}</span>
                        <span className="block text-xs text-muted-foreground">{p.description}</span>
                      </span>
                    </button>
                  ))}
                </div>
                <div className="mt-6 flex justify-end">
                  <Button disabled={!profile} onClick={next} className="bg-bena-gradient">
                    Continuer <ArrowRight className="ml-2 size-4" />
                  </Button>
                </div>
              </div>
            )}

            {step === 1 && (
              <div>
                <h1 className="text-xl font-bold">Vos informations</h1>
                <p className="mt-1 text-sm text-muted-foreground">Profil sélectionné : <span className="font-medium text-primary">{PROFILE_TYPES.find((p) => p.id === profile)?.label}</span></p>
                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="name">Nom / Raison sociale</Label>
                    <Input id="name" placeholder="Ex : Amadou Traoré" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="activity">Activité principale</Label>
                    <Input id="activity" placeholder="Ex : Maraîchage" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input id="email" type="email" placeholder="vous@exemple.com" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="region">Région</Label>
                    <Input id="region" placeholder="Ex : Ouagadougou" />
                  </div>
                  <div className="space-y-2 sm:col-span-2">
                    <Label htmlFor="pass">Mot de passe</Label>
                    <Input id="pass" type="password" placeholder="••••••••" />
                  </div>
                </div>
                <div className="mt-6 flex justify-between">
                  <Button variant="ghost" onClick={back}><ArrowLeft className="mr-2 size-4" /> Retour</Button>
                  <Button onClick={next} className="bg-bena-gradient">Continuer <ArrowRight className="ml-2 size-4" /></Button>
                </div>
              </div>
            )}

            {step === 2 && (
              <div>
                <h1 className="text-xl font-bold">Vérification du compte</h1>
                <p className="mt-1 text-sm text-muted-foreground">Vérifiez votre identité pour activer votre compte (démo statique).</p>
                <div className="mt-6 space-y-3">
                  {[
                    { key: "email", label: "Vérification email", icon: Mail, hint: "Un code a été envoyé à votre adresse." },
                    { key: "phone", label: "Numéro de téléphone", icon: Phone, hint: "Confirmation par SMS." },
                    { key: "id", label: "Pièce d&apos;identité", icon: UserRound, hint: "CNIB / passeport." },
                    { key: "docs", label: "Documents légaux", icon: Upload, hint: "RCCM, NIF, agréments selon le profil." },
                  ].map((v) => (
                    <div key={v.key} className="flex items-center gap-3 rounded-xl border p-4">
                      <span className="grid size-10 place-items-center rounded-lg bg-primary/10 text-primary"><v.icon className="size-5" /></span>
                      <div className="flex-1">
                        <p className="font-medium">{v.label}</p>
                        <p className="text-xs text-muted-foreground">{v.hint}</p>
                      </div>
                      <Button
                        size="sm"
                        variant={verified[v.key as keyof typeof verified] ? "secondary" : "outline"}
                        onClick={() => setVerified((s) => ({ ...s, [v.key]: true }))}
                      >
                        {verified[v.key as keyof typeof verified] ? <><BadgeCheck className="mr-1 size-4" /> Vérifié</> : "Vérifier"}
                      </Button>
                    </div>
                  ))}
                </div>
                <div className="mt-6 flex justify-between">
                  <Button variant="ghost" onClick={back}><ArrowLeft className="mr-2 size-4" /> Retour</Button>
                  <Button onClick={submit} disabled={busy} className="bg-bena-gradient">
                    {busy ? <><Loader2 className="mr-2 size-4 animate-spin" /> Envoi…</> : "Soumettre pour validation"}
                  </Button>
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="py-6 text-center">
                <span className="mx-auto grid size-16 place-items-center rounded-full bg-primary/10 text-primary">
                  <BadgeCheck className="size-9" />
                </span>
                <h1 className="mt-4 text-2xl font-bold">Demande envoyée !</h1>
                <p className="mx-auto mt-2 max-w-md text-sm text-muted-foreground">
                  Votre compte est en cours de validation par l&apos;administration BENA. Vous recevrez une notification dès qu&apos;il sera activé. BENA Services peut vous accompagner si besoin.
                </p>
                <div className="mt-6 flex justify-center gap-3">
                  <Button variant="outline" asChild><Link href="/">Retour à l&apos;accueil</Link></Button>
                  <Button asChild className="bg-bena-gradient"><Link href="/dashboard" onClick={() => login(makeUser({ name: "Nouveau membre BENA", type: PROFILE_TYPES.find((p) => p.id === profile)?.label ?? "Producteur" }))}>Accéder à la démo <ArrowRight className="ml-2 size-4" /></Link></Button>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
