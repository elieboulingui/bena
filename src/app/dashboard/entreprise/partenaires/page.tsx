"use client";

import { useState } from "react";
import { Users, Search, Building2, MapPin, Briefcase, MessageSquare, Plus } from "lucide-react";
import { PageHeader } from "@/components/shared/page-header";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { MEMBERS } from "@/lib/mock-data";
import { toast } from "sonner";

export default function PartenairesPage() {
  const [query, setQuery] = useState("");

  const results = MEMBERS.filter((m) => 
    m.name.toLowerCase().includes(query.toLowerCase()) ||
    m.type.toLowerCase().includes(query.toLowerCase()) ||
    m.region.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <PageHeader
        title="Partenaires"
        description="Gérez vos partenariats avec les acteurs de l'écosystème agricole."
        icon={Users}
        action={<Button className="bg-bena-gradient"><Plus className="mr-2 size-4" /> Nouveau partenaire</Button>}
      />

      <div className="relative">
        <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
        <Input placeholder="Rechercher un partenaire…" className="pl-9" value={query} onChange={(e) => setQuery(e.target.value)} />
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {results.map((m) => (
          <Card key={m.id} className="bena-card-hover">
            <CardContent className="p-5">
              <div className="flex items-start gap-3">
                <Avatar className="size-12">
                  <AvatarFallback className={m.avatarColor}>{m.initials}</AvatarFallback>
                </Avatar>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <h3 className="truncate font-semibold">{m.name}</h3>
                    {m.verified && <BadgeCheck className="size-4 text-primary" />}
                  </div>
                  <p className="text-sm text-muted-foreground">{m.type}</p>
                  <div className="mt-2 flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1"><MapPin className="size-3" /> {m.region}</span>
                    <span className="flex items-center gap-1"><Briefcase className="size-3" /> {m.activity}</span>
                  </div>
                </div>
              </div>
              <div className="mt-4 flex gap-2">
                <Button size="sm" variant="outline" className="flex-1" onClick={() => toast.info("Profil", { description: m.name })}>
                  Voir le profil
                </Button>
                <Button size="sm" className="flex-1 bg-bena-gradient" onClick={() => toast.success("Message envoyé", { description: m.name })}>
                  <MessageSquare className="mr-1 size-4" /> Contacter
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
