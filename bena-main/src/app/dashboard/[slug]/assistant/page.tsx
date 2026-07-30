"use client";

import { useState } from "react";
import { Sparkles, Send, Bot, UserRound } from "lucide-react";
import { PageHeader } from "@/components/shared/page-header";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";

type Message = {
  id: number;
  role: "user" | "ia";
  content: string;
};

const SUGGESTIONS = [
  "Quel est le prix du marché aujourd&apos;hui ?",
  "Comment améliorer mes rendements ?",
  "Rédige une annonce pour mes produits.",
];

export default function AssistantPage() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 0,
      role: "ia",
      content:
        "Bonjour, je suis BENA IA. Posez-moi vos questions sur le marché, vos cultures ou vos démarches.",
    },
  ]);
  const [value, setValue] = useState("");

  const send = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    const next: Message[] = [
      ...messages,
      { id: messages.length, role: "user", content: trimmed },
      {
        id: messages.length + 1,
        role: "ia",
        content:
          "Merci pour votre question. En tant qu&apos;assistant BENA, je vous recommande de consulter votre tableau de bord et les sections Documents et Messagerie pour suivre vos activités.",
      },
    ];
    setMessages(next);
    setValue("");
  };

  return (
    <div className="mx-auto flex h-[calc(100vh-9rem)] max-w-3xl flex-col">
      <PageHeader
        title="Assistant IA"
        description="Posez vos questions à BENA IA."
        icon={Sparkles}
      />

      <Card className="flex flex-1 flex-col overflow-hidden">
        <CardContent className="flex flex-1 flex-col gap-4 overflow-y-auto p-4">
          {messages.map((m) => (
            <div
              key={m.id}
              className={`flex items-start gap-3 ${m.role === "user" ? "flex-row-reverse" : ""}`}
            >
              <span
                className={`grid size-9 shrink-0 place-items-center rounded-lg ${
                  m.role === "ia"
                    ? "bg-primary/10 text-primary"
                    : "bg-muted text-muted-foreground"
                }`}
              >
                {m.role === "ia" ? <Bot className="size-5" /> : <UserRound className="size-5" />}
              </span>
              <p className="max-w-[80%] rounded-xl border bg-card px-3 py-2 text-sm">
                {m.content}
              </p>
            </div>
          ))}
        </CardContent>

        <div className="border-t p-3">
          <div className="mb-3 flex flex-wrap gap-2">
            {SUGGESTIONS.map((s) => (
              <button
                key={s}
                onClick={() => send(s)}
                className="rounded-full border bg-card px-3 py-1 text-xs text-muted-foreground transition-colors hover:bg-muted"
              >
                {s}
              </button>
            ))}
          </div>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              send(value);
            }}
            className="flex items-center gap-2"
          >
            <Input
              value={value}
              onChange={(e) => setValue(e.target.value)}
              placeholder="Écrivez votre message…"
              className="flex-1"
            />
            <Button type="submit" size="icon" className="bg-bena-gradient" aria-label="Envoyer">
              <Send className="size-4" />
            </Button>
          </form>
        </div>
      </Card>
    </div>
  );
}
