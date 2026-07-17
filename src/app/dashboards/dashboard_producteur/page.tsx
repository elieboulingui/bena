"use client";

import { useState } from "react";
import {
  Settings,
  Check,
  X,
  Users,
  Store,
  Flag,
  Building2,
  BarChart3,
  FileCheck2,
  ShieldAlert,
} from "lucide-react";
import { PageHeader } from "@/components/shared/page-header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const PENDING = [
  { id: "u1", name: "Coopérative Sahel", type: "Coopérative", region: "Dori", initials: "CS", color: "bg-emerald-600" },
  { id: "u2", name: "Ets Moussa", type: "Fournisseur", region: "Ouaga", initials: "EM", color: "bg-sky-600" },
  { id: "u3", name: "Groupement Niéta", type: "Producteur", region: "Kaya", initials: "GN", color: "bg-amber-600" },
];

const USERS = [
  { id: "x1", name: "Coopérative Espoir", type: "Coopérative", status: "Actif", initials: "CE", color: "bg-emerald-600" },
  { id: "x2", name: "AgriFert SA", type: "Fournisseur", status: "Actif", initials: "AF", color: "bg-sky-600" },
  { id: "x3", name: "Banque du Faso", type: "Banque", status: "Actif", initials: "BF", color: "bg-indigo-600" },
  { id: "x4", name: "Anonyme_42", type: "Producteur", status: "Signalé", initials: "A4", color: "bg-rose-600" },
];

const REPORTS = [
  { id: "r1", reason: "Contenu inapproprié", author: "Anonyme_42", post: "Annonce suspecte de semences" },
  { id: "r2", reason: "Prix non conforme", author: "User_99", post: "Engrais à prix anormal" },
];

export default function AdminPage() {
  const [pending, setPending] = useState(PENDING);

  const decide = (id: string) => setPending((s) => s.filter((p) => p.id !== id));

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <PageHeader title="Administration" description="Validation, modération et pilotage national de la plateforme." icon={Settings} />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { label: "Utilisateurs", value: "12 480", icon: Users, note: "+8,2 %" },
          { label: "Annonces actives", value: "3 215", icon: Store, note: "+124" },
          { label: "En attente", value: String(pending.length), icon: FileCheck2, note: "à valider" },
          { label: "Signalements", value: String(REPORTS.length), icon: Flag, note: "ouverts" },
        ].map((s) => (
          <Card key={s.label}>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <p className="text-sm text-muted-foreground">{s.label}</p>
                <s.icon className="size-4 text-primary" />
              </div>
              <p className="mt-2 text-2xl font-bold">{s.value}</p>
              <p className="text-xs text-muted-foreground">{s.note}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <Tabs defaultValue="validation">
        <TabsList className="flex flex-wrap">
          <TabsTrigger value="validation"><FileCheck2 className="mr-1 size-4" /> Validation</TabsTrigger>
          <TabsTrigger value="users"><Users className="mr-1 size-4" /> Utilisateurs</TabsTrigger>
          <TabsTrigger value="moderation"><ShieldAlert className="mr-1 size-4" /> Modération</TabsTrigger>
          <TabsTrigger value="stats"><BarChart3 className="mr-1 size-4" /> Statistiques</TabsTrigger>
          <TabsTrigger value="partners"><Building2 className="mr-1 size-4" /> Partenaires</TabsTrigger>
        </TabsList>

        <TabsContent value="validation" className="mt-4">
          <Card>
            <CardHeader><CardTitle className="text-base">Comptes en attente de validation</CardTitle></CardHeader>
            <CardContent className="space-y-3">
              {pending.length === 0 && <p className="text-sm text-muted-foreground">Aucun compte en attente. 🎉</p>}
              {pending.map((p) => (
                <div key={p.id} className="flex items-center gap-3 rounded-lg border p-3">
                  <Avatar className="size-10"><AvatarFallback className={p.color}>{p.initials}</AvatarFallback></Avatar>
                  <div className="flex-1">
                    <p className="text-sm font-semibold">{p.name}</p>
                    <p className="text-xs text-muted-foreground">{p.type} · {p.region}</p>
                  </div>
                  <Button size="sm" variant="outline" className="text-destructive" onClick={() => decide(p.id)}><X className="size-4" /></Button>
                  <Button size="sm" className="bg-bena-gradient" onClick={() => decide(p.id)}><Check className="size-4" /></Button>
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="users" className="mt-4">
          <Card>
            <CardHeader><CardTitle className="text-base">Gestion des utilisateurs</CardTitle></CardHeader>
            <CardContent className="space-y-2">
              {USERS.map((u) => (
                <div key={u.id} className="flex items-center gap-3 rounded-lg border p-3">
                  <Avatar className="size-9"><AvatarFallback className={u.color}>{u.initials}</AvatarFallback></Avatar>
                  <p className="flex-1 text-sm font-medium">{u.name}</p>
                  <span className="text-xs text-muted-foreground">{u.type}</span>
                  <Badge variant={u.status === "Actif" ? "default" : "destructive"}>{u.status}</Badge>
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="moderation" className="mt-4">
          <Card>
            <CardHeader><CardTitle className="text-base">Signalements à traiter</CardTitle></CardHeader>
            <CardContent className="space-y-3">
              {REPORTS.map((r) => (
                <div key={r.id} className="rounded-lg border p-3">
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-semibold">{r.reason}</p>
                    <Badge variant="destructive">Ouvert</Badge>
                  </div>
                  <p className="mt-1 text-xs text-muted-foreground">Par {r.author} — {r.post}</p>
                  <div className="mt-3 flex gap-2">
                    <Button size="sm" variant="outline">Ignorer</Button>
                    <Button size="sm" className="bg-bena-gradient">Modérer</Button>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="stats" className="mt-4">
          <Card>
            <CardHeader><CardTitle className="text-base">Tableau de bord national</CardTitle></CardHeader>
            <CardContent className="space-y-4">
              {[
                { label: "Transactions validées", value: 78 },
                { label: "Taux de profils vérifiés", value: 64 },
                { label: "Couverture régionale", value: 92 },
              ].map((s) => (
                <div key={s.label}>
                  <div className="mb-1 flex justify-between text-sm"><span>{s.label}</span><span className="font-bold text-primary">{s.value}%</span></div>
                  <Progress value={s.value} />
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="partners" className="mt-4">
          <Card>
            <CardHeader><CardTitle className="text-base">Partenaires officiels</CardTitle></CardHeader>
            <CardContent className="grid gap-3 sm:grid-cols-2">
              {["Ministère de l&apos;Agriculture", "INERA", "Banque du Faso", "ONG Terre Verte", "FENACOM"].map((p) => (
                <div key={p} className="flex items-center gap-3 rounded-lg border p-3">
                  <Building2 className="size-5 text-primary" />
                  <span className="text-sm font-medium">{p}</span>
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
