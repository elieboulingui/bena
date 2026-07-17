"use client";

import { useMemo, useState } from "react";
import { useParams, notFound } from "next/navigation";
import Link from "next/link";
import {
  UserRound,
  MapPin,
  Sparkles,
  BadgeCheck,
  MessageSquare,
  UserPlus,
  ArrowLeft,
  Check,
  Mail,
  Phone,
  Star,
  Calendar,
  Wheat,
  Building2,
  Briefcase,
  ShieldCheck,
  Landmark,
  Truck,
  Users,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import { MEMBERS, POSTS, LISTINGS, TENDERS } from "@/lib/mock-data";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

const TYPE_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  Producteur: Wheat,
  Productrices: Wheat,
  Coopérative: Users,
  "Organisation agricole": Building2,
  Fournisseur: Building2,
  Transporteur: Truck,
  Banque: Landmark,
  Microfinance: Landmark,
  Assurance: ShieldCheck,
  Chercheur: Sparkles,
  "Agro-business": Briefcase,
};

export default function MemberProfilePage() {
  const params = useParams<{ id: string }>();
  const member = useMemo(() => MEMBERS.find((m) => m.id === params.id), [params.id]);
  const [following, setFollowing] = useState(false);

  if (!member) {
    notFound();
  }

  const Icon = TYPE_ICONS[member.type] ?? UserRound;
  const memberPosts = POSTS.filter((p) => p.author === member.name);
  const memberListings = LISTINGS.filter((l) => l.seller === member.name);
  const memberTenders = TENDERS.filter((t) => t.organization === member.name);

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <Button variant="ghost" size="sm" asChild>
        <Link href="/reseau">
          <ArrowLeft className="mr-1 size-4" /> Retour au réseau
        </Link>
      </Button>

      <Card className="overflow-hidden">
        <div className="h-28 bg-bena-gradient" />
        <CardContent className="p-6">
          <div className="-mt-14 flex flex-col gap-4 sm:flex-row sm:items-end">
            <Avatar className="size-24 border-4 border-background">
              <AvatarFallback className={`${member.avatarColor} text-2xl`}>{member.initials}</AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <div className="flex items-center gap-2">
                <h1 className="text-2xl font-bold">{member.name}</h1>
                {member.verified && <BadgeCheck className="size-5 text-primary" />}
              </div>
              <p className="text-sm text-muted-foreground">
                {member.type} · <MapPin className="inline size-3" /> {member.region}
                {member.online && <span className="ml-2 inline-flex items-center gap-1 text-emerald-600"><span className="size-1.5 rounded-full bg-emerald-500" /> en ligne</span>}
              </p>
            </div>
            <div className="flex gap-2">
              <Button
                variant={following ? "secondary" : "default"}
                className={following ? "" : "bg-bena-gradient"}
                onClick={() => {
                  setFollowing((v) => !v);
                  toast.success(following ? "Vous ne suivez plus ce profil" : "Vous suivez ce profil");
                }}
              >
                <UserPlus className="mr-1 size-4" /> {following ? "Suivi" : "Suivre"}
              </Button>
              <Button asChild>
                <Link href="/messagerie">
                  <MessageSquare className="mr-1 size-4" /> Contacter
                </Link>
              </Button>
            </div>
          </div>

          <div className="mt-6 grid gap-6 md:grid-cols-3">
            <div className="md:col-span-2">
              <h2 className="mb-2 text-sm font-semibold">Activité principale</h2>
              <p className="text-sm text-muted-foreground">{member.activity}</p>
              <div className="mt-4 flex flex-wrap gap-3 text-xs">
                {member.verified && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/10 px-2 py-0.5 font-medium text-emerald-700">
                    <Check className="size-3" /> Profil vérifié
                  </span>
                )}
                <span className="inline-flex items-center gap-1 rounded-full bg-primary/10 px-2 py-0.5 font-medium text-primary">
                  <Icon className="size-3" /> {member.type}
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-muted px-2 py-0.5 text-muted-foreground">
                  <Calendar className="size-3" /> Membre depuis 2024
                </span>
              </div>
            </div>
            <div className="space-y-2 rounded-lg border bg-muted/30 p-4 text-sm">
              <div className="flex items-center gap-2">
                <Mail className="size-4 text-primary" /> contact@{member.name.toLowerCase().replace(/\s+/g, "-")}.bf
              </div>
              <div className="flex items-center gap-2">
                <Phone className="size-4 text-primary" /> +226 00 00 00 00
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="size-4 text-primary" /> {member.region}
              </div>
              <Separator className="my-2" />
              <div className="flex items-center gap-1">
                {[1, 2, 3, 4, 5].map((i) => (
                  <Star
                    key={i}
                    className={cn(
                      "size-4",
                      i <= 4 ? "fill-amber-400 text-amber-400" : "text-muted-foreground/40"
                    )}
                  />
                ))}
                <span className="ml-1 text-xs text-muted-foreground">4,0 · 12 avis</span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="bg-primary/5">
        <CardContent className="flex items-start gap-3 p-4">
          <Sparkles className="mt-0.5 size-5 shrink-0 text-primary" />
          <div>
            <p className="text-sm">
              <span className="font-semibold">IA BENA :</span> {member.name} est un partenaire
              pertinent pour vos activités. Taux de compatibilité 87 %.
            </p>
          </div>
        </CardContent>
      </Card>

      <Tabs defaultValue="activite">
        <TabsList>
          <TabsTrigger value="activite">
            <Sparkles className="mr-1 size-4" /> Activité
          </TabsTrigger>
          <TabsTrigger value="annonces">
            <Building2 className="mr-1 size-4" /> Annonces ({memberListings.length})
          </TabsTrigger>
          <TabsTrigger value="appels">
            <Briefcase className="mr-1 size-4" /> Appels à projets ({memberTenders.length})
          </TabsTrigger>
          <TabsTrigger value="confiance">
            <ShieldCheck className="mr-1 size-4" /> Confiance
          </TabsTrigger>
        </TabsList>

        <TabsContent value="activite" className="mt-4 space-y-3">
          {memberPosts.length === 0 ? (
            <Card>
              <CardContent className="p-8 text-center text-sm text-muted-foreground">
                Aucune publication récente.
              </CardContent>
            </Card>
          ) : (
            memberPosts.map((p) => (
              <Card key={p.id}>
                <CardContent className="p-4">
                  <div className="flex items-center gap-3">
                    <Avatar className="size-9">
                      <AvatarFallback className={p.avatarColor}>{p.initials}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <p className="text-sm font-semibold">{p.author}</p>
                      <p className="text-xs text-muted-foreground">{p.type} · {p.time}</p>
                    </div>
                    {p.tag && <Badge>{p.tag}</Badge>}
                  </div>
                  <p className="mt-3 text-sm">{p.content}</p>
                </CardContent>
              </Card>
            ))
          )}
        </TabsContent>

        <TabsContent value="annonces" className="mt-4">
          {memberListings.length === 0 ? (
            <Card>
              <CardContent className="p-8 text-center text-sm text-muted-foreground">
                Aucune annonce publiée.
              </CardContent>
            </Card>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2">
              {memberListings.map((l) => (
                <Card key={l.id} className="bena-card-hover">
                  <CardContent className="p-5">
                    <Badge variant="secondary" className="mb-2">{l.category}</Badge>
                    <h3 className="font-semibold">{l.title}</h3>
                    <p className="mt-1 text-xl font-bold text-primary">
                      {l.price} <span className="text-sm font-normal text-muted-foreground">{l.unit}</span>
                    </p>
                    <p className="mt-1 text-xs text-muted-foreground">
                      Quantité : {l.quantity} · {l.location}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </TabsContent>

        <TabsContent value="appels" className="mt-4">
          {memberTenders.length === 0 ? (
            <Card>
              <CardContent className="p-8 text-center text-sm text-muted-foreground">
                Aucun appel publié.
              </CardContent>
            </Card>
          ) : (
            memberTenders.map((t) => (
              <Card key={t.id} className="bena-card-hover mb-3">
                <CardContent className="p-5">
                  <div className="flex items-center justify-between">
                    <Badge>{t.type}</Badge>
                    <span className="text-xs text-muted-foreground">Échéance : {t.deadline}</span>
                  </div>
                  <h3 className="mt-3 font-semibold">{t.title}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{t.description}</p>
                </CardContent>
              </Card>
            ))
          )}
        </TabsContent>

        <TabsContent value="confiance" className="mt-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Indicateurs de confiance</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {[
                { label: "Identité vérifiée", value: 100 },
                { label: "Activité réseau", value: 80 },
                { label: "Avis positifs", value: 92 },
                { label: "Ancienneté", value: 64 },
              ].map((s) => (
                <div key={s.label}>
                  <div className="mb-1 flex justify-between text-sm">
                    <span>{s.label}</span>
                    <span className="font-bold text-primary">{s.value}%</span>
                  </div>
                  <Progress value={s.value} />
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
