import Link from "next/link";
import {
  ArrowRight,
  UserRoundCheck,
  FileCheck,
  ClipboardList,
  Wrench,
  GraduationCap,
  Handshake,
  LineChart,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const SERVICES = [
  {
    icon: UserRoundCheck,
    title: "Assistance à l'inscription",
    text: "Accompagnement pas à pas pour créer et configurer votre compte.",
  },
  {
    icon: FileCheck,
    title: "Vérification des documents",
    text: "Contrôle et mise en forme de vos pièces légales (RCCM, NIF…).",
  },
  {
    icon: ClipboardList,
    title: "Accompagnement administratif",
    text: "Aide à la constitution de dossiers et aux démarches officielles.",
  },
  {
    icon: Wrench,
    title: "Support technique",
    text: "Aide à l&apos;utilisation de la plateforme et résolution des problèmes.",
  },
  {
    icon: GraduationCap,
    title: "Formation à la plateforme",
    text: "Ateliers et guides pour tirer le meilleur parti de BENA.",
  },
  {
    icon: Handshake,
    title: "Médiation entre partenaires",
    text: "Facilitation des échanges et résolution de litiges si nécessaire.",
  },
  {
    icon: LineChart,
    title: "Suivi des projets et utilisateurs",
    text: "Accompagnement sur le terrain pour suivre l&apos;impact de vos projets.",
  },
];

export const metadata = {
  title: "BENA Services — Accompagnement",
  description:
    "BENA Services : l&apos;accompagnement humain qui complète la plateforme.",
};

export default function BenaServicesPage() {
  return (
    <div className="mx-auto max-w-7xl space-y-16 px-4 py-16 sm:px-6">
      <section className="rounded-2xl bg-bena-gradient p-8 text-white sm:p-12">
        <div className="flex flex-col items-start gap-4">
          <Badge className="bg-white/15 text-white hover:bg-white/20">BENA Services</Badge>
          <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">
            L&apos;accompagnement humain, en plus de la plateforme
          </h1>
          <p className="max-w-2xl text-lg text-white/90">
            Au-delà du numérique, des équipes vous accompagnent sur le terrain :
            inscription, vérification, formation et suivi de projets.
          </p>
          <Button asChild size="lg" variant="secondary" className="font-semibold">
            <Link href="/auth/inscription">Être accompagné <ArrowRight className="ml-2 size-4" /></Link>
          </Button>
        </div>
      </section>

      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {SERVICES.map((s) => (
          <Card key={s.title} className="bena-card-hover">
            <CardContent className="p-5">
              <span className="grid size-10 place-items-center rounded-lg bg-primary/10 text-primary">
                <s.icon className="size-5" />
              </span>
              <h3 className="mt-4 font-semibold">{s.title}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{s.text}</p>
            </CardContent>
          </Card>
        ))}
      </section>
    </div>
  );
}
